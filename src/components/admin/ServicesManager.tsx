import React, { useState } from 'react';
import { Service } from '../../types';
import { storage } from '../../services/storage';
import { CloudinaryUploader } from '../common/CloudinaryUploader';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  Layers, 
  Cloud, 
  Server, 
  AlertCircle,
  Eye
} from 'lucide-react';

interface ServicesManagerProps {
  services: Service[];
  onRefresh: () => void;
}

export const ServicesManager: React.FC<ServicesManagerProps> = ({ services, onRefresh }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'Cloud Architecture',
    short_description: '',
    description: '',
    image_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/services/cloud_infrastructure_cdn',
    icon: 'Cloud',
    features: ['Multi-Region VPC', 'Kubernetes Helm Automation', '24/7 Monitoring'],
    technologies: ['AWS', 'Kubernetes', 'Terraform', 'Docker'],
    price_starting: '$4,500 / mo',
  });

  const [featureInput, setFeatureInput] = useState('');
  const [techInput, setTechInput] = useState('');

  const filtered = services.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenCreate = () => {
    setFormData({
      title: '',
      slug: '',
      category: 'Cloud Architecture',
      short_description: '',
      description: '',
      image_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
      image_public_id: 'technova/services/cloud_infrastructure_cdn',
      icon: 'Cloud',
      features: ['Automated CI/CD', 'Zero-Downtime Migration', 'SOC2 Compliant'],
      technologies: ['AWS', 'Kubernetes', 'Terraform'],
      price_starting: '$3,500',
    });
    setIsCreating(true);
    setEditingService(null);
  };

  const handleOpenEdit = (service: Service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      slug: service.slug,
      category: service.category,
      short_description: service.short_description,
      description: service.description,
      image_url: service.image_url,
      image_public_id: service.image_public_id || 'technova/services/default',
      icon: service.icon,
      features: service.features || [],
      technologies: service.technologies || [],
      price_starting: service.price_starting || '',
    });
    setIsCreating(false);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Delete this service permanently from the MySQL services table?')) {
      storage.deleteService(id);
      onRefresh();
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const slug = formData.slug.trim() || formData.title.toLowerCase().replace(/[^a-z0-9]/g, '-');

    if (editingService) {
      storage.updateService(editingService.id, {
        ...formData,
        slug,
      });
    } else {
      storage.addService({
        ...formData,
        slug,
        is_featured: true,
        order_index: 0,
        deliverables: ['Architecture Design Doc', 'Terraform Templates', 'Runbook SLA'],
      });
    }

    setIsCreating(false);
    setEditingService(null);
    onRefresh();
  };

  const handleAddFeature = () => {
    if (!featureInput.trim()) return;
    setFormData({ ...formData, features: [...formData.features, featureInput.trim()] });
    setFeatureInput('');
  };

  const handleRemoveFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index),
    });
  };

  const handleAddTech = () => {
    if (!techInput.trim()) return;
    setFormData({ ...formData, technologies: [...formData.technologies, techInput.trim()] });
    setTechInput('');
  };

  const handleRemoveTech = (index: number) => {
    setFormData({
      ...formData,
      technologies: formData.technologies.filter((_, i) => i !== index),
    });
  };

  return (
    <div id="services-manager-view" className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono bg-blue-500/20 text-blue-400 px-2.5 py-0.5 rounded-full border border-blue-500/30">
              MySQL Table: services ({services.length} records)
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Manage Enterprise IT Services
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Create, edit, or remove service offerings with dynamic Cloudinary media linking.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-500/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add New Service
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search services by title or category..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <span className="text-xs font-mono text-slate-400 hidden sm:inline">
          Prepared Statements Active
        </span>
      </div>

      {/* Services Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4 font-mono">ID</th>
                <th className="py-3.5 px-4">Service & Media</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price Starting</th>
                <th className="py-3.5 px-4">Stack</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {filtered.map((service) => (
                <tr key={service.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-slate-400 font-bold">#{service.id}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={service.image_url}
                        alt={service.title}
                        className="w-12 h-9 rounded-lg object-cover border border-slate-700 bg-slate-800"
                      />
                      <div>
                        <div className="font-bold text-white">{service.title}</div>
                        <div className="text-[11px] text-slate-400 font-mono">slug: /{service.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md text-[11px] border border-slate-700 font-medium">
                      {service.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-blue-400">
                    {service.price_starting || 'Quote'}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {service.technologies?.slice(0, 2).map((t, i) => (
                        <span key={i} className="bg-slate-950 text-slate-400 text-[10px] px-1.5 py-0.5 rounded border border-slate-800">
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(service)}
                        className="p-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors cursor-pointer"
                        title="Edit Service Record"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(service.id)}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors cursor-pointer"
                        title="Delete Service Record"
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

      {/* Create / Edit Modal Form */}
      {(isCreating || editingService) && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 text-left">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <div>
                <h3 className="text-xl font-bold text-white">
                  {editingService ? `Edit Service (MySQL ID: #${editingService.id})` : 'Create New Service'}
                </h3>
                <p className="text-xs text-slate-400">Stores directly to the MySQL database</p>
              </div>
              <button
                onClick={() => {
                  setIsCreating(false);
                  setEditingService(null);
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
                    Service Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Multi-Cloud Kubernetes Orchestration"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Cloud Architecture">Cloud Architecture</option>
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="AI & Machine Learning">AI & Machine Learning</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                    <option value="Product Design">Product Design</option>
                    <option value="Mobile Engineering">Mobile Engineering</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="e.g. cloud-kubernetes-orchestration"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Starting Fee / Rate
                  </label>
                  <input
                    type="text"
                    value={formData.price_starting}
                    onChange={(e) => setFormData({ ...formData, price_starting: e.target.value })}
                    placeholder="e.g. $4,500 / month"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              {/* Cloudinary Image Picker */}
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
                folder="technova/services"
                label="Service Header Media (Cloudinary Hosted)"
              />

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Short Card Summary (1-2 sentences) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.short_description}
                  onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                  placeholder="Architect scalable cloud clusters with 99.99% uptime SLAs..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Full Detailed Description (Modal view)
                </label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="In-depth architectural breakdown, methodologies, compliance standards..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Dynamic Tech Chips */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Technologies / Toolchain
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    placeholder="Add technology (e.g. Docker)"
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddTech}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs rounded-xl font-bold"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {formData.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="bg-slate-950 border border-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-lg flex items-center gap-1.5"
                    >
                      {t}
                      <button
                        type="button"
                        onClick={() => handleRemoveTech(idx)}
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
                    setEditingService(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/20"
                >
                  {editingService ? 'Update Service in MySQL' : 'Save to MySQL Table'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
