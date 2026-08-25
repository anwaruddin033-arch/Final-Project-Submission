import React from 'react';
import { Layers, Briefcase, Award, Headphones } from 'lucide-react';

interface StatsSectionProps {
  totalServices: number;
  totalProjects: number;
}

export const StatsSection: React.FC<StatsSectionProps> = ({ totalServices, totalProjects }) => {
  const stats = [
    {
      icon: <Layers className="w-6 h-6 text-blue-600" />,
      value: `${totalServices}+`,
      label: 'Core IT Practices',
      description: 'Cloud, AI, Security, Web & Mobile',
      color: 'bg-blue-50 border-blue-100',
    },
    {
      icon: <Briefcase className="w-6 h-6 text-emerald-600" />,
      value: `${totalProjects}+`,
      label: 'Commercial Deployments',
      description: 'FinTech, Health, SaaS & Retail',
      color: 'bg-emerald-50 border-emerald-100',
    },
    {
      icon: <Award className="w-6 h-6 text-amber-600" />,
      value: '100%',
      label: 'On-Time Milestones',
      description: 'Rigorous sprint delivery cadence',
      color: 'bg-amber-50 border-amber-100',
    },
    {
      icon: <Headphones className="w-6 h-6 text-indigo-600" />,
      value: '24/7/365',
      label: 'SRE Support SLA',
      description: 'Proactive incident response hotline',
      color: 'bg-indigo-50 border-indigo-100',
    },
  ];

  return (
    <section className="py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`p-5 rounded-2xl border ${stat.color} transition-all hover:shadow-md bg-white text-left`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-3">
                {stat.icon}
              </div>
              <div className="text-3xl font-black text-slate-900 font-mono tracking-tight">{stat.value}</div>
              <div className="text-sm font-bold text-slate-800 mt-0.5">{stat.label}</div>
              <div className="text-xs text-slate-500 mt-1">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
