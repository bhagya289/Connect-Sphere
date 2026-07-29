import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, ChevronLeft, ChevronRight, Send, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const StoryViewerModal = () => {
  const { activeStoryModal, setActiveStoryModal, stories, showToast } = useApp();
  const [progress, setProgress] = useState(0);
  const [replyText, setReplyText] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (!activeStoryModal) return;
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          handleNext();
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [activeStoryModal]);

  if (!activeStoryModal) return null;

  const currentIndex = stories.findIndex(s => s.id === activeStoryModal.id);

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setActiveStoryModal(stories[currentIndex + 1]);
    } else {
      setActiveStoryModal(null);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setActiveStoryModal(stories[currentIndex - 1]);
    }
  };

  const sendStoryReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    showToast(`Replied to @${activeStoryModal.user.username}'s story!`, 'success');
    setReplyText('');
    setActiveStoryModal(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-sm h-[600px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between"
        >
          {/* Top Progress Bar */}
          <div className="absolute top-0 left-0 right-0 z-20 p-3 bg-gradient-to-b from-black/80 to-transparent">
            <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden mb-3">
              <div className="h-full bg-white transition-all duration-100 ease-linear" style={{ width: `${progress}%` }} />
            </div>

            {/* Header User info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={activeStoryModal.user.avatar} className="w-9 h-9 rounded-full object-cover border border-white" alt="" />
                <div>
                  <div className="text-white text-xs font-bold">{activeStoryModal.user.name}</div>
                  <div className="text-white/70 text-[10px]">{activeStoryModal.timestamp}</div>
                </div>
              </div>
              <button
                onClick={() => setActiveStoryModal(null)}
                className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Media Image */}
          <div className="relative w-full h-full">
            <img src={activeStoryModal.media} className="w-full h-full object-cover" alt="" />
            {activeStoryModal.caption && (
              <div className="absolute bottom-16 left-0 right-0 p-4 text-center bg-gradient-to-t from-black/90 to-transparent text-white font-medium text-sm">
                {activeStoryModal.caption}
              </div>
            )}
          </div>

          {/* Controls Prev / Next */}
          <button
            onClick={handlePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Bottom Reply Form */}
          <div className="absolute bottom-0 left-0 right-0 z-20 p-3 bg-gradient-to-t from-black/90 to-transparent flex items-center gap-2">
            <form onSubmit={sendStoryReply} className="flex-1 flex items-center gap-2">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={`Reply to @${activeStoryModal.user.username}...`}
                className="w-full px-4 py-2 text-xs rounded-full bg-white/20 text-white placeholder-white/60 outline-none border border-white/30 focus:border-white"
              />
              <button type="submit" className="p-2 rounded-full bg-brand-blue text-white hover:bg-brand-indigo">
                <Send className="w-4 h-4" />
              </button>
            </form>

            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`p-2 rounded-full transition-colors ${isLiked ? 'text-rose-500' : 'text-white/80 hover:text-white'}`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
