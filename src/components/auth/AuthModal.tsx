import React, { useState } from 'react';
import { KeyRound, LogOut, Shield, UserPlus, X } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import type { ApiUser } from '../../utils/apiClient';

export const AuthModal: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('alex@morphai.dev');
  const [password, setPassword] = useState('morphai123');
  const [role, setRole] = useState<ApiUser['role']>('Analyst');

  const {
    user,
    apiStatus,
    authError,
    showAuthModal,
    isLoading,
    setShowAuthModal,
    login,
    register,
    logout,
  } = useAuthStore();

  if (!showAuthModal) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      await login(email, password);
    } else {
      await register(name, email, password, role);
    }
  };

  const quickLogin = async (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('morphai123');
    await login(demoEmail, 'morphai123');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Account Authentication and Role Access"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-xs text-slate-700 shadow-2xl dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200">
        <div className="flex items-start justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-500" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                MorphAI Account & RBAC
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                API Status:{' '}
                <strong
                  className={
                    apiStatus === 'connected' ? 'text-emerald-500' : 'text-amber-500'
                  }
                >
                  {apiStatus === 'connected'
                    ? 'Express Server Connected'
                    : 'Offline (Start backend with npm run dev:full)'}
                </strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowAuthModal(false)}
            aria-label="Close account modal"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {user ? (
          <div className="mt-4 space-y-4">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{user.name}</p>
              <p className="text-slate-500 dark:text-slate-300">{user.email}</p>
              <span className="mt-2 inline-block rounded-full bg-blue-600 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                Role: {user.role}
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-navy-850">
              <p className="font-semibold text-slate-900 dark:text-white">Role Permissions</p>
              <ul className="mt-1.5 space-y-1 text-slate-500 dark:text-slate-400">
                <li>• <strong>Admin:</strong> Full access, save layouts, execute operations & audit log.</li>
                <li>• <strong>Analyst:</strong> Save layouts, export reports, sync preferences.</li>
                <li>• <strong>Viewer:</strong> Explore workspaces (read-only server writes).</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={logout}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 font-semibold text-white hover:bg-red-500"
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {/* Mode Switch */}
            <div className="grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-navy-950">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 font-semibold ${
                  mode === 'login'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <KeyRound className="h-3.5 w-3.5" /> Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 font-semibold ${
                  mode === 'register'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <UserPlus className="h-3.5 w-3.5" /> Create Account
              </button>
            </div>

            {authError && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-red-600 dark:text-red-300">
                {authError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              {mode === 'register' && (
                <>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 dark:border-slate-700 dark:bg-navy-850 dark:text-white"
                  />
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as ApiUser['role'])}
                    aria-label="Account role"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 dark:border-slate-700 dark:bg-navy-850 dark:text-white"
                  >
                    <option value="Admin">Admin (Full Operations & Audit)</option>
                    <option value="Analyst">Analyst (Save Layouts & Reports)</option>
                    <option value="Viewer">Viewer (Read-Only)</option>
                  </select>
                </>
              )}

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 dark:border-slate-700 dark:bg-navy-850 dark:text-white"
              />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (min 6 chars)"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 dark:border-slate-700 dark:bg-navy-850 dark:text-white"
              />

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-xl bg-blue-600 py-2.5 font-semibold text-white hover:bg-blue-500 disabled:opacity-60"
              >
                {isLoading
                  ? 'Authenticating...'
                  : mode === 'login'
                  ? 'Sign In'
                  : 'Register & Sign In'}
              </button>
            </form>

            {/* Quick Demo Account Buttons */}
            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <p className="mb-2 text-[11px] font-semibold text-slate-400">
                1-Click Demo Accounts (password: morphai123):
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => quickLogin('alex@morphai.dev')}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 hover:border-blue-500 dark:border-slate-700"
                >
                  Alex (Admin)
                </button>
                <button
                  type="button"
                  onClick={() => quickLogin('priya@morphai.dev')}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 hover:border-blue-500 dark:border-slate-700"
                >
                  Priya (Analyst)
                </button>
                <button
                  type="button"
                  onClick={() => quickLogin('viewer@morphai.dev')}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 hover:border-blue-500 dark:border-slate-700"
                >
                  Viewer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
