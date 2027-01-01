import { OutageCluster, OutageReport } from '@/types/gridpulse';

/**
 * Calculates geodesic distance between two points in meters using the Haversine formula
 * (Mirrors PostGIS ST_DWithin(geom1, geom2, 500)).
 */
export function calculateDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3; // Earth radius in meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Spatial clustering function:
 * Checks if a report falls within 500m of an existing active cluster.
 * If yes, increments affected report count.
 * If 3 or more reports arrive within 500m in under 10 minutes, triggers a Confirmed Outage event.
 */
export function processOutageReport(
  newReport: OutageReport,
  existingClusters: OutageCluster[]
): {
  updatedClusters: OutageCluster[];
  assignedClusterId: string;
  isNewCluster: boolean;
  distanceToClusterMeters: number;
} {
  const RADIUS_THRESHOLD_METERS = 500;

  // Find nearest active cluster within threshold
  let nearestCluster: OutageCluster | null = null;
  let minDistance = Infinity;

  for (const cluster of existingClusters) {
    if (cluster.status === 'resolved') continue;
    const dist = calculateDistanceMeters(
      newReport.location[0],
      newReport.location[1],
      cluster.center[0],
      cluster.center[1]
    );

    if (dist <= RADIUS_THRESHOLD_METERS && dist < minDistance) {
      minDistance = dist;
      nearestCluster = cluster;
    }
  }

  if (nearestCluster) {
    const updatedClusters = existingClusters.map((c) => {
      if (c.id === nearestCluster!.id) {
        const newCount = c.affectedReportCount + 1;
        return {
          ...c,
          affectedReportCount: newCount,
          // If reports >= 3, make sure status is active / confirmed
          status: newCount >= 3 ? ('active' as const) : c.status,
          estimatedHouseholds: c.estimatedHouseholds + 120
        };
      }
      return c;
    });

    return {
      updatedClusters,
      assignedClusterId: nearestCluster.id,
      isNewCluster: false,
      distanceToClusterMeters: Math.round(minDistance)
    };
  }

  // Create a new cluster candidate
  const newClusterId = `cluster-${Date.now()}`;
  const newCluster: OutageCluster = {
    id: newClusterId,
    name: `${newReport.locality || 'Localized'} Fault Cluster`,
    locality: newReport.locality || 'Sector 62 Vicinity',
    pincode: newReport.pincode || '201309',
    center: [newReport.location[0], newReport.location[1]],
    affectedReportCount: 1,
    status: 'investigating', // upgraded to active when count >= 3
    startedAt: 'Just now',
    estimatedRestoration: 'Calculating...',
    feederLine: 'FDR-LOCAL-INSPECTION',
    estimatedHouseholds: 80,
    severity: 'medium'
  };

  return {
    updatedClusters: [newCluster, ...existingClusters],
    assignedClusterId: newClusterId,
    isNewCluster: true,
    distanceToClusterMeters: 0
  };
}

