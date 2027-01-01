import { NextResponse } from 'next/server';
import { INITIAL_CLUSTERS, INITIAL_FEEDERS, MAINTENANCE_NOTICES, RWA_MESSAGES } from '@/data/mockData';
import { processOutageReport } from '@/utils/clusteringEngine';
import { OutageReport } from '@/types/gridpulse';

// In-memory store for active session clusters and reports
let currentClusters = [...INITIAL_CLUSTERS];
let currentReports: OutageReport[] = [];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');

  let filtered = currentClusters;
  if (status && status !== 'all') {
    filtered = currentClusters.filter((c) => c.status === status);
  }

  return NextResponse.json({
    success: true,
    totalClusters: filtered.length,
    activeFaults: filtered.filter((c) => c.status === 'active').length,
    clusters: filtered,
    feeders: INITIAL_FEEDERS,
    notices: MAINTENANCE_NOTICES,
    rwaFeed: RWA_MESSAGES,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { pincode, locality, coords } = body;

    if (!coords || !Array.isArray(coords) || coords.length !== 2) {
      return NextResponse.json(
        { success: false, error: 'Valid [lat, lng] coordinates are required' },
        { status: 400 }
      );
    }

    const newReport: OutageReport = {
      id: `rep-${Date.now()}`,
      location: [coords[0], coords[1]],
      pincode: pincode || '201309',
      locality: locality || 'Sector 62, Noida',
      status: 'unverified',
      reportedAt: new Date().toISOString(),
    };

    currentReports.unshift(newReport);

    // Apply PostGIS-equivalent 500m / 3-reports spatial clustering
    const result = processOutageReport(newReport, currentClusters);
    currentClusters = result.updatedClusters;

    return NextResponse.json({
      success: true,
      report: newReport,
      assignedClusterId: result.assignedClusterId,
      isNewCluster: result.isNewCluster,
      distanceToClusterMeters: result.distanceToClusterMeters,
      totalActiveClusters: currentClusters.filter((c) => c.status === 'active').length,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}

