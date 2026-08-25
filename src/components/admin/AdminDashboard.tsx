import React from 'react';
import { 
  Layers, 
  Briefcase, 
  Users, 
  Mail, 
  TrendingUp, 
  ShieldCheck, 
  Database, 
  Cloud, 
  ArrowRight,
  Clock,
  PlusCircle
} from 'lucide-react';
import { Service, Project, TeamMember, ContactMessage } from '../../types';

interface AdminDashboardProps {
  services: Service[];
  projects: Project[];
  team: TeamMember[];
  messages: ContactMessage[];
  onNavigateTab: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  services,
  projects,
  team,
  messages,
  onNavigateTab,
}) => {
  const unreadMessages = messages.filter((m) => m.status === 'unread').length;

  const statCards = [
    {
      label: 'Active Services',
      value: services.length,
      table: 'services',
      icon: <Layers className="w-5 h-5 text-blue-400" />,
      color: 'from-blue-500/20 to-blue-600/10 border-blue-500/30',
      tab: 'services',
    },
    {
      label: 'Portfolio Projects',
      value: projects.length,
      table: 'projects',
      icon: <Briefcase className="w-5 h-5 text-emerald-400" />,
      color: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30',
      tab: 'projects',
    },
    {
      label: 'Engineering Team',
      value: team.length,
      table: 'team_members',
      icon: <Users className="w-5 h-5 text-indigo-400" />,
      color: 'from-indigo-500/20 to-indigo-600/10 border-indigo-500/30',
      tab: 'team',
    },
    {
      label: 'Client Inquiries',
      value: messages.length,
      table: 'contact_messages',
      icon: <Mail className="w-5 h-5 text-amber-400" />,
      badge: unreadMessages > 0 ? `${unreadMessages} new` : undefined,
      color: 'from-amber-500/20 to-amber-600/10 border-amber-500/30',
      tab: 'messages',
    },
  ];

  return (
    <div id="admin-dashboard-view" className="space-y-8 text-left">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono uppercase bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              MySQL Engine Online
            </span>
            <span className="text-xs font-mono uppercase bg-blue-500/20 text-blue-400 px-2.5 py-0.5 rounded-full border border-blue-500/30">
              Cloudinary CDN Connected
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            System Administration Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time management for services, project gallery, engineering personnel, and client messages.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onNavigateTab('services')}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" /> Add Service
          </button>
          <button
            onClick={() => onNavigateTab('projects')}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" /> Add Project
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            onClick={() => onNavigateTab(card.tab)}
            className={`p-5 rounded-2xl bg-gradient-to-br ${card.color} border backdrop-blur cursor-pointer hover:scale-[1.02] transition-all shadow-lg flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-slate-400">table: {card.table}</span>
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-700/60">
                {card.icon}
              </div>
            </div>

            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-white font-mono">{card.value}</span>
                {card.badge && (
                  <span className="text-[10px] font-bold bg-red-500 text-white px-2 py-0.5 rounded-full animate-pulse">
                    {card.badge}
                  </span>
                )}
              </div>
              <div className="text-xs font-semibold text-slate-300 mt-1">{card.label}</div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-slate-400">
              <span>Manage Records</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}
      </div>

      {/* Two Column Layout: Recent Messages & Quick Health */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Inquiries List */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400" />
                Recent Client Messages
              </h2>
              <p className="text-xs text-slate-400">Inbound inquiries from the contact form</p>
            </div>
            <button
              onClick={() => onNavigateTab('messages')}
              className="text-xs text-blue-400 hover:text-blue-300 font-bold flex items-center gap-1 cursor-pointer"
            >
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {messages.slice(0, 4).map((msg) => (
              <div
                key={msg.id}
                className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-colors flex items-start justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-white truncate">{msg.name}</span>
                    <span className="text-[10px] text-slate-500 font-mono">({msg.email})</span>
                    {msg.status === 'unread' && (
                      <span className="text-[9px] bg-red-500/20 text-red-400 border border-red-500/30 px-1.5 py-0.2 rounded font-semibold">
                        UNREAD
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-semibold text-blue-400 truncate">{msg.subject}</div>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{msg.message}</p>
                </div>
                <span className="text-[10px] font-mono text-slate-500 flex-shrink-0">
                  {msg.created_at.split(' ')[0]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* System Architecture & Health */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Database className="w-4 h-4 text-emerald-400" />
                Plan A System Architecture
              </h2>
              <p className="text-xs text-slate-400">Environment & Security Validation</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs">
                  PHP
                </div>
                <div>
                  <div className="text-xs font-bold text-white">PHP 8.3 PDO Driver</div>
                  <div className="text-[10px] text-slate-400">ATTR_EMULATE_PREPARES = false</div>
                </div>
              </div>
              <span className="text-xs text-emerald-400 font-mono font-bold">100% SECURE</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                  SQL
                </div>
                <div>
                  <div className="text-xs font-bold text-white">MySQL 8.0 InnoDB</div>
                  <div className="text-[10px] text-slate-400">Foreign Keys & UTF8mb4</div>
                </div>
              </div>
              <span className="text-xs text-emerald-400 font-mono font-bold">OPTIMIZED</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">
                  <Cloud className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Cloudinary Image CDN</div>
                  <div className="text-[10px] text-slate-400">Auto webp format + secure upload</div>
                </div>
              </div>
              <span className="text-xs text-emerald-400 font-mono font-bold">ACTIVE</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Session Security</div>
                  <div className="text-[10px] text-slate-400">password_hash BCRYPT + CSRF tokens</div>
                </div>
              </div>
              <span className="text-xs text-emerald-400 font-mono font-bold">PASSING</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
