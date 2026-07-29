import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Heart, MessageSquare, Bookmark, Share2, MoreVertical, Pin, Check, Send, ThumbsUp, Laugh, Frown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const PostCard = ({ post }) => {
  const { toggleLike, toggleSave, addComment, currentUser, showToast } = useApp();
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [showHeartAnim, setShowHeartAnim] = useState(false);
  const [showReactionPopover, setShowReactionPopover] = useState(false);

  // Double Tap to Like
  const handleDoubleTap = () => {
    setShowHeartAnim(true);
    if (!post.isLiked) {
      toggleLike(post.id, 'love');
    }
    setTimeout(() => setShowHeartAnim(false), 800);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
  };

  const reactionEmojis = [
    { type: 'like', emoji: '👍', label: 'Like' },
    { type: 'love', emoji: '❤️', label: 'Love' },
    { type: 'haha', emoji: '😆', label: 'Haha' },
    { type: 'wow', emoji: '😲', label: 'Wow' },
    { type: 'sad', emoji: '😢', label: 'Sad' },
    { type: 'angry', emoji: '😡', label: 'Angry' },
  ];

  // Helper to parse content with hashtag & mention links
  const renderFormattedContent = (content) => {
    const parts = content.split(/(\s+)/);
    return parts.map((part, index) => {
      if (part.startsWith('#')) {
        return (
          <span key={index} className="text-brand-blue font-semibold hover:underline cursor-pointer">
            {part}
          </span>
        );
      }
      if (part.startsWith('@')) {
        return (
          <span key={index} className="text-brand-purple font-semibold hover:underline cursor-pointer">
            {part}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <div className="glass-card p-5 mb-6 relative overflow-hidden group">
      {/* Top Header: Author Info, Time, Pin Badge, Menu */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <img src={post.author.avatar} className="w-11 h-11 rounded-full object-cover ring-2 ring-brand-blue/30" alt="" />
          <div>
            <div className="flex items-center gap-1.5 font-bold text-sm text-slate-800 dark:text-slate-100">
              <span>{post.author.name}</span>
              {post.author.verified && <Check className="w-4 h-4 text-brand-blue" />}
              {post.isPinned && (
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  <Pin className="w-3 h-3" /> Pinned
                </span>
              )}
            </div>
            <div className="text-xs text-slate-400">
              @{post.author.username} • {post.timestamp} {post.location && `• ${post.location}`}
            </div>
          </div>
        </div>

        <button className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-400 hover:text-slate-600 transition-colors">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      {/* Post Text Content */}
      <div className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed mb-4 whitespace-pre-line">
        {renderFormattedContent(post.content)}
      </div>

      {/* Media Gallery (Images Carousel / Grid) */}
      {post.media && post.media.length > 0 && (
        <div
          onDoubleClick={handleDoubleTap}
          className="relative rounded-2xl overflow-hidden mb-4 border border-slate-200/40 dark:border-slate-800/40 select-none cursor-pointer"
        >
          <img
            src={post.media[0].url}
            className="w-full max-h-[480px] object-cover hover:scale-[1.01] transition-transform duration-300"
            alt=""
          />

          {/* Double Tap Heart Animation Overlay */}
          <AnimatePresence>
            {showHeartAnim && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 1 }}
                exit={{ scale: 2, opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <Heart className="w-24 h-24 text-rose-500 fill-current drop-shadow-2xl" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Reaction & Comments Count Bar */}
      <div className="flex items-center justify-between text-xs text-slate-400 py-2 border-t border-b border-slate-200/40 dark:border-slate-800/40 mb-3">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-slate-700 dark:text-slate-200">{post.likesCount}</span> Reactions
        </div>
        <div className="flex items-center gap-3">
          <span><strong className="text-slate-700 dark:text-slate-200">{post.commentsCount}</strong> Comments</span>
        </div>
      </div>

      {/* Action Bar (Like Popover, Comment Toggle, Bookmark, Share) */}
      <div className="flex items-center justify-between relative">
        {/* Multi-Reaction Popover Bar */}
        <div className="relative" onMouseLeave={() => setShowReactionPopover(false)}>
          {showReactionPopover && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: -45, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="absolute left-0 glass-card px-3 py-1.5 flex items-center gap-2 shadow-2xl rounded-full z-30"
            >
              {reactionEmojis.map(r => (
                <button
                  key={r.type}
                  onClick={() => {
                    toggleLike(post.id, r.type);
                    setShowReactionPopover(false);
                  }}
                  className="text-xl hover:scale-125 transition-transform duration-200"
                  title={r.label}
                >
                  {r.emoji}
                </button>
              ))}
            </motion.div>
          )}

          <button
            onMouseEnter={() => setShowReactionPopover(true)}
            onClick={() => toggleLike(post.id, 'like')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
              post.isLiked
                ? 'text-rose-500 bg-rose-500/10'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
            }`}
          >
            <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
            <span className="capitalize">{post.userReaction || 'Like'}</span>
          </button>
        </div>

        {/* Comment Toggle */}
        <button
          onClick={() => setIsCommentsOpen(!isCommentsOpen)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60 transition-colors"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Comment</span>
        </button>

        {/* Bookmark Save */}
        <button
          onClick={() => toggleSave(post.id)}
          className={`p-2 rounded-xl text-xs font-semibold transition-colors ${
            post.isSaved
              ? 'text-brand-blue bg-brand-blue/10'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
          }`}
          title="Save Post"
        >
          <Bookmark className={`w-4 h-4 ${post.isSaved ? 'fill-current' : ''}`} />
        </button>

        {/* Share Button */}
        <button
          onClick={() => showToast('Post link copied to clipboard!', 'info')}
          className="p-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60 transition-colors"
          title="Share"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* Collapsible Nested Comments Drawer */}
      {isCommentsOpen && (
        <div className="mt-4 pt-4 border-t border-slate-200/40 dark:border-slate-800/40">
          {/* Add Comment Input */}
          <form onSubmit={handleCommentSubmit} className="flex gap-2 mb-4">
            <img src={currentUser.avatar} className="w-8 h-8 rounded-full object-cover" alt="" />
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 px-4 py-2 text-xs rounded-full glass-input"
            />
            <button type="submit" className="p-2 rounded-full bg-brand-blue text-white hover:bg-brand-indigo">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Comments List */}
          <div className="flex flex-col gap-3">
            {post.comments && post.comments.length > 0 ? (
              post.comments.map(c => (
                <div key={c.id} className="flex gap-3">
                  <img src={c.author.avatar} className="w-7 h-7 rounded-full object-cover mt-1" alt="" />
                  <div className="flex-1 bg-slate-100/80 dark:bg-slate-800/80 p-3 rounded-2xl">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-xs">@{c.author.username}</span>
                      <span className="text-[10px] text-slate-400">{c.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300">{c.content}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 text-center py-2">No comments yet. Be the first to comment!</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
