import React, { useState } from 'react';
import { Project } from '../../types';
import { Cloud, Eye, ExternalLink, Search, CheckCircle2 } from 'lucide-react';

interface ProjectsPageProps {
  projects: Project[];
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ projects }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLightbox, setSelectedLightbox] = useState<Project | null>(null);

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  const filtered = projects.filter((project) => {
    const matchesCat = activeCategory === 'All' || project.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !searchQuery ||
      project.title.toLowerCase().includes(q) ||
      project.description.toLowerCase().includes(q) ||
      (project.tags && project.tags.some((t) => t.toLowerCase().includes(q)));
    return matchesCat && matchesQuery;
  });

  return (
    <div id="projects-page-root" className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-14 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="bg-emerald-50 text-emerald-700 text-xs px-3 py-1 rounded-full font-semibold border border-emerald-200 mb-2 inline-block">
            MySQL Dynamic Gallery & Case Studies
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Client Case Studies & Enterprise Projects
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto">
            Explore commercial web applications, banking engines, healthcare systems, and AI platforms delivered by TechNova.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Controls */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by client, stack, or domain..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>
            <div className="text-xs text-slate-500 font-mono">
              Showing <span className="font-bold text-slate-900">{filtered.length}</span> of {projects.length} case studies
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col group"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-slate-900">
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-slate-900/80 backdrop-blur text-white text-xs px-3 py-1 rounded-full font-medium shadow-xs">
                    {project.category}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedLightbox(project)}
                  className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-slate-900 text-xs px-3 py-1.5 rounded-xl font-bold backdrop-blur flex items-center gap-1.5 shadow-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" /> Lightbox Zoom
                </button>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-slate-500 font-medium mb-1 flex items-center gap-2">
                    <span>{project.client || 'Enterprise Client'}</span>
                    <span>&bull;</span>
                    <span>{project.completion_date || '2024'}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {project.metrics && (
                    <div className="bg-emerald-50/80 border border-emerald-200/80 p-3 rounded-xl mb-4">
                      <div className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider">
                        Outcome Metric
                      </div>
                      <div className="text-xs font-bold text-emerald-950 mt-0.5">
                        {project.metrics}
                      </div>
                    </div>
                  )}

                  {project.tags && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <span className="text-xs font-mono text-slate-400">
                    ID: #{project.id} &bull; Cloudinary
                  </span>
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      Case Brief <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedLightbox && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl p-6 relative text-left text-white">
            <button
              onClick={() => setSelectedLightbox(null)}
              className="absolute top-4 right-4 bg-slate-800 hover:bg-slate-700 text-white rounded-full p-2"
            >
              &times;
            </button>
            <img
              src={selectedLightbox.image_url}
              alt={selectedLightbox.title}
              className="w-full max-h-[500px] object-contain rounded-2xl mb-4 bg-black"
            />
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">{selectedLightbox.title}</h3>
                <p className="text-xs text-slate-400">{selectedLightbox.category} &bull; {selectedLightbox.client}</p>
              </div>
              <span className="text-xs font-mono bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full border border-blue-500/30">
                Cloudinary Asset ID: {selectedLightbox.image_public_id || 'technova_img'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
