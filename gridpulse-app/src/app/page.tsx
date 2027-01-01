'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { HeaderNav } from '@/components/HeaderNav';
import { FloatingMapHud } from '@/components/FloatingMapHud';
import { SubstationCard } from '@/components/cards/SubstationCard';
import { CrewCard } from '@/components/cards/CrewCard';
import { CommunityGaugeCard } from '@/components/cards/CommunityGaugeCard';
import { RwaFeedCard } from '@/components/cards/RwaFeedCard';
import { ReportOutageModal } from '@/components/ReportOutageModal';
import {
  INITIAL_CLUSTERS,
  INITIAL_FEEDERS,
  MAINTENANCE_NOTICES,
  RWA_MESSAGES,
  INITIAL_REPORTS,
} from '@/data/mockData';
import { OutageCluster, OutageReport } from '@/types/gridpulse';
import { processOutageReport } from '@/utils/clusteringEngine';
import { Zap, Radio, Bell } from 'lucide-react';

// Dynamically import Leaflet Map to avoid SSR window issues
const MapView = dynamic(
  () => import('@/components/MapView').then((mod) => mod.MapView),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400 gap-2">
        <div className="w-8 h-8 border-3 border-sky-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-xs font-semibold">Initializing PostGIS Map Layers...</span>
      </div>
    ),
  }
);

export default function GridPulseDashboard() {
  const [clusters, setClusters] = useState<OutageCluster[]>(INITIAL_CLUSTERS);
  const [feeders] = useState(INITIAL_FEEDERS);
  const [reports, setReports] = useState<OutageReport[]>(INITIAL_REPORTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedCluster, setSelectedCluster] = useState<OutageCluster>(INITIAL_CLUSTERS[0]);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [verifiedFeedbackState, setVerifiedFeedbackState] = useState<'yes' | 'no' | null>(null);
  const [bannerAlert, setBannerAlert] = useState<string | null>(
    '⚡ Confirmed Outage: Sector 62 Block B/C cluster active. DISCOM repair team on-site.'
  );

  // Derived telemetry metrics
  const activeClusters = clusters.filter((c) => c.status === 'active');
  const activeFaultCount = activeClusters.length;
  const totalAffectedHomes = activeClusters.reduce((sum, c) => sum + c.estimatedHouseholds, 0);

  // Handle new outage broadcast with clustering engine
  const handleOutageReport = (data: { pincode: string; locality: string; coords: [number, number] }) => {
    const newReport: OutageReport = {
      id: `rep-${Date.now()}`,
      location: data.coords,
      pincode: data.pincode,
      locality: data.locality,
      status: 'unverified',
      reportedAt: 'Just now',
    };

    setReports((prev) => [newReport, ...prev]);

    // Run spatial clustering engine
    const { updatedClusters, assignedClusterId, isNewCluster, distanceToClusterMeters } =
      processOutageReport(newReport, clusters);

    setClusters(updatedClusters);

    const match = updatedClusters.find((c) => c.id === assignedClusterId);
    if (match) {
      setSelectedCluster(match);
    }

    if (isNewCluster) {
      setBannerAlert(
        `🚨 New incident reported in ${data.locality}. Awaiting verification threshold (≥3 reports / 500m).`
      );
    } else {
      setBannerAlert(
        `✅ Report attached to active cluster #${assignedClusterId} (${distanceToClusterMeters}m from centroid). Total reports: ${match?.affectedReportCount}.`
      );
    }
  };

  const handleVerifyPrompt = () => {
    setVerifiedFeedbackState('yes');
    setBannerAlert('🙏 Thank you for crowdsourced confirmation! Telemetry cluster updated.');
  };

  // Filter clusters based on search query
  const filteredClusters = clusters.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.pincode.includes(searchQuery)
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F4F8] text-slate-800">
      {/* Top Navigation */}
      <HeaderNav
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
        activeFaultCount={activeFaultCount}
      />

      {/* Proactive Broadcast Banner */}
      {bannerAlert && (
        <div className="bg-gradient-to-r from-red-600 to-amber-600 text-white text-xs px-4 py-2 flex items-center justify-between shadow-xs">
          <div className="max-w-7xl mx-auto flex items-center gap-2 w-full justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              <span className="font-semibold">{bannerAlert}</span>
            </div>
            <button
              onClick={() => setBannerAlert(null)}
              className="text-white/80 hover:text-white text-sm font-bold cursor-pointer"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Main Dual-View Viewport Split */}
      <main className="flex-1 flex flex-col">
        {/* Top 60% Viewport: Interactive GIS Map & Floating HUD */}
        <section className="relative w-full h-[58vh] min-h-[380px] max-h-[580px] border-b border-slate-200/90 shadow-inner">
          {/* Floating Dark HUD Pill */}
          <FloatingMapHud
            activeFaultCount={activeFaultCount}
            totalAffectedHomes={totalAffectedHomes}
            estimatedResolutionMinutes={95}
            lastClusterUpdate="12s ago"
          />

          {/* GIS Map Layer */}
          <MapView
            clusters={filteredClusters}
            feeders={feeders}
            reports={reports}
            selectedFilter={selectedFilter}
            onClusterSelect={(c) => setSelectedCluster(c)}
            selectedClusterId={selectedCluster?.id}
          />

          {/* Floating Report Outage Emergency FAB (Component 4) */}
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-2xl font-black text-xs uppercase tracking-wider text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-700 hover:to-amber-600 shadow-xl shadow-red-500/35 hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Radio className="w-5 h-5 text-white animate-pulse" />
            <span className="hidden xs:inline">Report Outage</span>
            <span className="xs:hidden">Report</span>
          </button>
        </section>

        {/* Bottom 40% Viewport: Neighborhood Analytics & Telemetry Cards */}
        <section className="flex-1 max-w-7xl mx-auto w-full px-4 py-5">
          <div className="flex items-center justify-between mb-3.5">
            <div>
              <h2 className="text-base font-black text-slate-900 tracking-tight">
                Neighborhood Telemetry & Community Grid
              </h2>
              <p className="text-xs text-slate-500">
                Selected Node: <span className="font-semibold text-slate-800">{selectedCluster?.name || 'Sector 62 Cluster'}</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-slate-500 hidden sm:inline">
                Data Stream: PostGIS Real-time
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
          </div>

          {/* 4 Floating Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1: Substation & Weather */}
            <SubstationCard feeder={feeders[0]} />

            {/* Card 2: Crew Dispatch & On-site Photos */}
            <CrewCard outageClusterName={selectedCluster?.name || 'Sector 62 Main Fault'} />

            {/* Card 3: Community Impact Radial Gauge */}
            <CommunityGaugeCard
              affectedCount={8500}
              totalPopulation={10000}
              onVerifyPrompt={handleVerifyPrompt}
              verifiedFeedbackState={verifiedFeedbackState}
            />

            {/* Card 4: RWA Bulletins & Official DISCOM Notices */}
            <RwaFeedCard notices={MAINTENANCE_NOTICES} messages={RWA_MESSAGES} />
          </div>
        </section>
      </main>

      {/* Emergency Reporting Modal */}
      <ReportOutageModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        onSubmitReport={handleOutageReport}
      />
    </div>
  );
}
