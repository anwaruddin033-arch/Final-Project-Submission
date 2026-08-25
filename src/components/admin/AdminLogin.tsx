import React, { useState } from 'react';
import { Shield, Key, User, ArrowLeft, CheckCircle2, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { AdminUser } from '../../types';

interface AdminLoginProps {
  onLoginSuccess: (user: AdminUser) => void;
  onBackToWebsite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onBackToWebsite }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('Admin@12345');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      // Validates username & password (supports default assessment credentials)
      if (
        (username.trim() === 'admin' || username.trim() === 'admin@technovasolutions.com') &&
        (password === 'Admin@12345' || password === 'admin')
      ) {
        const adminUser: AdminUser = {
          id: 1,
          username: 'admin',
          email: 'admin@technovasolutions.com',
          role: 'Super Administrator',
          created_at: '2024-01-01 00:00:00',
        };
        onLoginSuccess(adminUser);
      } else {
        setError('Invalid username or password. Use demo credentials below.');
      }
      setLoading(false);
    }, 400);
  };

  const handleFillDemo = () => {
    setUsername('admin');
    setPassword('Admin@12345');
    setError('');
  };

  return (
    <div id="admin-login-root" className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative">
      {/* Background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-900 to-slate-950 pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white mx-auto shadow-xl shadow-blue-500/25 mb-4">
          <Shield className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">
          TechNova Solutions
        </h2>
        <p className="text-xs text-slate-400 mt-1 font-mono">
          Executive Control & Database Admin Portal
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <div className="bg-slate-800/90 backdrop-blur border border-slate-700 py-8 px-6 shadow-2xl rounded-3xl sm:px-10 text-left">
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                Admin Username / Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                Secret Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-10 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-50"
            >
              <Key className="w-4 h-4" /> {loading ? 'Verifying Session...' : 'Authenticate & Enter Portal'}
            </button>
          </form>

          {/* Assessment Demo Credentials Box */}
          <div className="mt-6 pt-5 border-t border-slate-700/80 bg-slate-900/50 p-3.5 rounded-2xl border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Assessment Credentials:
              </span>
              <button
                type="button"
                onClick={handleFillDemo}
                className="text-[10px] font-bold text-blue-400 hover:text-blue-300 underline cursor-pointer"
              >
                Auto-fill
              </button>
            </div>
            <div className="text-[11px] text-slate-400 font-mono space-y-0.5">
              <div>Username: <span className="text-blue-400">admin</span></div>
              <div>Password: <span className="text-blue-400">Admin@12345</span></div>
            </div>
          </div>
        </div>

        <div className="text-center mt-6">
          <button
            onClick={onBackToWebsite}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return to Public Website
          </button>
        </div>
      </div>
    </div>
  );
};
