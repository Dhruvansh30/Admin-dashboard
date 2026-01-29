
import React from 'react';
import { LayoutDashboard, BarChart3, PieChart, Users, Settings, HelpCircle, FileText, Share2 } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: BarChart3, label: 'Analytics', active: false },
  { icon: PieChart, label: 'Reports', active: false },
  { icon: Users, label: 'Audience', active: false },
  { icon: Share2, label: 'Acquisition', active: false },
  { icon: FileText, label: 'Content', active: false },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 left-0 z-50 h-screen w-64 bg-white border-r border-slate-200 transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          <div className="flex items-center gap-3 px-6 py-8">
            <div className="bg-primary-600 text-white p-2 rounded-lg">
              <BarChart3 size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">Analytics Pro</span>
          </div>

          <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
            <p className="px-2 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Main Menu</p>
            {navItems.map((item, index) => (
              <a
                key={index}
                href="#"
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${item.active 
                    ? 'bg-primary-50 text-primary-600' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                `}
              >
                <item.icon size={20} />
                {item.label}
              </a>
            ))}

            <div className="pt-8">
              <p className="px-2 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">System</p>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                <Settings size={20} />
                Settings
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                <HelpCircle size={20} />
                Help Center
              </a>
            </div>
          </nav>

          <div className="p-4 border-t border-slate-100">
            <div className="bg-slate-50 p-4 rounded-xl">
              <p className="text-sm font-semibold text-slate-900">Pro Plan</p>
              <p className="text-xs text-slate-500 mt-1">Get advanced reports and unlimited tracking.</p>
              <button className="w-full mt-3 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
