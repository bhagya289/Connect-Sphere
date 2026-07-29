import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Send, Image, Mic, Smile, CheckCheck, MoreVertical, Phone, Video } from 'lucide-react';

export const MessagesPage = () => {
  const { conversations, currentUser, showToast } = useApp();
  const [activeConvId, setActiveConvId] = useState(conversations[0]?.id || null);
  const [messageInput, setMessageInput] = useState('');
  const [messagesDict, setMessagesDict] = useState(() => {
    const dict = {};
    conversations.forEach(c => {
      dict[c.id] = c.messages || [];
    });
    return dict;
  });

  const activeConv = conversations.find(c => c.id === activeConvId);
  const currentMessages = messagesDict[activeConvId] || [];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeConvId) return;

    const newMsg = {
      id: `m_${Date.now()}`,
      senderId: currentUser.id,
      text: messageInput.trim(),
      timestamp: 'Just now'
    };

    setMessagesDict(prev => ({
      ...prev,
      [activeConvId]: [...(prev[activeConvId] || []), newMsg]
    }));

    setMessageInput('');
  };

  return (
    <div className="w-full max-w-5xl mx-auto h-[78vh] glass-card overflow-hidden flex flex-col md:flex-row">
      {/* Left Conversations List Sidebar */}
      <div className="w-full md:w-80 border-r border-slate-200/40 dark:border-slate-800/40 flex flex-col">
        <div className="p-4 border-b border-slate-200/40 dark:border-slate-800/40">
          <h3 className="font-heading font-bold text-base text-slate-800 dark:text-slate-100">Direct Messages</h3>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {conversations.map(conv => {
            const isActive = conv.id === activeConvId;
            return (
              <div
                key={conv.id}
                onClick={() => setActiveConvId(conv.id)}
                className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-blue/15 to-brand-purple/15 border border-brand-blue/30'
                    : 'hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="relative">
                  <img src={conv.user.avatar} className="w-11 h-11 rounded-full object-cover" alt="" />
                  {conv.user.isOnline && <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900" />}
                </div>

                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="font-bold text-xs text-slate-800 dark:text-slate-100 truncate">{conv.user.name}</span>
                    <span className="text-[10px] text-slate-400">{conv.lastMessage?.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{conv.lastMessage?.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Messages Thread */}
      {activeConv ? (
        <div className="flex-1 flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/50">
          {/* Top Header */}
          <div className="p-4 glass-nav flex items-center justify-between border-b border-slate-200/40 dark:border-slate-800/40">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img src={activeConv.user.avatar} className="w-10 h-10 rounded-full object-cover" alt="" />
                {activeConv.user.isOnline && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900" />}
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">{activeConv.user.name}</h4>
                <span className="text-[10px] text-emerald-500 font-semibold">Online & Active</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-400">
              <button className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50"><Phone className="w-4 h-4" /></button>
              <button className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50"><Video className="w-4 h-4" /></button>
              <button className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50"><MoreVertical className="w-4 h-4" /></button>
            </div>
          </div>

          {/* Messages Thread Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {currentMessages.map(msg => {
              const isSelf = msg.senderId === currentUser.id;
              return (
                <div key={msg.id} className={`flex ${isSelf ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] p-3.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                    isSelf
                      ? 'bg-gradient-to-r from-brand-blue to-brand-indigo text-white rounded-br-none'
                      : 'glass-card text-slate-800 dark:text-slate-100 rounded-bl-none'
                  }`}>
                    <p>{msg.text}</p>
                    <div className={`text-[9px] mt-1 text-right ${isSelf ? 'text-white/70' : 'text-slate-400'}`}>
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Send Input Bar */}
          <div className="p-4 border-t border-slate-200/40 dark:border-slate-800/40 glass-card">
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <button type="button" className="p-2 rounded-full text-slate-400 hover:text-brand-blue"><Image className="w-5 h-5" /></button>
              <button type="button" className="p-2 rounded-full text-slate-400 hover:text-brand-purple"><Mic className="w-5 h-5" /></button>

              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder={`Message @${activeConv.user.username}...`}
                className="flex-1 px-4 py-2.5 text-xs rounded-full glass-input"
              />

              <button type="submit" className="p-2.5 rounded-full btn-gradient">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-slate-400">
          Select a conversation to start chatting
        </div>
      )}
    </div>
  );
};
