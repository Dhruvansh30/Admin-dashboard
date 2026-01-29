
import { Stat, TrafficData, SourceData, TopPageData, Session } from '../types';

export const stats: Stat[] = [
  { label: 'Total Visitors', value: '142,302', change: '12%', trend: 'up', icon: 'users', color: 'blue' },
  { label: 'Active Users', value: '1,204', change: 'Live', trend: 'neutral', icon: 'activity', color: 'purple' },
  { label: 'Bounce Rate', value: '42.5%', change: '2.1%', trend: 'down', icon: 'log-out', color: 'orange' },
  { label: 'Conversion Rate', value: '3.8%', change: '0.5%', trend: 'up', icon: 'shopping-cart', color: 'teal' },
];

export const trafficTrends: TrafficData[] = [
  { name: 'Mon', visitors: 12000 },
  { name: 'Tue', visitors: 19000 },
  { name: 'Wed', visitors: 15000 },
  { name: 'Thu', visitors: 28000 },
  { name: 'Fri', visitors: 22000 },
  { name: 'Sat', visitors: 14000 },
  { name: 'Sun', visitors: 18000 },
];

export const trafficSources: SourceData[] = [
  { name: 'Organic', value: 40, color: '#3b82f6' },
  { name: 'Direct', value: 30, color: '#8b5cf6' },
  { name: 'Social', value: 20, color: '#10b981' },
  { name: 'Referral', value: 10, color: '#f59e0b' },
];

export const topPages: TopPageData[] = [
  { path: '/home', visitors: '45k', percentage: 85 },
  { path: '/pricing', visitors: '28k', percentage: 65 },
  { path: '/blog/post-1', visitors: '18k', percentage: 45 },
  { path: '/features', visitors: '12k', percentage: 30 },
  { path: '/contact', visitors: '8k', percentage: 20 },
];

export const recentSessions: Session[] = [
  { id: '1', country: 'United States', flag: '🇺🇸', device: 'Desktop', page: '/home', duration: '2m 30s', source: 'Organic', status: 'active', lastSeen: 'Just now' },
  { id: '2', country: 'Germany', flag: '🇩🇪', device: 'Mobile', page: '/pricing', duration: '0m 45s', source: 'Direct', status: 'inactive', lastSeen: '2 min ago' },
  { id: '3', country: 'United Kingdom', flag: '🇬🇧', device: 'Tablet', page: '/blog/post-1', duration: '4m 12s', source: 'Social', status: 'inactive', lastSeen: '5 min ago' },
  { id: '4', country: 'India', flag: '🇮🇳', device: 'Desktop', page: '/features', duration: '1m 20s', source: 'Referral', status: 'inactive', lastSeen: '12 min ago' },
  { id: '5', country: 'Canada', flag: '🇨🇦', device: 'Mobile', page: '/home', duration: '3m 15s', source: 'Organic', status: 'active', lastSeen: 'Just now' },
];
