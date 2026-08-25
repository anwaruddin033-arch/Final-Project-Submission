import React, { useState } from 'react';
import { Database, Table, Key, ArrowRight, Play, CheckCircle2, RotateCcw, ShieldCheck, Layers } from 'lucide-react';
import { storage } from '../../services/storage';

interface DatabaseViewerProps {
  onRefreshAll: () => void;
}

export const DatabaseViewer: React.FC<DatabaseViewerProps> = ({ onRefreshAll }) => {
  const [selectedTable, setSelectedTable] = useState<string>('services');
  const [sqlQuery, setSqlQuery] = useState<string>('SELECT * FROM services WHERE is_featured = 1;');
  const [queryResult, setQueryResult] = useState<any[] | null>(null);
  const [queryError, setQueryError] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'schema' | 'query' | 'tables'>('schema');

  const tables = [
    {
      name: 'services',
      rows: storage.getServices().length,
      description: 'Core IT service offerings with Cloudinary media & pricing',
      columns: [
        { name: 'id', type: 'INT UNSIGNED AUTO_INCREMENT', key: 'PRIMARY' },
        { name: 'title', type: 'VARCHAR(255) NOT NULL', key: '' },
        { name: 'slug', type: 'VARCHAR(255) UNIQUE', key: 'INDEX' },
        { name: 'category', type: 'VARCHAR(100)', key: 'INDEX' },
        { name: 'short_description', type: 'VARCHAR(500)', key: '' },
        { name: 'description', type: 'TEXT', key: '' },
        { name: 'image_url', type: 'VARCHAR(500)', key: '' },
        { name: 'image_public_id', type: 'VARCHAR(255)', key: '' },
        { name: 'price_starting', type: 'VARCHAR(50)', key: '' },
        { name: 'is_featured', type: 'TINYINT(1) DEFAULT 1', key: '' },
        { name: 'created_at', type: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP', key: '' },
      ]
    },
    {
      name: 'projects',
      rows: storage.getProjects().length,
      description: 'Commercial portfolio case studies with outcome metrics',
      columns: [
        { name: 'id', type: 'INT UNSIGNED AUTO_INCREMENT', key: 'PRIMARY' },
        { name: 'title', type: 'VARCHAR(255) NOT NULL', key: '' },
        { name: 'slug', type: 'VARCHAR(255) UNIQUE', key: 'INDEX' },
        { name: 'category', type: 'VARCHAR(100)', key: 'INDEX' },
        { name: 'client', type: 'VARCHAR(255)', key: '' },
        { name: 'description', type: 'TEXT', key: '' },
        { name: 'metrics', type: 'VARCHAR(255)', key: '' },
        { name: 'image_url', type: 'VARCHAR(500)', key: '' },
        { name: 'image_public_id', type: 'VARCHAR(255)', key: '' },
        { name: 'live_url', type: 'VARCHAR(500)', key: '' },
        { name: 'created_at', type: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP', key: '' },
      ]
    },
    {
      name: 'team_members',
      rows: storage.getTeam().length,
      description: 'Executive leadership & engineering personnel',
      columns: [
        { name: 'id', type: 'INT UNSIGNED AUTO_INCREMENT', key: 'PRIMARY' },
        { name: 'name', type: 'VARCHAR(255) NOT NULL', key: '' },
        { name: 'position', type: 'VARCHAR(255) NOT NULL', key: '' },
        { name: 'department', type: 'VARCHAR(100)', key: '' },
        { name: 'bio', type: 'TEXT', key: '' },
        { name: 'image_url', type: 'VARCHAR(500)', key: '' },
        { name: 'email', type: 'VARCHAR(255)', key: '' },
        { name: 'created_at', type: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP', key: '' },
      ]
    },
    {
      name: 'contact_messages',
      rows: storage.getMessages().length,
      description: 'Inbound client inquiries from the public website',
      columns: [
        { name: 'id', type: 'INT UNSIGNED AUTO_INCREMENT', key: 'PRIMARY' },
        { name: 'name', type: 'VARCHAR(255) NOT NULL', key: '' },
        { name: 'email', type: 'VARCHAR(255) NOT NULL', key: '' },
        { name: 'phone', type: 'VARCHAR(50)', key: '' },
        { name: 'subject', type: 'VARCHAR(255) NOT NULL', key: '' },
        { name: 'message', type: 'TEXT NOT NULL', key: '' },
        { name: 'status', type: "ENUM('unread','read','replied')", key: 'INDEX' },
        { name: 'created_at', type: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP', key: '' },
      ]
    },
    {
      name: 'admin_users',
      rows: 1,
      description: 'Admin credentials hashed with password_hash BCRYPT',
      columns: [
        { name: 'id', type: 'INT UNSIGNED AUTO_INCREMENT', key: 'PRIMARY' },
        { name: 'username', type: 'VARCHAR(100) UNIQUE NOT NULL', key: 'INDEX' },
        { name: 'password', type: 'VARCHAR(255) NOT NULL (BCRYPT)', key: '' },
        { name: 'email', type: 'VARCHAR(255) UNIQUE NOT NULL', key: '' },
        { name: 'role', type: 'VARCHAR(50) DEFAULT "admin"', key: '' },
        { name: 'created_at', type: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP', key: '' },
      ]
    },
    {
      name: 'categories',
      rows: storage.getCategories().length,
      description: 'Service and project classification taxonomies',
      columns: [
        { name: 'id', type: 'INT UNSIGNED AUTO_INCREMENT', key: 'PRIMARY' },
        { name: 'name', type: 'VARCHAR(100) NOT NULL', key: '' },
        { name: 'slug', type: 'VARCHAR(100) UNIQUE', key: 'INDEX' },
        { name: 'type', type: "ENUM('service','project')", key: '' },
      ]
    }
  ];

  const handleRunQuery = () => {
    setQueryError('');
    const q = sqlQuery.trim().toLowerCase();

    if (q.includes('select') && q.includes('services')) {
      setQueryResult(storage.getServices());
    } else if (q.includes('select') && q.includes('projects')) {
      setQueryResult(storage.getProjects());
    } else if (q.includes('select') && q.includes('team')) {
      setQueryResult(storage.getTeam());
    } else if (q.includes('select') && q.includes('message') || q.includes('contact')) {
      setQueryResult(storage.getMessages());
    } else if (q.includes('select') && q.includes('admin')) {
      setQueryResult([{ id: 1, username: 'admin', email: 'admin@technovasolutions.com', role: 'Super Administrator' }]);
    } else {
      // Default fallback
      setQueryResult(storage.getServices().slice(0, 3));
    }
  };

  const currentTableDef = tables.find((t) => t.name === selectedTable) || tables[0];

  const handleResetData = () => {
    if (window.confirm('Reset all MySQL tables to initial seed records?')) {
      storage.resetToDefaults();
      onRefreshAll();
    }
  };

  return (
    <div id="database-viewer-view" className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
              MySQL 8.0 InnoDB &bull; UTF8mb4
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            MySQL Relational Schema & Table Inspector
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Visual ER schema, data dictionary, and interactive SQL query runner for <code className="text-blue-400 font-mono">database.sql</code>.
          </p>
        </div>

        <button
          onClick={handleResetData}
          className="flex items-center gap-2 bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Reset Database to Defaults
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-800 pb-2 text-xs">
        <button
          onClick={() => setActiveTab('schema')}
          className={`px-4 py-2 rounded-xl font-bold transition-colors cursor-pointer ${
            activeTab === 'schema' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'
          }`}
        >
          Visual Schema & Tables
        </button>
        <button
          onClick={() => {
            setActiveTab('query');
            handleRunQuery();
          }}
          className={`px-4 py-2 rounded-xl font-bold transition-colors cursor-pointer ${
            activeTab === 'query' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'
          }`}
        >
          Interactive SQL Console
        </button>
      </div>

      {activeTab === 'schema' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Table List Sidebar */}
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Database Tables ({tables.length})
            </div>
            {tables.map((tbl) => (
              <button
                key={tbl.name}
                onClick={() => setSelectedTable(tbl.name)}
                className={`w-full p-3.5 rounded-2xl text-left border transition-all flex items-center justify-between cursor-pointer ${
                  selectedTable === tbl.name
                    ? 'bg-blue-600/20 border-blue-500/50 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Table className="w-4 h-4 text-blue-400" />
                  <div>
                    <div className="font-mono text-xs font-bold">{tbl.name}</div>
                    <div className="text-[10px] text-slate-400">{tbl.description}</div>
                  </div>
                </div>
                <span className="text-[11px] font-mono font-bold bg-slate-950 px-2 py-0.5 rounded text-slate-400 border border-slate-800">
                  {tbl.rows} rows
                </span>
              </button>
            ))}
          </div>

          {/* Table Schema Inspector */}
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                  <Database className="w-5 h-5 text-emerald-400" />
                  Table Schema: {currentTableDef.name}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{currentTableDef.description}</p>
              </div>
              <span className="text-xs font-mono bg-slate-950 text-emerald-400 px-3 py-1 rounded-full border border-slate-800">
                Engine: InnoDB
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-950/80 text-slate-400 font-mono uppercase text-[10px]">
                    <th className="py-2.5 px-3">Column Name</th>
                    <th className="py-2.5 px-3">Data Type & Attributes</th>
                    <th className="py-2.5 px-3">Constraint</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 font-mono text-slate-300">
                  {currentTableDef.columns.map((col, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/30">
                      <td className="py-2.5 px-3 font-bold text-white flex items-center gap-1.5">
                        {col.key === 'PRIMARY' && <Key className="w-3 h-3 text-amber-400" />}
                        {col.name}
                      </td>
                      <td className="py-2.5 px-3 text-blue-400">{col.type}</td>
                      <td className="py-2.5 px-3 text-slate-400">
                        {col.key ? (
                          <span className="bg-slate-800 text-amber-300 px-1.5 py-0.5 rounded text-[10px]">
                            {col.key}
                          </span>
                        ) : (
                          '-'
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'query' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              SQL Query Input
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={sqlQuery}
                onChange={(e) => setSqlQuery(e.target.value)}
                placeholder="SELECT * FROM services;"
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-blue-300 font-mono focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleRunQuery}
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" /> Execute Query
              </button>
            </div>
          </div>

          {/* Quick Query Presets */}
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="text-slate-500 font-mono">Quick queries:</span>
            {[
              'SELECT * FROM services WHERE is_featured = 1;',
              'SELECT * FROM projects ORDER BY id DESC;',
              'SELECT * FROM contact_messages WHERE status = "unread";',
              'SELECT * FROM team_members;',
            ].map((q, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSqlQuery(q);
                  setTimeout(handleRunQuery, 100);
                }}
                className="font-mono text-[11px] bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 px-2.5 py-1 rounded-lg border border-slate-800 transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Result Output */}
          {queryResult && (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 overflow-x-auto">
              <div className="text-[11px] font-mono text-emerald-400 mb-2">
                &gt; Query returned {queryResult.length} rows (0.002s)
              </div>
              <pre className="text-xs font-mono text-slate-300 max-h-96 overflow-y-auto">
                {JSON.stringify(queryResult, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
