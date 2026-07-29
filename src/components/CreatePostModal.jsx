import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Image, MapPin, Hash, Smile, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CreatePostModal = () => {
  const { isCreatePostOpen, setIsCreatePostOpen, createPost, currentUser } = useApp();
  const [content, setContent] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [location, setLocation] = useState('San Francisco, CA');

  if (!isCreatePostOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    const mediaList = mediaUrl ? [{ type: 'image', url: mediaUrl }] : [];
    createPost({ content, media: mediaList, location });
    setContent('');
    setMediaUrl('');
  };

  const sampleImages = [
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1000&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&auto=format&fit=crop&q=80"
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-lg glass-card p-6 shadow-2xl relative"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200/40 dark:border-slate-800/40 mb-4">
            <h3 className="font-heading font-bold text-lg text-slate-800 dark:text-slate-100">Create a Post</h3>
            <button
              onClick={() => setIsCreatePostOpen(false)}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {/* User Badge */}
            <div className="flex items-center gap-3 mb-4">
              <img src={currentUser.avatar} className="w-10 h-10 rounded-full object-cover" alt="" />
              <div>
                <div className="font-bold text-sm text-slate-800 dark:text-slate-100">{currentUser.name}</div>
                <div className="flex items-center gap-1 text-[11px] text-brand-blue font-semibold">
                  <Globe className="w-3 h-3" /> Public Post
                </div>
              </div>
            </div>

            {/* Textarea */}
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind? Use #hashtags and @mentions..."
              className="w-full h-32 bg-transparent text-sm text-slate-800 dark:text-slate-100 outline-none resize-none placeholder-slate-400 mb-2"
            />

            {/* Image Preview Box */}
            {mediaUrl && (
              <div className="relative mb-4 rounded-2xl overflow-hidden border border-slate-200/40 dark:border-slate-800/40 max-h-48">
                <img src={mediaUrl} className="w-full h-full object-cover" alt="" />
                <button
                  type="button"
                  onClick={() => setMediaUrl('')}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Attach Photo Sample Buttons */}
            {!mediaUrl && (
              <div className="mb-4">
                <label className="text-xs font-semibold text-slate-400 block mb-2">Attach Sample Artwork / Image:</label>
                <div className="flex gap-2">
                  {sampleImages.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      onClick={() => setMediaUrl(img)}
                      className="w-14 h-14 rounded-xl object-cover cursor-pointer hover:scale-105 border-2 border-transparent hover:border-brand-blue transition-all"
                      alt=""
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Options Bar & Submit */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200/40 dark:border-slate-800/40">
              <div className="flex items-center gap-2 text-slate-400">
                <button type="button" onClick={() => setMediaUrl(sampleImages[0])} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-brand-blue">
                  <Image className="w-5 h-5" />
                </button>
                <button type="button" className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-brand-purple">
                  <MapPin className="w-5 h-5" />
                </button>
                <button type="button" className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-brand-pink">
                  <Hash className="w-5 h-5" />
                </button>
                <button type="button" className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-400">
                  <Smile className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400">{content.length}/500</span>
                <button
                  type="submit"
                  disabled={!content.trim()}
                  className="btn-gradient px-5 py-2.5 rounded-full text-xs font-bold disabled:opacity-50"
                >
                  Publish Post
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
