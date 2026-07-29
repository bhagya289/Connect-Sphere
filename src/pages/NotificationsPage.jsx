import React from 'react';
import { useApp } from '../context/AppContext';
import { Bell, Heart, MessageSquare, UserPlus, CheckCheck } from 'lucide-react';

export const NotificationsPage = () => {
  const { notifications, markAllNotificationsRead } = useApp();

  const getIcon = (type) => {
    switch (type) {
      case 'like': return <Heart className="w-4 h-4 text-rose-500 fill-current" />;
      case 'comment': return <MessageSquare className="w-4 h-4 text-brand-blue" />;
      case 'follow': return <UserPlus className="w-4 h-4 text-brand-purple" />;
      default: return <Bell className="w-4 h-4 text-brand-blue" />;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      {/* Header */}
      <div className="glass-card p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-base text-slate-800 dark:text-slate-100">Notifications</h3>
            <p className="text-xs text-slate-400">Activity & interactions on your posts</p>
          </div>
        </div>

        <button
          onClick={markAllNotificationsRead}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-brand-blue hover:bg-brand-blue/10 transition-colors"
        >
          <CheckCheck className="w-4 h-4" />
          <span>Mark all read</span>
        </button>
      </div>

      {/* Notifications List */}
      <div className="glass-card divide-y divide-slate-200/40 dark:divide-slate-800/40 overflow-hidden">
        {notifications.map(n => (
          <div
            key={n.id}
            className={`p-4 flex items-center gap-4 transition-colors ${
              n.isRead ? 'hover:bg-slate-100/40 dark:hover:bg-slate-800/40' : 'bg-brand-blue/5 dark:bg-brand-blue/10'
            }`}
          >
            <div className="relative flex-shrink-0">
              <img src={n.user.avatar} className="w-11 h-11 rounded-full object-cover" alt="" />
              <span className="absolute -bottom-1 -right-1 p-1 bg-white dark:bg-slate-900 rounded-full shadow-sm">
                {getIcon(n.type)}
              </span>
            </div>

            <div className="flex-1">
              <div className="text-xs text-slate-800 dark:text-slate-200">
                <span className="font-bold me-1">@{n.user.username}</span>
                {n.text}
              </div>
              <span className="text-[10px] text-slate-400 mt-0.5 block">{n.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
