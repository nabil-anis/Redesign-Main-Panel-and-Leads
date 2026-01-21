import { LayoutDashboard, Users, BarChart3, Settings, FileText, Calendar, Bell } from 'lucide-react';
import type { View } from '../App';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, view: 'dashboard' as View },
    { id: 'leads', label: 'Leads', icon: Users, view: 'leads' as View },
    { id: 'reports', label: 'Reports', icon: BarChart3, view: 'reports' as View },
    { id: 'calendar', label: 'Calendar', icon: Calendar, view: 'calendar' as View },
    { id: 'documents', label: 'Documents', icon: FileText, view: 'documents' as View },
  ];

  const bottomItems = [
    { id: 'notifications', label: 'Notifications', icon: Bell, view: 'dashboard' as View },
    { id: 'settings', label: 'Settings', icon: Settings, view: 'dashboard' as View },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">L</span>
          </div>
          <span className="font-semibold text-lg">LeadFlow</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.view && (item.id === item.view || item.id === 'reports' || item.id === 'calendar' || item.id === 'documents');
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.view)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-cyan-500 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Navigation */}
      <div className="p-4 border-t border-slate-800">
        <ul className="space-y-1">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.view)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-all"
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}