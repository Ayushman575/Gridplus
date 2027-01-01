'use client';

import React, { useEffect, useRef } from 'react';
import { OutageCluster, FeederNode, OutageReport } from '@/types/gridpulse';
import L from 'leaflet';

interface MapViewProps {
  clusters: OutageCluster[];
  feeders: FeederNode[];
  reports: OutageReport[];
  selectedFilter: string;
  onClusterSelect: (cluster: OutageCluster) => void;
  selectedClusterId?: string;
}

export const MapView: React.FC<MapViewProps> = ({
  clusters,
  feeders,
  reports,
  selectedFilter,
  onClusterSelect,
  selectedClusterId,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layersGroupRef = useRef<L.LayerGroup | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    // Sector 62, Noida Center
    const map = L.map(mapContainerRef.current, {
      center: [28.6280, 77.3670],
      zoom: 14,
      zoomControl: false,
    });

    // Clean modern map tiles (CartoDB Positron for light theme)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    // Zoom control at bottom-left to leave space for HUD
    L.control.zoom({ position: 'bottomleft' }).addTo(map);

    layersGroupRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Markers & Geospatial Overlays
  useEffect(() => {
    const map = mapInstanceRef.current;
    const group = layersGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    // 1. Render Feeder Lines & Interconnects (Simulated Spatial Network)
    if (selectedFilter === 'all' || selectedFilter === 'healthy') {
      const lineCoordinates: [number, number][] = feeders.map((f) => f.location);
      if (lineCoordinates.length >= 2) {
        L.polyline(lineCoordinates, {
          color: '#0284C7',
          weight: 2.5,
          opacity: 0.6,
          dashArray: '6, 8',
        }).addTo(group);
      }
    }

    // 2. Render Outage Clusters (Red Pulsing Pins + 500m PostGIS buffer circle)
    if (selectedFilter === 'all' || selectedFilter === 'outage') {
      clusters.forEach((cluster) => {
        const isSelected = cluster.id === selectedClusterId;

        // 500m geofence buffer circle
        const circle = L.circle(cluster.center, {
          radius: 500, // 500m radius as defined in PRD & PostGIS query
          color: cluster.status === 'active' ? '#EF4444' : '#F59E0B',
          fillColor: cluster.status === 'active' ? '#EF4444' : '#F59E0B',
          fillOpacity: isSelected ? 0.22 : 0.12,
          weight: isSelected ? 2.5 : 1.2,
          dashArray: isSelected ? undefined : '4, 4',
        });
        circle.addTo(group);

        // Custom pulsing marker
        const iconHtml = `
          <div class="pulse-marker-red">
            <div class="ring"></div>
            <div class="dot"></div>
          </div>
        `;
        const redIcon = L.divIcon({
          html: iconHtml,
          className: '',
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        });

        const marker = L.marker(cluster.center, { icon: redIcon });
        marker.bindTooltip(
          `<div style="font-family: inherit; font-size: 11px; padding: 2px;">
            <b style="color: #EF4444;">🚨 ${cluster.name}</b><br/>
            <span>${cluster.affectedReportCount} Crowdsourced Reports</span><br/>
            <span>Est. Rest: <b>${cluster.estimatedRestoration}</b></span>
          </div>`,
          { direction: 'top', offset: [0, -10] }
        );

        marker.on('click', () => {
          onClusterSelect(cluster);
          map.panTo(cluster.center, { animate: true, duration: 0.6 });
        });

        marker.addTo(group);
      });
    }

    // 3. Render Feeder Substation Nodes (Green / Healthy)
    if (selectedFilter === 'all' || selectedFilter === 'healthy') {
      feeders.forEach((feeder) => {
        const iconHtml = `
          <div class="pulse-marker-green">
            <div class="dot"></div>
          </div>
        `;
        const greenIcon = L.divIcon({
          html: iconHtml,
          className: '',
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        });

        const marker = L.marker(feeder.location, { icon: greenIcon });
        marker.bindTooltip(
          `<div style="font-size: 11px; font-family: inherit;">
            <b style="color: #10B981;">⚡ ${feeder.name}</b><br/>
            <span>Status: <b>${feeder.status.toUpperCase()}</b></span><br/>
            <span>Load: ${feeder.currentLoadKw} kW / ${feeder.capacityKw} kW (${feeder.temperatureC}°C)</span>
          </div>`,
          { direction: 'top', offset: [0, -8] }
        );
        marker.addTo(group);
      });
    }

    // 4. Render Raw Unverified/New Outage Reports (Amber small dots)
    reports.forEach((rep) => {
      const amberIcon = L.divIcon({
        html: `<div class="pulse-marker-amber"><div class="dot"></div></div>`,
        className: '',
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });
      const repMarker = L.marker(rep.location, { icon: amberIcon });
      repMarker.bindTooltip(
        `<div style="font-size: 10px;">
          <b>Report #${rep.id.slice(-4)}</b><br/>
          <span>${rep.locality}</span><br/>
          <i>${rep.reportedAt}</i>
        </div>`,
        { direction: 'bottom' }
      );
      repMarker.addTo(group);
    });
  }, [clusters, feeders, reports, selectedFilter, selectedClusterId, onClusterSelect]);

  return (
    <div className="w-full h-full relative">
      <div ref={mapContainerRef} className="w-full h-full bg-slate-100" />
      {/* Map Legend Overlay at bottom-right */}
      <div className="absolute bottom-4 right-4 z-20 glass-panel rounded-xl px-3 py-2 text-[11px] text-slate-700 shadow-md border border-slate-200 flex flex-col gap-1.5 hidden sm:flex">
        <div className="font-semibold text-slate-900 flex items-center justify-between pb-1 border-b border-slate-200">
          <span>GIS Grid Status</span>
          <span className="text-[9px] text-slate-500 font-normal">500m Radius</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-red-200 inline-block" />
          <span>Active Outage Cluster ($\ge 3$ Reports)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
          <span>Pending Telemetry Verification</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
          <span>Functional Feeder / Substation</span>
        </div>
      </div>
    </div>
  );
};

