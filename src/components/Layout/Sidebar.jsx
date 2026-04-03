import React from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  CreditCard, 
  PieChart, 
  Target, 
  HelpCircle, 
  Settings 
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: TrendingUp, label: 'Analytics', active: false },
  { icon: CreditCard, label: 'Transactions', active: false },
  { icon: PieChart, label: 'Cards', active: false },
  { icon: Target, label: 'Investment', active: false },
  { icon: Target, label: 'Goals', active: false }
];

const bottomItems = [
  { icon: HelpCircle, label: 'Help Center' },
  { icon: Settings, label: 'Settings' }
];

export const Sidebar = () => {
  return (
    <div className="fixed left-0 top-0 h-full w-60 bg-gray-surface border-r border-gray-border dark:bg-gray-800 dark:border-gray-700 z-10">
      {/* Logo */}
      <div className="p-6 border-b border-gray-border dark:border-gray-700">
        <h1 className="text-xl font-bold text-primary-600">Zorvyn</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map((item, index) => (
            <li key={index}>
              <button
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  item.active
                    ? 'bg-gray-100 text-primary-600 dark:bg-gray-700 dark:text-primary-400'
                    : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
                {item.active && (
                  <div className="ml-auto w-1 h-6 bg-primary-600 rounded-full" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-border dark:border-gray-700">
        <ul className="space-y-1">
          {bottomItems.map((item, index) => (
            <li key={index}>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700 transition-colors">
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
