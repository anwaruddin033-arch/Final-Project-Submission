import React from 'react';
import { ArrowRight, ShieldCheck, Cloud, Cpu, CheckCircle2, Zap, Server } from 'lucide-react';

interface HeroProps {
  onNavigate: (view: string) => void;
  onSelectService?: (serviceId: number) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200 py-16 lg:py-24">
      {/* Background Subtle Tech Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-ping" />
              <span>Commercial IT Agency & Cloud Solutions</span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-500 font-mono">Assessment Plan A</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Architecting High-Performance <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                Enterprise Platforms
              </span>
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
              TechNova Solutions builds mission-critical cloud infrastructure, bespoke web applications, AI automations, and zero-trust cybersecurity systems for growing enterprises.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onNavigate('services')}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                Explore All Services <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-6 py-3.5 rounded-xl font-bold text-sm shadow-xs transition-all hover:border-slate-400 cursor-pointer"
              >
                Book Technical Consultation
              </button>

              <button
                onClick={() => onNavigate('admin-dashboard')}
                className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Admin Control Panel
              </button>
            </div>

            {/* Key Trust Badges */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-3 gap-4 max-w-xl">
              <div>
                <div className="text-2xl font-black text-slate-900 font-mono">99.99%</div>
                <div className="text-xs text-slate-500">Service Uptime SLA</div>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <div className="text-2xl font-black text-slate-900 font-mono">150+</div>
                <div className="text-xs text-slate-500">Delivered Projects</div>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <div className="text-2xl font-black text-slate-900 font-mono">24/7</div>
                <div className="text-xs text-slate-500">SRE Engineering</div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Tech Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 bg-white p-3">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
                alt="TechNova Engineering Team"
                className="rounded-2xl w-full h-80 sm:h-96 object-cover"
              />

              {/* Floating Real-time Telemetry Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur text-white p-4 rounded-2xl border border-slate-700/80 shadow-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <Cloud className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                      Cloudinary Media CDN
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <div className="text-[11px] text-slate-400">REST Image API & Global Delivery</div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono uppercase bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30">
                    MySQL PDO
                  </span>
                </div>
              </div>
            </div>

            {/* Accent Floating Chip Top Right */}
            <div className="absolute -top-4 -right-4 bg-white border border-slate-200 rounded-2xl p-3 shadow-lg flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                <Server className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-800">PHP 8.3 Core</div>
                <div className="text-[10px] text-slate-500">Prepared Statements</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
