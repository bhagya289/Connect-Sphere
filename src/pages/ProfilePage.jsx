import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PostCard } from '../components/PostCard';
import { MapPin, Link as LinkIcon, Calendar, Check, Award, Grid, List, Pin, Edit3 } from 'lucide-react';

export const ProfilePage = () => {
  const { currentUser, posts, showToast } = useApp();
  const [viewMode, setViewMode] = useState('list'); // list or grid

  const myPosts = posts.filter(p => p.author.id === currentUser.id);

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Cover Image & Profile Header Card */}
      <div className="glass-card overflow-hidden">
        {/* Cover Photo */}
        <div className="h-52 w-full relative">
          <img src={currentUser.cover} className="w-full h-full object-cover" alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
        </div>

        {/* Profile Info Overlay */}
        <div className="p-6 pt-0 relative">
          {/* Avatar */}
          <div className="flex justify-between items-end -mt-16 mb-4">
            <div className="relative">
              <img src={currentUser.avatar} className="w-28 h-28 rounded-full object-cover ring-4 ring-white dark:ring-slate-900 shadow-2xl" alt="" />
              <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
            </div>

            <button
              onClick={() => showToast('Edit profile modal opened', 'info')}
              className="px-5 py-2 rounded-full glass-card border-brand-blue/30 text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-brand-blue hover:text-white transition-all duration-200 flex items-center gap-2"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          </div>

          {/* User Names & Verified */}
          <div className="mb-3">
            <h2 className="font-heading font-extrabold text-2xl text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <span>{currentUser.name}</span>
              {currentUser.verified && <Check className="w-5 h-5 text-brand-blue" />}
            </h2>
            <p className="text-xs text-slate-400">@{currentUser.username}</p>
          </div>

          {/* Bio */}
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-4 max-w-xl">
            {currentUser.bio}
          </p>

          {/* Meta Information */}
          <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400 mb-4">
            <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-rose-500" /> {currentUser.location}</div>
            <div className="flex items-center gap-1.5"><LinkIcon className="w-3.5 h-3.5 text-brand-blue" /> <a href={currentUser.website} target="_blank" rel="noreferrer" className="text-brand-blue hover:underline">{currentUser.website}</a></div>
            <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-brand-purple" /> Joined January 2026</div>
          </div>

          {/* Achievements Badges */}
          <div className="flex items-center gap-2 mb-6">
            {currentUser.achievements.map((ach, idx) => (
              <span key={idx} className="flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-purple/10 text-brand-purple border border-brand-purple/20">
                <Award className="w-3 h-3" /> {ach}
              </span>
            ))}
          </div>

          {/* Animated Stats Counters */}
          <div className="flex items-center gap-8 py-3 border-t border-slate-200/40 dark:border-slate-800/40">
            <div>
              <div className="font-heading font-extrabold text-lg text-slate-800 dark:text-slate-100">{myPosts.length}</div>
              <div className="text-[11px] text-slate-400">Posts</div>
            </div>
            <div>
              <div className="font-heading font-extrabold text-lg text-slate-800 dark:text-slate-100">{currentUser.followersCount.toLocaleString()}</div>
              <div className="text-[11px] text-slate-400">Followers</div>
            </div>
            <div>
              <div className="font-heading font-extrabold text-lg text-slate-800 dark:text-slate-100">{currentUser.followingCount}</div>
              <div className="text-[11px] text-slate-400">Following</div>
            </div>
          </div>
        </div>
      </div>

      {/* Posts Section View Switcher */}
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-bold text-base text-slate-800 dark:text-slate-100">My Posts</h3>

        <div className="glass-card p-1 flex items-center gap-1">
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-xl transition-all ${viewMode === 'list' ? 'bg-brand-blue text-white' : 'text-slate-400'}`}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-brand-blue text-white' : 'text-slate-400'}`}
          >
            <Grid className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Posts List / Grid View */}
      {viewMode === 'list' ? (
        myPosts.length > 0 ? (
          myPosts.map(post => <PostCard key={post.id} post={post} />)
        ) : (
          <div className="glass-card p-8 text-center text-slate-400 text-xs">
            No posts published yet. Click + Create Post to publish your first update!
          </div>
        )
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {myPosts.map(post => (
            <div key={post.id} className="glass-card overflow-hidden h-40 relative group cursor-pointer">
              {post.media && post.media[0] ? (
                <img src={post.media[0].url} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="" />
              ) : (
                <div className="p-3 text-xs text-slate-400">{post.content.slice(0, 80)}...</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
