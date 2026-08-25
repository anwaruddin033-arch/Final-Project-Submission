import React, { useState } from 'react';
import { Project } from '../../types';
import { ExternalLink, Layers, CheckCircle2, Cloud, ArrowRight, Eye } from 'lucide-react';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject?: (project: Project) => void;
  onViewAll?: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onSelectProject,
  onViewAll,
}) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedLightbox, setSelectedLightbox] = useState<Project | null>(null);

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200 mb-3">
              <Cloud className="w-3.5 h-3.5" />
              <span>Cloudinary Image Gallery</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Featured Case Studies & Work
            </h2>
            <p className="text-slate-600 mt-2 text-base max-w-xl">
              Engineered for enterprise scale, reliability, and security across diverse industry domains.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-white text-blue-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.slice(0, 4).map((project) => (
            <div
              key={project.id}
              className="bg-slate-50 rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col group text-left"
            >
              {/* Image with hover zoom */}
              <div className="relative aspect-16/10 overflow-hidden bg-slate-900">
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-slate-900/80 backdrop-blur text-white text-xs px-3 py-1 rounded-full font-medium">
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

              {/* Content */}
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

                  {/* Impact Metric */}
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

                  {/* Tags */}
                  {project.tags && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-white text-slate-700 border border-slate-200 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between mt-auto">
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

        {onViewAll && (
          <div className="text-center mt-12">
            <button
              onClick={onViewAll}
              className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 px-6 py-3 rounded-full text-sm font-bold border border-slate-200 transition-all cursor-pointer"
            >
              View All Projects Gallery <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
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
    </section>
  );
};
