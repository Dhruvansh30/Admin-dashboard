
import React from 'react';
import { MoreHorizontal } from 'lucide-react';
import { topPages } from '../data/mockData';

const TopPagesChart: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-base font-bold text-slate-900">Top 5 Visited Pages</h3>
        <button className="text-slate-400 hover:text-slate-600 p-1">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="space-y-6 flex-1">
        {topPages.map((page, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-slate-700">{page.path}</span>
              <span className="text-slate-400">{page.visitors}</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary-500 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${page.percentage}%`, opacity: 1 - (index * 0.15) }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopPagesChart;
