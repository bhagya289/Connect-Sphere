import React from 'react';
import { useApp } from '../context/AppContext';
import { Plus } from 'lucide-react';

export const StoryBar = () => {
  const { stories, currentUser, setActiveStoryModal } = useApp();

  return (
    <div className="glass-card p-4 mb-6">
      <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-1">
        {/* Your Story Add Button */}
        <div className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer group">
          <div className="relative">
            <div className="w-16 h-16 rounded-full p-0.5 bg-slate-200 dark:bg-slate-800">
              <img src={currentUser.avatar} className="w-full h-full rounded-full object-cover" alt="" />
            </div>
            <span className="absolute bottom-0 right-0 w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900 group-hover:scale-110 transition-transform">
              <Plus className="w-3.5 h-3.5" />
            </span>
          </div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Your Story</span>
        </div>

        {/* Stories List */}
        {stories.map(story => (
          <div
            key={story.id}
            onClick={() => setActiveStoryModal(story)}
            className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer group"
          >
            <div className={`w-16 h-16 rounded-full p-[2.5px] transition-transform duration-200 group-hover:scale-105 ${
              story.isViewed
                ? 'bg-slate-300 dark:bg-slate-700'
                : 'bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600'
            }`}>
              <img src={story.user.avatar} className="w-full h-full rounded-full object-cover border-2 border-white dark:border-slate-900" alt="" />
            </div>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate max-w-[70px]">
              @{story.user.username}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
