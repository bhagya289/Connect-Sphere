import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';
import { User, Shield, Lock, Bell, Sun, Moon, Eye, Globe } from 'lucide-react';

export const SettingsPage = () => {
  const { isDark, toggleTheme } = useTheme();
  const { showToast, currentUser } = useApp();
  const [activeTab, setActiveTab] = useState('account');

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'appearance', label: 'Appearance', icon: Sun },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto glass-card p-6 space-y-6">
      <h3 className="font-heading font-extrabold text-xl text-slate-800 dark:text-slate-100">
        Settings & Preferences
      </h3>

      {/* Tabs Bar */}
      <div className="flex gap-2 border-b border-slate-200/40 dark:border-slate-800/40 pb-3 overflow-x-auto no-scrollbar">
        {tabs.map(t => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all flex-shrink-0 ${
                isActive
                  ? 'bg-brand-blue text-white shadow-glow-blue'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      {activeTab === 'account' && (
        <div className="space-y-4 text-xs">
          <div>
            <label className="font-bold block mb-1 text-slate-700 dark:text-slate-200">Username</label>
            <input type="text" defaultValue={currentUser.username} className="w-full px-4 py-2.5 rounded-2xl glass-input" />
          </div>
          <div>
            <label className="font-bold block mb-1 text-slate-700 dark:text-slate-200">Email Address</label>
            <input type="email" defaultValue="john.doe@connectsphere.dev" className="w-full px-4 py-2.5 rounded-2xl glass-input" />
          </div>
          <div>
            <label className="font-bold block mb-1 text-slate-700 dark:text-slate-200">Bio</label>
            <textarea defaultValue={currentUser.bio} className="w-full h-24 px-4 py-2.5 rounded-2xl glass-input resize-none" />
          </div>
          <button
            onClick={() => showToast('Account settings updated!', 'success')}
            className="btn-gradient px-6 py-2.5 rounded-full font-bold"
          >
            Save Changes
          </button>
        </div>
      )}

      {activeTab === 'appearance' && (
        <div className="space-y-4 text-xs">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-100/60 dark:bg-slate-800/60">
            <div>
              <div className="font-bold text-sm text-slate-800 dark:text-slate-100">Theme Mode</div>
              <div className="text-slate-400">Switch between Light & Glassmorphism Dark mode</div>
            </div>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded-full bg-brand-blue text-white font-bold flex items-center gap-2"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{isDark ? 'Dark Mode' : 'Light Mode'}</span>
            </button>
          </div>
        </div>
      )}

      {activeTab !== 'account' && activeTab !== 'appearance' && (
        <div className="p-8 text-center text-slate-400 text-xs">
          <Shield className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>{activeTab.toUpperCase()} settings are optimized for high security and privacy.</p>
        </div>
      )}
    </div>
  );
};
