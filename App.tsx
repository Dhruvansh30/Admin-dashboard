
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import StatCard from './components/StatCard';
import TrafficTrendsChart from './components/TrafficTrendsChart';
import TrafficSourcesChart from './components/TrafficSourcesChart';
import TopPagesChart from './components/TopPagesChart';
import LocationChart from './components/LocationChart';
import RecentSessionsTable from './components/RecentSessionsTable';
import { stats } from './data/mockData';
import { Calendar, ChevronDown } from 'lucide-react';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [deviceFilter, setDeviceFilter] = useState('Desktop');

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      <div className="flex-1 flex flex-col lg:pl-64 transition-all duration-300">
        <Navbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div className="space-y-1">
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
              <p className="text-sm text-slate-500">Welcome back! Here's an overview of your site performance today.</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-sm transition-all">
                <Calendar size={16} className="text-slate-400" />
                Last 30 Days
                <ChevronDown size={14} className="text-slate-400" />
              </button>

              <div className="bg-slate-200/50 p-1 rounded-xl flex items-center shadow-inner">
                {['Desktop', 'Mobile', 'Tablet'].map((dev) => (
                  <button
                    key={dev}
                    onClick={() => setDeviceFilter(dev)}
                    className={`
                      px-4 py-1.5 rounded-lg text-xs font-bold transition-all
                      ${deviceFilter === dev 
                        ? 'bg-white text-primary-600 shadow-sm' 
                        : 'text-slate-500 hover:text-slate-900'}
                    `}
                  >
                    {dev}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* KPI Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </div>

          {/* Primary Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <TrafficTrendsChart />
            </div>
            <div>
              <TrafficSourcesChart />
            </div>
          </div>

          {/* Secondary Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <TopPagesChart />
            <LocationChart />
          </div>

          {/* Table Section */}
          <RecentSessionsTable />
        </main>

        <footer className="mt-auto px-8 py-6 border-t border-slate-200 text-center text-sm text-slate-400">
          <p>&copy; 2024 Analytics Admin Pro. Built for high-performance SaaS monitoring.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
