import React, { useState } from 'react';
import { EXPLORE_MASONRY, USERS, TRENDING_HASHTAGS } from '../data/mockData';
import { Compass, Flame, Heart, Sparkles, Filter } from 'lucide-react';

export const ExplorePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'UI/UX', 'Art', 'Tech', '3D', 'Photography', 'Design'];

  const filteredItems = selectedCategory === 'All'
    ? EXPLORE_MASONRY
    : EXPLORE_MASONRY.filter(item => item.category === selectedCategory);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="glass-card p-6 relative overflow-hidden bg-gradient-to-r from-brand-blue/10 via-brand-purple/10 to-brand-pink/10">
        <div className="flex items-center justify-between relative z-10">
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Compass className="w-7 h-7 text-brand-blue" />
              <span>Explore ConnectSphere</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Discover trending artwork, tech insights, and inspiring creators worldwide.
            </p>
          </div>
          <Sparkles className="w-10 h-10 text-brand-purple animate-pulse hidden sm:block" />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex-shrink-0 ${
              selectedCategory === cat
                ? 'bg-brand-blue text-white shadow-glow-blue'
                : 'glass-card text-slate-600 dark:text-slate-300 hover:text-brand-blue'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Pinterest-Style Masonry Grid */}
      <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
        {filteredItems.map(item => (
          <div
            key={item.id}
            className="glass-card overflow-hidden group cursor-pointer break-inside-avoid relative"
          >
            <img
              src={item.image}
              className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
              alt=""
            />
            {/* Hover Glass Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end text-white">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-cyan mb-1">{item.category}</span>
              <h4 className="font-bold text-sm">{item.title}</h4>
              <div className="flex items-center gap-1 text-xs text-rose-400 mt-2">
                <Heart className="w-4 h-4 fill-current" />
                <span>{item.likes}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
