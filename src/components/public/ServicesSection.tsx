import React from 'react';
import { Service } from '../../types';
import { ArrowRight, CheckCircle2, Sparkles, Server, Tag } from 'lucide-react';

interface ServicesSectionProps {
  services: Service[];
  onSelectService: (service: Service) => void;
  onViewAll: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectService,
  onViewAll,
}) => {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Database-Driven Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Specialized Enterprise IT Services
          </h2>
          <p className="text-slate-600 mt-3 text-base">
            Every service is dynamically loaded from the MySQL <code className="text-blue-600 font-mono text-sm">services</code> table and rendered with Cloudinary media assets.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all flex flex-col overflow-hidden group text-left"
            >
              {/* Media with Category Badge */}
              <div className="relative aspect-video overflow-hidden bg-slate-100">
                <img
                  src={service.image_url}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-slate-900/80 backdrop-blur text-white text-xs px-2.5 py-1 rounded-full font-medium shadow-xs">
                    {service.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-2 mb-4">
                    {service.short_description}
                  </p>

                  {/* Tech stack chips */}
                  {service.technologies && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {service.technologies.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div>
                    <div className="text-[11px] text-slate-400 font-medium">Starting at</div>
                    <div className="text-sm font-bold text-blue-600 font-mono">
                      {service.price_starting || 'Custom Quote'}
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectService(service)}
                    className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                  >
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button
            onClick={onViewAll}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-7 py-3 rounded-full text-sm font-bold shadow-md transition-all hover:scale-105 cursor-pointer"
          >
            Browse Complete Services Catalog <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
