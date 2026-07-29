import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, Compass, MessageSquare, Bell, Bookmark, User, Settings, Plus, Sparkles } from 'lucide-react';

export const LeftSidebar = () => {
  const { activeTab, setActiveTab, notifications, conversations, setIsCreatePostOpen, currentUser } = useApp();

  const unreadNotifs = notifications.filter(n => !n.isRead).length;
  const unreadMessages = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  const navItems = [
    { id: 'feed', label: 'Home Feed', icon: Home },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadMessages },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifs },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="sticky top-20 glass-card p-4 hidden lg:flex flex-col gap-6 w-64 shadow-glass dark:shadow-glass-dark">
      {/* User Quick Profile Summary */}
      <div
        onClick={() => setActiveTab('profile')}
        className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-100/60 dark:hover:bg-slate-800/60 cursor-pointer transition-all duration-200 group"
      >
        <div className="relative">
          <img src={currentUser.avatar} className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-blue/50" alt="" />
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
        </div>
        <div className="overflow-hidden">
          <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100 group-hover:text-brand-blue transition-colors truncate">
            {currentUser.name}
          </h4>
          <p className="text-xs text-slate-400 truncate">@{currentUser.username}</p>
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex flex-col gap-1.5">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-brand-blue to-brand-indigo text-white shadow-glow-blue scale-[1.02]'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/60 dark:hover:bg-slate-800/60 hover:text-brand-blue'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge > 0 && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-brand-blue text-white'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Create Post Action Button */}
      <button
        onClick={() => setIsCreatePostOpen(true)}
        className="btn-gradient w-full py-3.5 rounded-2xl flex items-center justify-center gap-2 text-sm font-bold shadow-lg"
      >
        <Plus className="w-5 h-5" />
        <span>Create Post</span>
      </button>

      {/* Premium Upgrade Badge */}
      <div className="p-3.5 bg-gradient-to-tr from-brand-blue/10 via-brand-purple/10 to-brand-pink/10 rounded-2xl border border-brand-purple/20 text-center">
        <Sparkles className="w-5 h-5 text-brand-purple mx-auto mb-1 animate-bounce" />
        <div className="font-bold text-xs text-slate-800 dark:text-slate-100">ConnectSphere Ultra</div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Glassmorphism Pro UI Enabled</p>
      </div>
    </aside>
  );
};
