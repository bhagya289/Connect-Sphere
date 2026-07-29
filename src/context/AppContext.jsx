import React, { createContext, useContext, useState } from 'react';
import { INITIAL_POSTS, CURRENT_USER, USERS, STORIES, NOTIFICATIONS, CHAT_CONVERSATIONS } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('feed'); // feed, explore, messages, notifications, profile, settings
  const [feedFilter, setFeedFilter] = useState('forYou'); // forYou, following, trending
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [stories, setStories] = useState(STORIES);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [conversations, setConversations] = useState(CHAT_CONVERSATIONS);
  const [activeStoryModal, setActiveStoryModal] = useState(null); // story object or null
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  // Show Toast Message Alert
  const showToast = (message, type = 'info') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Like & Reaction Handler
  const toggleLike = (postId, reactionType = 'like') => {
    setPosts(prevPosts =>
      prevPosts.map(p => {
        if (p.id === postId) {
          const alreadyLiked = p.isLiked && p.userReaction === reactionType;
          const newLikedState = !alreadyLiked;
          const newReaction = newLikedState ? reactionType : null;
          const countDiff = newLikedState ? (p.isLiked ? 0 : 1) : -1;
          
          if (newLikedState) {
            showToast(`Reacted with ${reactionType} to @${p.author.username}'s post!`, 'success');
          }

          return {
            ...p,
            isLiked: newLikedState,
            userReaction: newReaction,
            likesCount: Math.max(0, p.likesCount + countDiff)
          };
        }
        return p;
      })
    );
  };

  // Toggle Bookmark / Save Post
  const toggleSave = (postId) => {
    setPosts(prevPosts =>
      prevPosts.map(p => {
        if (p.id === postId) {
          const nextSaved = !p.isSaved;
          showToast(nextSaved ? 'Post saved to your collection!' : 'Post removed from saved collection', 'info');
          return { ...p, isSaved: nextSaved };
        }
        return p;
      })
    );
  };

  // Add Comment to Post
  const addComment = (postId, text) => {
    if (!text.trim()) return;
    setPosts(prevPosts =>
      prevPosts.map(p => {
        if (p.id === postId) {
          const newComment = {
            id: `c_${Date.now()}`,
            author: CURRENT_USER,
            content: text.trim(),
            timestamp: 'Just now',
            likesCount: 0,
            replies: []
          };
          return {
            ...p,
            commentsCount: p.commentsCount + 1,
            comments: [newComment, ...(p.comments || [])]
          };
        }
        return p;
      })
    );
    showToast('Comment posted successfully!', 'success');
  };

  // Create New Post
  const createPost = (postData) => {
    const newPost = {
      id: `p_${Date.now()}`,
      author: CURRENT_USER,
      content: postData.content,
      media: postData.media || [],
      likesCount: 0,
      commentsCount: 0,
      isLiked: false,
      isSaved: false,
      isPinned: false,
      timestamp: 'Just now',
      location: postData.location || 'San Francisco, CA',
      comments: []
    };
    setPosts([newPost, ...posts]);
    setIsCreatePostOpen(false);
    showToast('Your post is now live on ConnectSphere!', 'success');
  };

  // Mark all notifications as read
  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    showToast('All notifications marked as read', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        feedFilter,
        setFeedFilter,
        posts,
        stories,
        setStories,
        notifications,
        conversations,
        setConversations,
        activeStoryModal,
        setActiveStoryModal,
        isCreatePostOpen,
        setIsCreatePostOpen,
        searchQuery,
        setSearchQuery,
        toastMessage,
        showToast,
        toggleLike,
        toggleSave,
        addComment,
        createPost,
        markAllNotificationsRead,
        currentUser: CURRENT_USER,
        users: USERS
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
