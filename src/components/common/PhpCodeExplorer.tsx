import React, { useState } from 'react';
import { PHP_CODEBASE_FILES } from '../../data/phpCodebase';
import { PhpFileItem } from '../../types';
import { 
  FileCode, 
  Download, 
  Copy, 
  Check, 
  FolderTree, 
  Database, 
  ShieldCheck, 
  Cloud, 
  Award,
  ExternalLink,
  Search
} from 'lucide-react';
import JSZip from 'jszip';
import confetti from 'canvas-confetti';

export const PhpCodeExplorer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<PhpFileItem>(PHP_CODEBASE_FILES[0]);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Files' },
    { id: 'database', label: 'MySQL Schema (.sql)' },
    { id: 'config', label: 'Config & Cloudinary' },
    { id: 'includes', label: 'Includes & Security' },
    { id: 'pages', label: 'Public PHP Pages' },
    { id: 'admin', label: 'Admin Portal' },
    { id: 'assets', label: 'CSS & JavaScript' },
    { id: 'docs', label: 'README & Git' },
  ];

  const filteredFiles = PHP_CODEBASE_FILES.filter(file => {
    const matchesCat = activeCategory === 'all' || file.category === activeCategory;
    const matchesQuery = !searchQuery || 
      file.path.toLowerCase().includes(searchQuery.toLowerCase()) || 
      file.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFullZip = async () => {
    setDownloading(true);
    try {
      const zip = new JSZip();
      
      // Root folder inside zip
      const root = zip.folder('technova_solutions_php_project');
      if (root) {
        PHP_CODEBASE_FILES.forEach(file => {
          root.file(file.path, file.content);
        });

        const content = await zip.generateAsync({ type: 'blob' });
        const url = window.URL.createObjectURL(content);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'TechNova_Solutions_PHP_MySQL_Project.zip';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);

        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } catch (err) {
      console.error('Failed to generate zip:', err);
      alert('Error generating project archive. Please copy code files manually.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div id="php-code-explorer-root" className="min-h-screen bg-slate-900 text-slate-100 p-4 lg:p-8">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-800/80 backdrop-blur border border-slate-700 p-6 rounded-2xl shadow-xl">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs px-2.5 py-1 rounded-full font-semibold flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Assessment Plan A - Verified Architecture
              </span>
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs px-2.5 py-1 rounded-full font-semibold flex items-center gap-1">
                <Database className="w-3.5 h-3.5" /> PDO MySQL + Cloudinary CDN
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-white">
              TechNova Solutions - PHP & MySQL Source Codebase
            </h1>
            <p className="text-slate-400 text-sm mt-1 max-w-3xl">
              Inspect all complete PHP scripts, relational MySQL DDL schema (<code className="text-blue-400 font-mono">database.sql</code>), Cloudinary image API handlers, and password hashing security middleware.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="download-full-project-btn"
              onClick={handleDownloadFullZip}
              disabled={downloading}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-5 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              {downloading ? 'Packing Archive...' : 'Download Full PHP Project (.ZIP)'}
            </button>
          </div>
        </div>

        {/* Assessment Plan A Compliance Matrix */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          <div className="bg-slate-800/50 border border-slate-700/60 p-3 rounded-xl flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              PHP
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Core PHP 8.3 & PDO</div>
              <div className="text-[11px] text-slate-400">Prepared Statements only</div>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700/60 p-3 rounded-xl flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              SQL
            </div>
            <div>
              <div className="text-xs font-semibold text-white">7 Relational Tables</div>
              <div className="text-[11px] text-slate-400">Foreign Keys & Cascades</div>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700/60 p-3 rounded-xl flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
              <Cloud className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Cloudinary Image API</div>
              <div className="text-[11px] text-slate-400">REST cURL uploads & delete</div>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700/60 p-3 rounded-xl flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">BCRYPT & Sessions</div>
              <div className="text-[11px] text-slate-400">password_hash & CSRF</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main File Explorer Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar: File Tree */}
        <div className="lg:col-span-4 bg-slate-800/90 border border-slate-700 rounded-2xl p-4 flex flex-column h-[780px] shadow-lg">
          <div className="flex items-center justify-between pb-3 border-b border-slate-700 mb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <FolderTree className="w-4 h-4 text-blue-400" />
              Project File Explorer
            </div>
            <span className="text-xs font-mono text-slate-400">{PHP_CODEBASE_FILES.length} files</span>
          </div>

          {/* Search */}
          <div className="relative mb-3">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search file path or description..."
              className="w-full bg-slate-900/80 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-1 mb-3">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-[11px] px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'bg-slate-900/60 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* File List */}
          <div className="flex-1 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
            {filteredFiles.map((file) => {
              const isSelected = selectedFile.path === file.path;
              return (
                <button
                  key={file.path}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full text-left p-2.5 rounded-xl text-xs transition-all flex items-start gap-2.5 cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600/20 border border-blue-500/50 text-blue-300 shadow-sm'
                      : 'hover:bg-slate-700/50 text-slate-300 border border-transparent'
                  }`}
                >
                  <FileCode className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                    file.category === 'database' ? 'text-emerald-400' :
                    file.category === 'config' ? 'text-amber-400' :
                    file.category === 'admin' ? 'text-red-400' : 'text-blue-400'
                  }`} />
                  <div className="min-w-0 flex-1">
                    <div className="font-mono font-medium truncate">{file.path}</div>
                    <div className="text-[11px] text-slate-400 truncate mt-0.5">{file.description}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Area: Code View */}
        <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl flex flex-column h-[780px] overflow-hidden shadow-2xl">
          {/* Top Bar of Editor */}
          <div className="bg-slate-900 border-b border-slate-800 px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="font-mono text-sm font-semibold text-blue-400 truncate">
                {selectedFile.path}
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                {selectedFile.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-3 py-1.5 rounded-lg border border-slate-700 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied to Clipboard!' : 'Copy Code'}
              </button>
            </div>
          </div>

          {/* Description bar */}
          <div className="bg-slate-900/60 px-5 py-2 text-xs text-slate-400 border-b border-slate-800/80 flex items-center justify-between">
            <span>{selectedFile.description}</span>
            <span className="font-mono text-[11px] text-slate-500">
              {selectedFile.content.split('\n').length} lines
            </span>
          </div>

          {/* Code Viewer */}
          <div className="flex-1 overflow-auto p-4 font-mono text-xs text-slate-300 leading-relaxed bg-slate-950 selection:bg-blue-600 selection:text-white">
            <pre className="whitespace-pre">
              <code>{selectedFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
