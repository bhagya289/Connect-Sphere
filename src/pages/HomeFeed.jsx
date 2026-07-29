import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { StoryBar } from '../components/StoryBar';
import { PostCard } from '../components/PostCard';
import { SkeletonPost } from '../components/SkeletonPost';
import { Image, Video, Hash, Sparkles, Flame, Clock, Users } from 'lucide-react';

export const HomeFeed = () => {
  const { posts, feedFilter, setFeedFilter, currentUser, setIsCreatePostOpen } = useApp();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [feedFilter]);

  const filteredPosts = posts.filter(p => {
    if (feedFilter === 'trending') return p.likesCount > 1000;
    if (feedFilter === 'following') return p.author.id !== currentUser.id;
    return true; // For You
  });

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Story Highlights Bar */}
      <StoryBar />

      {/* Quick Create Post Trigger Box */}
      <div className="glass-card p-4 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <img src={currentUser.avatar} className="w-10 h-10 rounded-full object-cover" alt="" />
          <button
            onClick={() => setIsCreatePostOpen(true)}
            className="w-full text-left px-5 py-2.5 rounded-full glass-input text-xs text-slate-400 font-medium hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors"
          >
            What's on your mind, {currentUser.name.split(' ')[0]}?
          </button>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-200/40 dark:border-slate-800/40 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <button
            onClick={() => setIsCreatePostOpen(true)}
            className="flex items-center gap-2 hover:text-brand-blue transition-colors"
          >
            <Image className="w-4 h-4 text-emerald-500" />
            <span>Photo / Media</span>
          </button>
          <button
            onClick={() => setIsCreatePostOpen(true)}
            className="flex items-center gap-2 hover:text-brand-purple transition-colors"
          >
            <Video className="w-4 h-4 text-brand-purple" />
            <span>Short Video</span>
          </button>
          <button
            onClick={() => setIsCreatePostOpen(true)}
            className="flex items-center gap-2 hover:text-brand-pink transition-colors"
          >
            <Hash className="w-4 h-4 text-brand-pink" />
            <span>Hashtag</span>
          </button>
        </div>
      </div>

      {/* Feed Filter Tabs (For You, Following, Trending) */}
      <div className="glass-card p-1.5 mb-6 flex items-center justify-between">
        <button
          onClick={() => setFeedFilter('forYou')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            feedFilter === 'forYou'
              ? 'bg-gradient-to-r from-brand-blue to-brand-indigo text-white shadow-glow-blue'
              : 'text-slate-600 dark:text-slate-400 hover:text-brand-blue'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>For You</span>
        </button>

        <button
          onClick={() => setFeedFilter('following')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            feedFilter === 'following'
              ? 'bg-gradient-to-r from-brand-blue to-brand-indigo text-white shadow-glow-blue'
              : 'text-slate-600 dark:text-slate-400 hover:text-brand-blue'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Following</span>
        </button>

        <button
          onClick={() => setFeedFilter('trending')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            feedFilter === 'trending'
              ? 'bg-gradient-to-r from-brand-blue to-brand-indigo text-white shadow-glow-blue'
              : 'text-slate-600 dark:text-slate-400 hover:text-brand-blue'
          }`}
        >
          <Flame className="w-4 h-4 text-brand-pink" />
          <span>Trending</span>
        </button>
      </div>

      {/* Feed Posts List / Skeleton Loading State */}
      {isLoading ? (
        <>
          <SkeletonPost />
          <SkeletonPost />
        </>
      ) : filteredPosts.length > 0 ? (
        filteredPosts.map(post => <PostCard key={post.id} post={post} />)
      ) : (
        <div className="glass-card p-12 text-center text-slate-400">
          <Clock className="w-12 h-12 mx-auto mb-3 opacity-40" />
          <h4 className="font-bold text-base text-slate-700 dark:text-slate-200">No posts in this feed yet</h4>
          <p className="text-xs mt-1">Be the first to publish a post or change your feed filter!</p>
        </div>
      )}
    </div>
  );
};
