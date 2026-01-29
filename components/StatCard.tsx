
import React from 'react';
import { Users, Activity, LogOut, ShoppingCart, TrendingUp, TrendingDown } from 'lucide-react';
import { Stat } from '../types';

const iconMap: Record<string, React.FC<any>> = {
  'users': Users,
  'activity': Activity,
  'log-out': LogOut,
  'shopping-cart': ShoppingCart,
};

const colorMap: Record<string, string> = {
  'blue': 'bg-blue-50 text-blue-600',
  'purple': 'bg-purple-50 text-purple-600',
  'orange': 'bg-orange-50 text-orange-600',
  'teal': 'bg-teal-50 text-teal-600',
};

const StatCard: React.FC<Stat> = ({ label, value, change, trend, icon, color }) => {
  const Icon = iconMap[icon];

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <div className={`p-2.5 rounded-xl ${colorMap[color]} group-hover:scale-110 transition-transform`}>
          <Icon size={18} />
        </div>
      </div>
      
      <div className="mt-4 flex items-baseline gap-2">
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        {trend === 'neutral' ? (
          <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-100 text-slate-600">
            {change}
          </span>
        ) : (
          <span className={`flex items-center gap-0.5 px-2 py-0.5 text-xs font-semibold rounded-full ${
            trend === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
          }`}>
            {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {change}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
