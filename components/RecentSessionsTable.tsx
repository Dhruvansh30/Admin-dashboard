
import React from 'react';
import { Monitor, Smartphone, Tablet, ExternalLink } from 'lucide-react';
import { recentSessions } from '../data/mockData';

const DeviceIcon: React.FC<{ type: string }> = ({ type }) => {
  switch (type) {
    case 'Desktop': return <Monitor size={16} />;
    case 'Mobile': return <Smartphone size={16} />;
    case 'Tablet': return <Tablet size={16} />;
    default: return <Monitor size={16} />;
  }
};

const RecentSessionsTable: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
      <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
        <h3 className="text-base font-bold text-slate-900">Recent Sessions</h3>
        <button className="flex items-center gap-1.5 text-xs font-bold text-primary-600 hover:text-primary-700">
          View All Sessions
          <ExternalLink size={14} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
              <th className="px-6 py-4 font-bold">Location</th>
              <th className="px-6 py-4 font-bold">Device</th>
              <th className="px-6 py-4 font-bold">Page</th>
              <th className="px-6 py-4 font-bold">Duration</th>
              <th className="px-6 py-4 font-bold">Source</th>
              <th className="px-6 py-4 font-bold text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {recentSessions.map((session) => (
              <tr key={session.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4 text-slate-900 font-medium">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{session.flag}</span>
                    {session.country}
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-500">
                  <div className="flex items-center gap-2">
                    <DeviceIcon type={session.device} />
                    {session.device}
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-900 font-mono text-xs">{session.page}</td>
                <td className="px-6 py-4 text-slate-500">{session.duration}</td>
                <td className="px-6 py-4">
                  <span className={`
                    px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight
                    ${session.source === 'Organic' ? 'bg-blue-50 text-blue-700' : ''}
                    ${session.source === 'Direct' ? 'bg-purple-50 text-purple-700' : ''}
                    ${session.source === 'Social' ? 'bg-emerald-50 text-emerald-700' : ''}
                    ${session.source === 'Referral' ? 'bg-amber-50 text-amber-700' : ''}
                  `}>
                    {session.source}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  {session.status === 'active' ? (
                    <div className="inline-flex items-center gap-2 text-green-600 font-bold text-xs">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      Active
                    </div>
                  ) : (
                    <span className="text-slate-400 text-xs italic">{session.lastSeen}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentSessionsTable;
