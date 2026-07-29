import React from 'react';

export const SkeletonPost = () => {
  return (
    <div className="glass-card p-5 mb-6 animate-pulse">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-slate-300 dark:bg-slate-700" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-1/3" />
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/4" />
        </div>
      </div>
      {/* Body */}
      <div className="space-y-2 mb-4">
        <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-full" />
        <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-5/6" />
      </div>
      {/* Media Placeholder */}
      <div className="w-full h-64 bg-slate-300 dark:bg-slate-700 rounded-2xl mb-4" />
      {/* Footer */}
      <div className="flex justify-between pt-2 border-t border-slate-200/40 dark:border-slate-800/40">
        <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-full w-20" />
        <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-full w-20" />
        <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-full w-20" />
      </div>
    </div>
  );
};
