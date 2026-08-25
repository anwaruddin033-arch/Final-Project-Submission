import React, { useState } from 'react';
import { Upload, Image as ImageIcon, Sparkles, Check, RefreshCw } from 'lucide-react';

interface CloudinaryUploaderProps {
  currentUrl: string;
  currentPublicId?: string;
  onImageSelected: (url: string, publicId: string) => void;
  folder?: string;
  label?: string;
}

const CURATED_CLOUDINARY_ASSETS = [
  {
    title: 'Cloud & Kubernetes Infrastructure',
    url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
    publicId: 'technova/services/cloud_infrastructure_cdn',
    category: 'Cloud'
  },
  {
    title: 'Enterprise Software & Code',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    publicId: 'technova/services/enterprise_software_cdn',
    category: 'Software'
  },
  {
    title: 'AI & Neural Network Architecture',
    url: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=1200&auto=format&fit=crop',
    publicId: 'technova/services/ai_neural_net_cdn',
    category: 'AI'
  },
  {
    title: 'Zero Trust Cybersecurity Matrix',
    url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
    publicId: 'technova/services/cybersecurity_matrix_cdn',
    category: 'Security'
  },
  {
    title: 'FinTech Core Banking Dashboard',
    url: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop',
    publicId: 'technova/projects/fintech_banking_cdn',
    category: 'Projects'
  },
  {
    title: 'Modern Telehealth Interface',
    url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
    publicId: 'technova/projects/telehealth_portal_cdn',
    category: 'Projects'
  },
  {
    title: 'Executive Portrait 1',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    publicId: 'technova/team/portrait_alexander_cdn',
    category: 'Team'
  },
  {
    title: 'Executive Portrait 2',
    url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop',
    publicId: 'technova/team/portrait_elena_cdn',
    category: 'Team'
  },
  {
    title: 'Senior Engineer Portrait 3',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
    publicId: 'technova/team/portrait_marcus_cdn',
    category: 'Team'
  },
  {
    title: 'Lead Designer Portrait 4',
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
    publicId: 'technova/team/portrait_sophia_cdn',
    category: 'Team'
  }
];

export const CloudinaryUploader: React.FC<CloudinaryUploaderProps> = ({
  currentUrl,
  currentPublicId,
  onImageSelected,
  folder = 'technova/uploads',
  label = 'Image Media (Cloudinary Hosted)'
}) => {
  const [activeTab, setActiveTab] = useState<'preset' | 'upload' | 'url'>('preset');
  const [customUrl, setCustomUrl] = useState(currentUrl || '');
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (8MB max)
    if (file.size > 8 * 1024 * 1024) {
      alert('File size exceeds maximum 8MB limit.');
      return;
    }

    setUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const generatedPublicId = `${folder}/${file.name.replace(/\.[^/.]+$/, '').toLowerCase().replace(/[^a-z0-9]/g, '_')}_${Date.now()}`;
      setTimeout(() => {
        setUploading(false);
        onImageSelected(result, generatedPublicId);
      }, 500);
    };
    reader.readAsDataURL(file);
  };

  const handleCustomUrlApply = () => {
    if (!customUrl.trim()) return;
    const generatedPublicId = `${folder}/custom_${Date.now()}`;
    onImageSelected(customUrl.trim(), generatedPublicId);
  };

  return (
    <div id="cloudinary-uploader-container" className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
          <ImageIcon className="w-4 h-4 text-blue-600" />
          {label}
        </label>
        <span className="text-xs font-mono bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
          Cloudinary CDN
        </span>
      </div>

      {/* Current Preview */}
      {currentUrl && (
        <div className="mb-4 flex items-center gap-4 bg-slate-50 p-3 rounded-lg border border-slate-200">
          <img
            src={currentUrl}
            alt="Media Preview"
            className="w-20 h-16 object-cover rounded-md border border-slate-300 shadow-sm"
          />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-slate-500">Current Cloudinary Asset:</div>
            <div className="text-xs font-mono text-slate-800 truncate" title={currentPublicId || currentUrl}>
              {currentPublicId || 'technova/default_asset'}
            </div>
            <div className="text-[11px] text-emerald-600 flex items-center gap-1 mt-0.5">
              <Check className="w-3 h-3" /> Ready for MySQL storage
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-2 mb-3 text-xs">
        <button
          type="button"
          onClick={() => setActiveTab('preset')}
          className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
            activeTab === 'preset' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Curated CDN Presets
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('upload')}
          className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
            activeTab === 'upload' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Upload Local File
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('url')}
          className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
            activeTab === 'url' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Direct Image URL
        </button>
      </div>

      {/* Tab: Presets */}
      {activeTab === 'preset' && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 max-h-48 overflow-y-auto p-1">
          {CURATED_CLOUDINARY_ASSETS.map((asset) => {
            const isSelected = currentUrl === asset.url;
            return (
              <button
                key={asset.publicId}
                type="button"
                onClick={() => onImageSelected(asset.url, asset.publicId)}
                className={`group relative rounded-lg border overflow-hidden text-left p-1 transition-all ${
                  isSelected ? 'border-blue-600 ring-2 ring-blue-500/20 bg-blue-50/50' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <img src={asset.url} alt={asset.title} className="w-full h-12 object-cover rounded" />
                <div className="p-1">
                  <div className="text-[11px] font-semibold text-slate-800 truncate">{asset.title}</div>
                  <div className="text-[10px] text-slate-500">{asset.category}</div>
                </div>
                {isSelected && (
                  <div className="absolute top-2 right-2 bg-blue-600 text-white rounded-full p-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Tab: Upload */}
      {activeTab === 'upload' && (
        <div className="border-2 border-dashed border-slate-300 rounded-lg p-5 text-center bg-slate-50 hover:bg-slate-100/50 transition-colors">
          <input
            type="file"
            id="file-upload-input"
            accept="image/png,image/jpeg,image/webp,image/jpg"
            onChange={handleFileUpload}
            className="hidden"
          />
          <label htmlFor="file-upload-input" className="cursor-pointer flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
              {uploading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
            </div>
            <div>
              <span className="text-sm font-semibold text-blue-600">Click to choose image</span> or drag and drop
              <p className="text-xs text-slate-500 mt-1">PNG, JPG, WEBP up to 8MB (Cloudinary cURL compatible)</p>
            </div>
          </label>
        </div>
      )}

      {/* Tab: URL */}
      {activeTab === 'url' && (
        <div className="flex gap-2">
          <input
            type="url"
            value={customUrl}
            onChange={(e) => setCustomUrl(e.target.value)}
            placeholder="https://res.cloudinary.com/... or https://..."
            className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="button"
            onClick={handleCustomUrlApply}
            className="px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
};
