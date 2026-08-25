import React from 'react';
import { Cpu, Linkedin, Github, Twitter, Youtube, ArrowRight, Shield, Database, Cloud } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-12 border-t border-slate-800 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                TechNova<span className="text-blue-500">.Solutions</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Premier IT consultancy delivering resilient multi-cloud architectures, bespoke software platforms, and zero-trust cybersecurity for modern commercial enterprises.
            </p>
            <div className="flex gap-2 pt-2">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500 text-slate-400 hover:text-blue-400 flex items-center justify-center transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500 text-slate-400 hover:text-white flex items-center justify-center transition-colors" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500 text-slate-400 hover:text-red-400 flex items-center justify-center transition-colors" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-4">
              Website Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer">
                  About & Team
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors cursor-pointer">
                  Core Services Catalog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('projects')} className="hover:text-white transition-colors cursor-pointer">
                  Case Studies & Gallery
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Contact & RFP
                </button>
              </li>
            </ul>
          </div>

          {/* Practices */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-4">
              Technical Practices
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>Cloud Migration & Kubernetes</li>
              <li>Bespoke Web & API Platforms</li>
              <li>Applied AI & Data Engineering</li>
              <li>Zero-Trust Cybersecurity Audits</li>
              <li>Mobile App Development</li>
            </ul>
          </div>

          {/* Architecture Badges & Portal */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-4">
              Assessment Plan A
            </h4>
            <div className="space-y-2">
              <button
                onClick={() => onNavigate('code-inspector')}
                className="w-full text-left p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs text-slate-300 transition-colors flex items-center justify-between cursor-pointer"
              >
                <span>Inspect PHP & SQL Code</span>
                <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
              </button>

              <button
                onClick={() => onNavigate('admin-dashboard')}
                className="w-full text-left p-2.5 rounded-xl bg-blue-950/40 border border-blue-900/60 hover:border-blue-700 text-xs text-blue-300 transition-colors flex items-center justify-between cursor-pointer"
              >
                <span>Admin Management Portal</span>
                <Shield className="w-3.5 h-3.5 text-blue-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} <strong className="text-slate-300">TechNova Solutions</strong>. All Rights Reserved. Production-Grade Final Year Project.
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Database className="w-3 h-3 text-emerald-400" /> MySQL PDO Engine
            </span>
            <span>&bull;</span>
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Cloud className="w-3 h-3 text-blue-400" /> Cloudinary CDN Active
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
