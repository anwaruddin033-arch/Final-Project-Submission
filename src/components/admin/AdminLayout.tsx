import React, { useState } from 'react';
import { AdminUser } from '../../types';
import { 
  LayoutDashboard, 
  Layers, 
  Briefcase, 
  Users, 
  Mail, 
  Database, 
  LogOut, 
  Globe, 
  Menu, 
  X, 
  Cpu, 
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Cloud
} from 'lucide-react';
import { storage } from '../../services/storage';

interface AdminLayoutProps {
  adminUser: AdminUser;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
  onViewPublicSite: () => void;
  unreadCount: number;
  onDatabaseReset?: () => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  adminUser,
  activeTab,
  onTabChange,
  onLogout,
  onViewPublicSite,
  unreadCount,
  onDatabaseReset,
  children,
}) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'services', label: 'Manage Services', icon: <Layers className="w-4 h-4" /> },
    { id: 'projects', label: 'Manage Projects', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'team', label: 'Manage Team', icon: <Users className="w-4 h-4" /> },
    { 
      id: 'messages', 
      label: 'Client Inquiries', 
      icon: <Mail className="w-4 h-4" />, 
      badge: unreadCount > 0 ? unreadCount : undefined 
    },
    { id: 'database', label: 'MySQL ER & Tables', icon: <Database className="w-4 h-4" /> },
  ];

  const handleMenuClick = (tabId: string) => {
    onTabChange(tabId);
    setMobileSidebarOpen(false);
  };

  const handleResetData = () => {
    if (window.confirm('Reset all MySQL tables (Services, Projects, Team, Messages) back to default seed data?')) {
      storage.resetToDefaults();
      if (onDatabaseReset) onDatabaseReset();
    }
  };

  return (
    <div id="admin-portal-root" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* Mobile Top Header */}
      <div className="md:hidden bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <span className="font-bold text-sm text-white">TechNova Admin</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onViewPublicSite}
            className="p-2 text-slate-400 hover:text-white"
            title="View Public Site"
          >
            <Globe className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-2 text-slate-300 hover:text-white"
          >
            {mobileSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between transition-transform duration-200 ease-in-out md:static md:translate-x-0 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div>
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <div className="font-extrabold text-sm text-white tracking-tight">
                  TechNova<span className="text-blue-500">.Admin</span>
                </div>
                <div className="text-[10px] uppercase font-mono text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  PHP/MySQL Active
                </div>
              </div>
            </div>
          </div>

          {/* Admin User Info Tag */}
          <div className="p-4 bg-slate-950/60 border-b border-slate-800/80 mx-3 my-3 rounded-xl flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-300 font-bold flex items-center justify-center text-xs">
              {adminUser.username.substring(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-white truncate">{adminUser.username}</div>
              <div className="text-[10px] text-slate-400 truncate">{adminUser.role}</div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleMenuClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <button
            onClick={onViewPublicSite}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
          >
            <Globe className="w-4 h-4 text-blue-400" />
            <span>View Public Website</span>
          </button>

          <button
            onClick={handleResetData}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 transition-colors cursor-pointer"
            title="Reset Database to Seed State"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo DB</span>
          </button>

          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out Admin</span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 bg-slate-950 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
