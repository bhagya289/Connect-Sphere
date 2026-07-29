import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { Search, Globe, Sun, Moon, Bell, MessageSquare, Plus, User, Settings, LogOut, Check } from 'lucide-react';

export const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const {
    activeTab,
    setActiveTab,
    notifications,
    conversations,
    searchQuery,
    setSearchQuery,
    currentUser,
    setIsCreatePostOpen,
    users
  } = useApp();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.isRead).length;
  const unreadMessages = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  const filteredUsers = searchQuery.length >= 2
    ? users.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.username.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <nav className="glass-nav fixed top-0 left-0 right-0 z-40 h-16 px-4 md:px-8 flex items-center justify-between">
      {/* Brand Logo */}
      <div
        onClick={() => setActiveTab('feed')}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center text-white shadow-glow-blue group-hover:scale-105 transition-transform duration-200">
          <Globe className="w-5 h-5 animate-pulse-slow" />
        </div>
        <span className="font-heading font-extrabold text-xl tracking-tight gradient-text hidden sm:inline-block">
          ConnectSphere
        </span>
      </div>

      {/* Search Input with Live Dropdown */}
      <div className="relative max-w-md w-full mx-4 hidden md:block">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 absolute left-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsSearchOpen(true);
            }}
            onFocus={() => setIsSearchOpen(true)}
            placeholder="Search creators, posts, #hashtags..."
            className="w-full pl-11 pr-4 py-2 text-sm rounded-full glass-input"
          />
        </div>

        {/* Live Search Results Dropdown */}
        {isSearchOpen && searchQuery.length >= 2 && (
          <div className="absolute top-full left-0 right-0 mt-2 glass-card p-3 shadow-2xl z-50 max-h-80 overflow-y-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
              Search Results ({filteredUsers.length})
            </div>
            {filteredUsers.length > 0 ? (
              filteredUsers.map(u => (
                <div
                  key={u.id}
                  onClick={() => {
                    setActiveTab('profile');
                    setIsSearchOpen(false);
                  }}
                  className="flex items-center gap-3 p-2.5 hover:bg-slate-100/60 dark:hover:bg-slate-800/60 rounded-xl cursor-pointer transition-colors"
                >
                  <img src={u.avatar} className="w-9 h-9 rounded-full object-cover" alt="" />
                  <div>
                    <div className="font-semibold text-sm flex items-center gap-1">
                      {u.name}
                      {u.verified && <Check className="w-3.5 h-3.5 text-brand-blue" />}
                    </div>
                    <div className="text-xs text-slate-400">@{u.username}</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-3 text-center text-sm text-slate-400">
                No matching results found for "{searchQuery}"
              </div>
            )}
          </div>
        )}
      </div>

      {/* Action Icons & User Dropdown */}
      <div className="flex items-center gap-3">
        {/* Create Post Quick Button */}
        <button
          onClick={() => setIsCreatePostOpen(true)}
          className="btn-gradient hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Post</span>
        </button>

        {/* Dark / Light Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300 transition-colors"
          title="Toggle Theme"
        >
          {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
        </button>

        {/* Notifications Icon */}
        <button
          onClick={() => setActiveTab('notifications')}
          className="relative p-2.5 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300 transition-colors"
        >
          <Bell className="w-5 h-5" />
          {unreadNotifs > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-brand-pink text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
              {unreadNotifs}
            </span>
          )}
        </button>

        {/* Messages Icon */}
        <button
          onClick={() => setActiveTab('messages')}
          className="relative p-2.5 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300 transition-colors hidden sm:block"
        >
          <MessageSquare className="w-5 h-5" />
          {unreadMessages > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-brand-blue text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unreadMessages}
            </span>
          )}
        </button>

        {/* User Profile Avatar & Menu */}
        <div className="relative">
          <img
            src={currentUser.avatar}
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="w-10 h-10 rounded-full object-cover cursor-pointer ring-2 ring-brand-blue/60 hover:scale-105 transition-transform"
            alt=""
          />

          {isProfileMenuOpen && (
            <div className="absolute right-0 mt-3 w-56 glass-card p-2 shadow-2xl z-50">
              <div className="px-3 py-2 border-b border-slate-200/40 dark:border-slate-800/40 mb-1">
                <div className="font-bold text-sm">{currentUser.name}</div>
                <div className="text-xs text-slate-400">@{currentUser.username}</div>
              </div>
              <button
                onClick={() => { setActiveTab('profile'); setIsProfileMenuOpen(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl hover:bg-slate-100/60 dark:hover:bg-slate-800/60 transition-colors"
              >
                <User className="w-4 h-4 text-brand-blue" />
                <span>My Profile</span>
              </button>
              <button
                onClick={() => { setActiveTab('settings'); setIsProfileMenuOpen(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl hover:bg-slate-100/60 dark:hover:bg-slate-800/60 transition-colors"
              >
                <Settings className="w-4 h-4 text-brand-purple" />
                <span>Settings</span>
              </button>
              <div className="border-t border-slate-200/40 dark:border-slate-800/40 my-1" />
              <button
                onClick={() => setIsProfileMenuOpen(false)}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl text-rose-500 hover:bg-rose-500/10 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
