
import React from 'react';

const locations = [
  { name: 'United States', percentage: '45%', color: 'bg-blue-600' },
  { name: 'Germany', percentage: '12%', color: 'bg-blue-400' },
  { name: 'United Kingdom', percentage: '8%', color: 'bg-blue-300' },
];

const LocationChart: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full">
      <div className="mb-4">
        <h3 className="text-base font-bold text-slate-900">Traffic by Location</h3>
        <p className="text-xs text-slate-500 mt-1">Global distribution of your visitors</p>
      </div>

      <div className="relative flex-1 bg-slate-50 rounded-xl overflow-hidden min-h-[250px] group">
        <img 
          src="https://images.unsplash.com/photo-1589519160732-57fc498494f8?q=80&w=2070&auto=format&fit=crop" 
          alt="World Map" 
          className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-500"
        />
        
        {/* Simplified Map Hotspots */}
        <div className="absolute top-[35%] left-[25%] w-3 h-3 bg-blue-500 rounded-full animate-pulse shadow-lg shadow-blue-500/50"></div>
        <div className="absolute top-[30%] left-[50%] w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-75 shadow-lg shadow-blue-500/50"></div>
        <div className="absolute top-[60%] left-[75%] w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-150 shadow-lg shadow-blue-500/50"></div>

        <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-sm border border-slate-200/50">
          <div className="space-y-2">
            {locations.map((loc, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${loc.color}`}></div>
                <span className="text-xs font-semibold text-slate-900">{loc.name}</span>
                <span className="text-xs text-slate-500 ml-auto">{loc.percentage}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationChart;
