import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TRENDING_HASHTAGS } from '../data/mockData';
import { Flame, UserPlus, Check, TrendingUp } from 'lucide-react';

export const RightSidebar = () => {
  const { users, currentUser, showToast } = useApp();
  const [followedIds, setFollowedIds] = useState(['u2']);

  const suggestedUsers = users.filter(u => u.id !== currentUser.id);

  const toggleFollow = (userId, username) => {
    setFollowedIds(prev => {
      const isFollowing = prev.includes(userId);
      const next = isFollowing ? prev.filter(id => id !== userId) : [...prev, userId];
      showToast(isFollowing ? `Unfollowed @${username}` : `Started following @${username}!`, 'info');
      return next;
    });
  };

  return (
    <aside className="sticky top-20 flex flex-col gap-6 w-80 hidden xl:flex">
      {/* Suggested Creators Card */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-bold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-brand-blue" />
            <span>Suggested Creators</span>
          </h3>
          <span className="text-xs font-semibold text-brand-blue cursor-pointer hover:underline">See all</span>
        </div>

        <div className="flex flex-col gap-3">
          {suggestedUsers.map(user => {
            const isFollowing = followedIds.includes(user.id);
            return (
              <div key={user.id} className="flex items-center justify-between gap-3 p-2 rounded-2xl hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="relative flex-shrink-0">
                    <img src={user.avatar} className="w-10 h-10 rounded-full object-cover" alt="" />
                    {user.isOnline && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900" />}
                  </div>
                  <div className="overflow-hidden">
                    <div className="font-bold text-xs text-slate-800 dark:text-slate-100 truncate flex items-center gap-1">
                      {user.name}
                      {user.verified && <Check className="w-3 h-3 text-brand-blue" />}
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">@{user.username}</div>
                  </div>
                </div>

                <button
                  onClick={() => toggleFollow(user.id, user.username)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                    isFollowing
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300'
                      : 'bg-brand-blue text-white hover:bg-brand-indigo shadow-md'
                  }`}
                >
                  {isFollowing ? 'Following' : '+ Follow'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trending Hashtags Card */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-bold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Flame className="w-4 h-4 text-brand-pink" />
            <span>Trending Hashtags</span>
          </h3>
          <TrendingUp className="w-4 h-4 text-slate-400" />
        </div>

        <div className="flex flex-col gap-3">
          {TRENDING_HASHTAGS.map((tag, idx) => (
            <div key={idx} className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors">
              <div>
                <span className="font-bold text-xs text-brand-blue hover:underline">#{tag.name}</span>
                <div className="text-[10px] text-slate-400">{tag.postsCount} posts this week</div>
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200/60 dark:bg-slate-800 text-slate-500">
                #{idx + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};
