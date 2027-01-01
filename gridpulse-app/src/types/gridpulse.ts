export interface OutageCluster {
  id: string;
  name: string;
  locality: string;
  pincode: string;
  center: [number, number]; // [lat, lng]
  affectedReportCount: number;
  status: 'active' | 'resolved' | 'investigating';
  startedAt: string;
  estimatedRestoration: string;
  feederLine: string;
  estimatedHouseholds: number;
  severity: 'high' | 'medium' | 'critical';
}

export interface OutageReport {
  id: string;
  userId?: string;
  location: [number, number]; // [lat, lng]
  pincode: string;
  locality: string;
  status: 'unverified' | 'confirmed' | 'resolved';
  reportedAt: string;
  notes?: string;
}

export interface FeederNode {
  id: string;
  name: string;
  substation: string;
  location: [number, number];
  status: 'healthy' | 'overloaded' | 'tripped' | 'maintenance';
  currentLoadKw: number;
  capacityKw: number;
  temperatureC: number;
  lineAgeYears: number;
  healthPercent: number;
}

export interface MaintenanceNotice {
  id: string;
  title: string;
  discom: string;
  pincode: string;
  locality: string;
  scheduledDate: string;
  timeWindow: string;
  affectedFeeders: string[];
  sourceUrl?: string;
}

export interface RwaCommunityMessage {
  id: string;
  author: string;
  role: string; // e.g. "Secretary, Sector 62 RWA"
  timeAgo: string;
  message: string;
  statusType: 'alert' | 'update' | 'verified';
}

