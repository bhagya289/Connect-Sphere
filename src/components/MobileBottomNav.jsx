import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, Compass, MessageSquare, Bell, User, Plus } from 'lucide-react';

export const MobileBottomNav = () => {
  const { activeTab, setActiveTab, notifications, conversations, setIsCreatePostOpen } = useApp();

  const unreadNotifs = notifications.filter(n => !n.isRead).length;
  const unreadMessages = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  return (
    <>
      {/* Floating Action Button for Mobile */}
      <button
        onClick={() => setIsCreatePostOpen(true)}
        className="lg:hidden fixed bottom-20 right-5 z-40 w-14 h-14 rounded-full btn-gradient flex items-center justify-center text-white shadow-glow-blue hover:scale-110 active:scale-95 transition-all duration-200"
      >
        <Plus className="w-7 h-7" />
      </button>

      {/* Glass Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass-nav h-16 px-6 flex items-center justify-between border-t border-slate-200/60 dark:border-slate-800/60">
        <button
          onClick={() => setActiveTab('feed')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'feed' ? 'text-brand-blue' : 'text-slate-500 dark:text-slate-400'}`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold">Feed</span>
        </button>

        <button
          onClick={() => setActiveTab('explore')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'explore' ? 'text-brand-blue' : 'text-slate-500 dark:text-slate-400'}`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-[10px] font-bold">Explore</span>
        </button>

        <button
          onClick={() => setActiveTab('messages')}
          className={`relative flex flex-col items-center gap-1 ${activeTab === 'messages' ? 'text-brand-blue' : 'text-slate-500 dark:text-slate-400'}`}
        >
          <MessageSquare className="w-5 h-5" />
          <span className="text-[10px] font-bold">Messages</span>
          {unreadMessages > 0 && (
            <span className="absolute -top-1 right-2 w-4 h-4 bg-brand-blue text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {unreadMessages}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`relative flex flex-col items-center gap-1 ${activeTab === 'notifications' ? 'text-brand-blue' : 'text-slate-500 dark:text-slate-400'}`}
        >
          <Bell className="w-5 h-5" />
          <span className="text-[10px] font-bold">Alerts</span>
          {unreadNotifs > 0 && (
            <span className="absolute -top-1 right-2 w-4 h-4 bg-brand-pink text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {unreadNotifs}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-brand-blue' : 'text-slate-500 dark:text-slate-400'}`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </div>
    </>
  );
};
