
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { trafficSources } from '../data/mockData';

const TrafficSourcesChart: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-full flex flex-col">
      <div className="mb-6">
        <h3 className="text-base font-bold text-slate-900">Traffic Sources</h3>
        <p className="text-xs text-slate-500 mt-1">Breakdown by acquisition channel</p>
      </div>

      <div className="flex-1 relative min-h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={trafficSources}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={8}
              dataKey="value"
            >
              {trafficSources.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold text-slate-900">40%</span>
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Organic</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-6">
        {trafficSources.map((source, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: source.color }}></div>
            <span className="text-xs font-medium text-slate-600">{source.name}</span>
            <span className="text-xs font-bold text-slate-900 ml-auto">{source.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrafficSourcesChart;
