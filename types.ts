
export interface Stat {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: string;
  color: string;
}

export interface TrafficData {
  name: string;
  visitors: number;
}

export interface SourceData {
  name: string;
  value: number;
  color: string;
}

export interface TopPageData {
  path: string;
  visitors: string;
  percentage: number;
}

export interface Session {
  id: string;
  country: string;
  flag: string;
  device: string;
  page: string;
  duration: string;
  source: string;
  status: 'active' | 'inactive';
  lastSeen: string;
}

export enum DeviceType {
  DESKTOP = 'Desktop',
  MOBILE = 'Mobile',
  TABLET = 'Tablet'
}
