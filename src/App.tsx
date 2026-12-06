import React, { useEffect, useState } from 'react';
import {
  Bell,
  Bookmark,
  Clock,
  Command,
  Database,
  LayoutDashboard,
  Moon,
  Settings as SettingsIcon,
  Shield,
  Sparkles,
  Sun,
  User,
} from 'lucide-react';
import { AuthModal } from './components/auth/AuthModal';
import { HistoryView, SavedLayoutsView } from './components/dashboard/HistoryAndSavedView';
import { Dashboard } from './pages/Dashboard';
import { Settings } from './pages/Settings';
import { useAuthStore } from './store/authStore';
import { usePreferenceStore } from './store/preferenceStore';
import { useWorkspaceStore } from './store/workspaceStore';

export const App: React.FC = () => {
  const [commandFocusSignal, setCommandFocusSignal] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  const theme = usePreferenceStore((s) => s.theme);
  const toggleTheme = usePreferenceStore((s) => s.toggleTheme);
  const accessibility = usePreferenceStore((s) => s.accessibility);

  const activeSidebarSection = useWorkspaceStore((s) => s.activeSidebarSection);
  const setActiveSidebarSection = useWorkspaceStore((s) => s.setActiveSidebarSection);
  const currentWorkspace = useWorkspaceStore((s) => s.currentWorkspace);
  const alerts = useWorkspaceStore((s) => s.alerts);

  const user = useAuthStore((s) => s.user);
  const apiStatus = useAuthStore((s) => s.apiStatus);
  const initializeSession = useAuthStore((s) => s.initializeSession);
  const setShowAuthModal = useAuthStore((s) => s.setShowAuthModal);

  const unacknowledgedCount = alerts.filter((a) => !a.acknowledged).length;

  useEffect(() => {
    void initializeSession();
  }, [initializeSession]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.classList.toggle('a11y-large-text', accessibility.largeText);
    root.classList.toggle('a11y-high-contrast', accessibility.highContrast);
  }, [theme, accessibility.largeText, accessibility.highContrast]);

  const sidebarItems = [
    { id: 'workspace' as const, label: 'Workspace', icon: LayoutDashboard },
    { id: 'history' as const, label: 'Recent Activity', icon: Clock },
    { id: 'saved' as const, label: 'Saved Layouts', icon: Bookmark },
    { id: 'settings' as const, label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-navy-950 dark:text-slate-100">
      <div className="flex min-h-screen flex-col lg:flex-row">
        {/* Left Sidebar */}
        <aside className="w-full shrink-0 border-b border-slate-200 bg-white px-4 py-4 dark:border-slate-800/90 dark:bg-navy-900 lg:w-64 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between lg:block">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/20">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
                  MorphAI
                </div>
                <div className="font-mono text-[10px] font-medium text-blue-500">
                  WEBMORPH • SNH-WD-02
                </div>
              </div>
            </div>
          </div>

          <nav aria-label="Primary Sidebar" className="mt-4 flex gap-1 overflow-x-auto lg:mt-6 lg:flex-col">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = activeSidebarSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSidebarSection(item.id)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-6 hidden rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-navy-850/70 dark:text-slate-400 lg:block">
            <p className="font-semibold text-slate-700 dark:text-slate-200">
              Active Intent Mode
            </p>
            <p className="mt-1 font-mono text-blue-400">
              {currentWorkspace.intentCategory}
            </p>
            <p className="mt-1">
              {currentWorkspace.widgets.length} active widgets •{' '}
              {currentWorkspace.navigation.length} nav links
            </p>
            <div className="mt-2.5 flex items-center gap-1.5 border-t border-slate-200 pt-2 dark:border-slate-800">
              <Database className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span
                className={
                  apiStatus === 'connected'
                    ? 'font-medium text-emerald-500'
                    : 'font-medium text-amber-500'
                }
              >
                {apiStatus === 'connected'
                  ? 'Express API + DB Connected'
                  : 'Local Storage Mode'}
              </span>
            </div>
          </div>
        </aside>

        {/* Main Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Header */}
          <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white/85 px-5 py-3 backdrop-blur dark:border-slate-800/90 dark:bg-navy-900/85">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Current Workspace
              </p>
              <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                {currentWorkspace.title}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveSidebarSection('workspace');
                  setCommandFocusSignal((n) => n + 1);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-blue-500/50 dark:border-slate-700 dark:bg-navy-850 dark:text-slate-300"
              >
                <Command className="h-3.5 w-3.5 text-blue-400" />
                <span className="hidden sm:inline">Command Input</span>
                <span className="font-mono text-[10px] text-slate-400">Ctrl+K</span>
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowNotifications((v) => !v)}
                  aria-label="Notifications"
                  className="relative rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Bell className="h-4 w-4" />
                  {unacknowledgedCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 font-mono text-[10px] font-bold text-white">
                      {unacknowledgedCount}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 text-xs shadow-xl dark:border-slate-700 dark:bg-navy-900">
                    <p className="mb-2 font-semibold text-slate-900 dark:text-white">
                      Active System Signals ({unacknowledgedCount})
                    </p>
                    <div className="space-y-1.5">
                      {alerts.map((a) => (
                        <div
                          key={a.id}
                          className="rounded-lg bg-slate-50 p-2 dark:bg-navy-850"
                        >
                          <p className="font-medium text-slate-800 dark:text-slate-200">{a.title}</p>
                          <p className="text-[11px] text-slate-400">{a.impactedRevenue}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle dark or light theme"
                className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={() => setShowAuthModal(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs hover:border-blue-500/50 dark:border-slate-700"
              >
                {user ? <Shield className="h-3.5 w-3.5 text-emerald-400" /> : <User className="h-3.5 w-3.5 text-blue-400" />}
                <span className="hidden font-medium sm:inline">
                  {user ? `${user.name} (${user.role})` : 'Sign In / RBAC'}
                </span>
              </button>
            </div>
          </header>

          <AuthModal />

          {/* Main Content Area */}
          <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6">
            {activeSidebarSection === 'workspace' && (
              <Dashboard commandFocusSignal={commandFocusSignal} />
            )}
            {activeSidebarSection === 'history' && <HistoryView />}
            {activeSidebarSection === 'saved' && <SavedLayoutsView />}
            {activeSidebarSection === 'settings' && <Settings />}
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
