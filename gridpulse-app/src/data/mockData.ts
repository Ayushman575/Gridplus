import { OutageCluster, FeederNode, MaintenanceNotice, RwaCommunityMessage, OutageReport } from '@/types/gridpulse';

// Sector 62, Noida coordinates: 28.6280, 77.3649
export const INITIAL_CLUSTERS: OutageCluster[] = [
  {
    id: 'cluster-noida-62-a',
    name: 'Sector 62 Block B & C Cluster',
    locality: 'Sector 62, Noida',
    pincode: '201309',
    center: [28.6295, 77.3670],
    affectedReportCount: 14,
    status: 'active',
    startedAt: '42 mins ago',
    estimatedRestoration: '1h 35m',
    feederLine: 'FDR-62-NORTH-11KV',
    estimatedHouseholds: 2450,
    severity: 'critical'
  },
  {
    id: 'cluster-noida-62-b',
    name: 'Khora Colony Border Feeder Fault',
    locality: 'Sector 62 / Khora Border',
    pincode: '201309',
    center: [28.6210, 77.3605],
    affectedReportCount: 7,
    status: 'active',
    startedAt: '18 mins ago',
    estimatedRestoration: '45 mins',
    feederLine: 'FDR-62-WEST-FEEDER',
    estimatedHouseholds: 1800,
    severity: 'high'
  },
  {
    id: 'cluster-noida-63-ind',
    name: 'Sector 63 Industrial Phase III',
    locality: 'Sector 63, Noida',
    pincode: '201307',
    center: [28.6360, 77.3810],
    affectedReportCount: 2,
    status: 'investigating',
    startedAt: '8 mins ago',
    estimatedRestoration: '2h 10m',
    feederLine: 'FDR-63-IND-33KV',
    estimatedHouseholds: 650,
    severity: 'medium'
  }
];

export const INITIAL_FEEDERS: FeederNode[] = [
  {
    id: 'node-sec62-main',
    name: 'PVVNL 33/11kV Substation Sector 62',
    substation: 'Sector 62 Main Substation',
    location: [28.6275, 77.3640],
    status: 'overloaded',
    currentLoadKw: 184,
    capacityKw: 220,
    temperatureC: 42,
    lineAgeYears: 9,
    healthPercent: 68
  },
  {
    id: 'node-sec62-inst',
    name: 'Institutional Area Feeder Substation',
    substation: 'Sector 62 Institutional Zone',
    location: [28.6340, 77.3685],
    status: 'healthy',
    currentLoadKw: 110,
    capacityKw: 200,
    temperatureC: 36,
    lineAgeYears: 4,
    healthPercent: 94
  },
  {
    id: 'node-sec61-link',
    name: 'Sector 61 / 62 Interlink Feeder',
    substation: 'Sector 61 Substation Link',
    location: [28.6180, 77.3620],
    status: 'healthy',
    currentLoadKw: 92,
    capacityKw: 180,
    temperatureC: 38,
    lineAgeYears: 6,
    healthPercent: 88
  }
];

export const MAINTENANCE_NOTICES: MaintenanceNotice[] = [
  {
    id: 'maint-101',
    title: '33kV Transformer Oil Filtration & Busbar Servicing',
    discom: 'PVVNL (Pashchimanchal Vidyut Vitran Nigam)',
    pincode: '201309',
    locality: 'Sector 62 Blocks A, B, C',
    scheduledDate: 'Tomorrow, 11 Nov 2026',
    timeWindow: '10:00 AM - 02:00 PM (4 hrs)',
    affectedFeeders: ['FDR-62-NORTH-11KV', 'FDR-62-LOCAL-02'],
    sourceUrl: 'https://pvvnl.org/notices/2026/sec62'
  },
  {
    id: 'maint-102',
    title: 'Vegetation Trimming Near Overhead 11kV Cables',
    discom: 'PVVNL Noida Circle',
    pincode: '201307',
    locality: 'Sector 63 Commercial Complex',
    scheduledDate: 'Thursday, 12 Nov 2026',
    timeWindow: '06:00 AM - 09:00 AM (3 hrs)',
    affectedFeeders: ['FDR-63-IND-33KV']
  }
];

export const RWA_MESSAGES: RwaCommunityMessage[] = [
  {
    id: 'msg-1',
    author: 'Col. R.K. Sharma',
    role: 'RWA President, Sector 62 C-Block',
    timeAgo: '12m ago',
    message: 'PVVNL Junior Engineer contacted. Team is on-site at Substation 62 fixing high-tension cable fault. Diesel generators active in towers 1-4.',
    statusType: 'verified'
  },
  {
    id: 'msg-2',
    author: 'Anjali Verma',
    role: 'AOA Committee, Sector 62',
    timeAgo: '28m ago',
    message: 'Sudden voltage fluctuation preceded the cut around 3:30 PM. Inverters holding up for now.',
    statusType: 'alert'
  },
  {
    id: 'msg-3',
    author: 'PVVNL Dispatch Bot',
    role: 'Official DISCOM Relay',
    timeAgo: '35m ago',
    message: 'Automated telemetry detected trip on 11kV line feeding 2,450 households. Rapid response unit dispatched.',
    statusType: 'update'
  }
];

export const INITIAL_REPORTS: OutageReport[] = [
  {
    id: 'rep-01',
    location: [28.6292, 77.3668],
    pincode: '201309',
    locality: 'Sector 62 B-Block, Noida',
    status: 'confirmed',
    reportedAt: '39m ago'
  },
  {
    id: 'rep-02',
    location: [28.6298, 77.3674],
    pincode: '201309',
    locality: 'Sector 62 C-Block, Noida',
    status: 'confirmed',
    reportedAt: '32m ago'
  },
  {
    id: 'rep-03',
    location: [28.6212, 77.3602],
    pincode: '201309',
    locality: 'Near Khora Underpass',
    status: 'confirmed',
    reportedAt: '17m ago'
  }
];

