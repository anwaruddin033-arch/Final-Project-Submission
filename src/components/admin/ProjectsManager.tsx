import React, { useState } from 'react';
import { Project } from '../../types';
import { storage } from '../../services/storage';
import { CloudinaryUploader } from '../common/CloudinaryUploader';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Briefcase, 
  X, 
  ExternalLink,
  Tag,
  CheckCircle2
} from 'lucide-react';

interface ProjectsManagerProps {
  projects: Project[];
  onRefresh: () => void;
}

export const ProjectsManager: React.FC<ProjectsManagerProps> = ({ projects, onRefresh }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'FinTech Systems',
    client: '',
    completion_date: '2024-03',
    description: '',
    metrics: '',
    image_url: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/projects/fintech_banking_cdn',
    live_url: 'https://example.com/demo',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  });

  const [tagInput, setTagInput] = useState('');

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.client && p.client.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleOpenCreate = () => {
    setFormData({
      title: '',
      slug: '',
      category: 'FinTech Systems',
      client: '',
      completion_date: '2024-06',
      description: '',
      metrics: '+40% operational throughput with sub-50ms latency',
      image_url: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop',
      image_public_id: 'technova/projects/fintech_banking_cdn',
      live_url: 'https://example.com',
      tags: ['TypeScript', 'Cloudinary', 'MySQL'],
    });
    setIsCreating(true);
    setEditingProject(null);
  };

  const handleOpenEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      slug: project.slug,
      category: project.category,
      client: project.client || '',
      completion_date: project.completion_date || '',
      description: project.description,
      metrics: project.metrics || '',
      image_url: project.image_url,
      image_public_id: project.image_public_id || 'technova/projects/default',
      live_url: project.live_url || '',
      tags: project.tags || [],
    });
    setIsCreating(false);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Delete this case study permanently from the MySQL projects table?')) {
      storage.deleteProject(id);
      onRefresh();
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const slug = formData.slug.trim() || formData.title.toLowerCase().replace(/[^a-z0-9]/g, '-');

    if (editingProject) {
      storage.updateProject(editingProject.id, {
        ...formData,
        slug,
      });
    } else {
      storage.addProject({
        ...formData,
        slug,
        is_featured: true,
        order_index: 0,
      });
    }

    setIsCreating(false);
    setEditingProject(null);
    onRefresh();
  };

  const handleAddTag = () => {
    if (!tagInput.trim()) return;
    setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
    setTagInput('');
  };

  const handleRemoveTag = (index: number) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((_, i) => i !== index),
    });
  };

  return (
    <div id="projects-manager-view" className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
              MySQL Table: projects ({projects.length} records)
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Manage Portfolio & Case Studies
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Publish client case studies with outcome metrics and Cloudinary media assets.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-emerald-500/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Case Study
        </button>
      </div>

      {/* Search */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by title, client, or category..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4 font-mono">ID</th>
                <th className="py-3.5 px-4">Project & Media</th>
                <th className="py-3.5 px-4">Client / Domain</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Outcome Metric</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {filtered.map((project) => (
                <tr key={project.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-slate-400 font-bold">#{project.id}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={project.image_url}
                        alt={project.title}
                        className="w-12 h-9 rounded-lg object-cover border border-slate-700 bg-slate-800"
                      />
                      <div>
                        <div className="font-bold text-white">{project.title}</div>
                        <div className="text-[11px] text-slate-400 font-mono">slug: /{project.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300 font-medium">
                    {project.client || 'Enterprise'}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md text-[11px] border border-slate-700">
                      {project.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-emerald-400 font-medium max-w-xs truncate">
                    {project.metrics || 'High Performance'}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(project)}
                        className="p-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors cursor-pointer"
                        title="Edit Project"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors cursor-pointer"
                        title="Delete Project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {(isCreating || editingProject) && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 text-left">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <div>
                <h3 className="text-xl font-bold text-white">
                  {editingProject ? `Edit Project (MySQL ID: #${editingProject.id})` : 'New Case Study'}
                </h3>
                <p className="text-xs text-slate-400">Updates the MySQL projects table</p>
              </div>
              <button
                onClick={() => {
                  setIsCreating(false);
                  setEditingProject(null);
                }}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Omnichannel FinTech Core Engine"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="FinTech Systems">FinTech Systems</option>
                    <option value="HealthTech Portals">HealthTech Portals</option>
                    <option value="Supply Chain">Supply Chain</option>
                    <option value="Cyber Defense">Cyber Defense</option>
                    <option value="AI Systems">AI Systems</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={formData.client}
                    onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                    placeholder="e.g. Apex Global Bank"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Outcome Metric
                  </label>
                  <input
                    type="text"
                    value={formData.metrics}
                    onChange={(e) => setFormData({ ...formData, metrics: e.target.value })}
                    placeholder="e.g. 99.999% uptime with 2.4M daily transactions"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Cloudinary Picker */}
              <CloudinaryUploader
                currentUrl={formData.image_url}
                currentPublicId={formData.image_public_id}
                onImageSelected={(url, publicId) => {
                  setFormData({
                    ...formData,
                    image_url: url,
                    image_public_id: publicId,
                  });
                }}
                folder="technova/projects"
                label="Case Study Featured Image (Cloudinary Hosted)"
              />

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Project Description & Architectural Scope *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Explain the client problem, architectural solution, and engineering delivery..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Tags */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Technology Tags
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder="Add tag (e.g. Kafka)"
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs rounded-xl font-bold"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {formData.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-slate-950 border border-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-lg flex items-center gap-1.5"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(idx)}
                        className="text-slate-500 hover:text-red-400"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreating(false);
                    setEditingProject(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md shadow-emerald-500/20"
                >
                  {editingProject ? 'Update Project Record' : 'Save Project to MySQL'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
