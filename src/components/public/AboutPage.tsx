import React from 'react';
import { TeamMember } from '../../types';
import { ShieldCheck, Target, Eye, Award, CheckCircle, Linkedin, Github, Mail } from 'lucide-react';

interface AboutPageProps {
  teamMembers: TeamMember[];
  onNavigate: (view: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ teamMembers, onNavigate }) => {
  return (
    <div id="about-page-root" className="bg-slate-50 min-h-screen">
      {/* Top Banner */}
      <div className="bg-white border-b border-slate-200 py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full font-semibold border border-blue-200 mb-3 inline-block">
            About TechNova Solutions
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Engineering Proven Digital Foundations
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Founded with a commitment to engineering rigor, strict database reliability, and zero-trust cloud architectures.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Our Journey & Commercial Focus
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              TechNova Solutions was established in 2018 by principal cloud architects and software engineers who believed enterprise technology shouldn't be fragile or bloated.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              We specialize in custom web portals, high-throughput PHP core backends, indexed relational MySQL databases, and media CDN acceleration via Cloudinary. Every system we deploy is built for multi-year stability and ease of maintenance.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2 text-blue-600 font-bold mb-1 text-sm">
                  <Target className="w-4 h-4" /> Our Mission
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  To deliver rock-solid, secure digital infrastructure that directly accelerates enterprise growth and operational resilience.
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2 text-indigo-600 font-bold mb-1 text-sm">
                  <Eye className="w-4 h-4" /> Our Vision
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  To be the gold standard in bespoke IT engineering and dependable software architecture across global enterprise markets.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white p-2">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop"
                alt="TechNova Innovation Hub"
                className="w-full h-80 sm:h-96 object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        {/* Core Principles */}
        <div className="text-left">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Core Principles Guiding Our Work
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Non-negotiable architectural standards in every client engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-left">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">Zero-Trust Security</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Prepared statements, password hashing, and principle of least privilege across all database transactions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                <CheckCircle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">Relational Integrity</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Disciplined schema design with foreign keys, indexes, and transactional ACID compliance in MySQL.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-left">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">Measurable SLAs</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Clear uptime benchmarks, sub-second API latency targets, and transparent technical milestones.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-left">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">Developer Ergonomics</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Clean, documented, modular codebase structure ready for GitHub version control and seamless onboarding.
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Team Section */}
        <div className="text-left pt-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full font-semibold border border-blue-200 mb-2 inline-block">
              MySQL Table: team_members
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Senior Leadership & Engineering Team
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              All team records and Cloudinary profile images are dynamically pulled from the MySQL database.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col text-left"
              >
                <div className="aspect-square overflow-hidden bg-slate-100">
                  <img
                    src={member.image_url}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{member.name}</h3>
                    <div className="text-xs font-semibold text-blue-600 mb-2">{member.position}</div>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                      {member.bio}
                    </p>

                    {member.skills && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {member.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-slate-400 mt-auto">
                    {member.linkedin_url && (
                      <a href={member.linkedin_url} target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors p-1" aria-label="LinkedIn">
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {member.github_url && (
                      <a href={member.github_url} target="_blank" rel="noreferrer" className="hover:text-slate-900 transition-colors p-1" aria-label="GitHub">
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {member.email && (
                      <a href={`mailto:${member.email}`} className="hover:text-blue-600 transition-colors p-1" aria-label="Email">
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
