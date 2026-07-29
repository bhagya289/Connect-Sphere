import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AppProvider, useApp } from './context/AppContext';
import { BackgroundBlobs } from './components/BackgroundBlobs';
import { Navbar } from './components/Navbar';
import { LeftSidebar } from './components/LeftSidebar';
import { RightSidebar } from './components/RightSidebar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { StoryViewerModal } from './components/StoryViewerModal';
import { CreatePostModal } from './components/CreatePostModal';
import { Toast } from './components/Toast';

import { HomeFeed } from './pages/HomeFeed';
import { ExplorePage } from './pages/ExplorePage';
import { MessagesPage } from './pages/MessagesPage';
import { ProfilePage } from './pages/ProfilePage';
import { NotificationsPage } from './pages/NotificationsPage';
import { SettingsPage } from './pages/SettingsPage';

const MainLayout = () => {
  const { activeTab } = useApp();

  const renderActivePage = () => {
    switch (activeTab) {
      case 'explore': return <ExplorePage />;
      case 'messages': return <MessagesPage />;
      case 'profile': return <ProfilePage />;
      case 'notifications': return <NotificationsPage />;
      case 'settings': return <SettingsPage />;
      case 'feed':
      default:
        return <HomeFeed />;
    }
  };

  return (
    <div className="relative min-h-screen pb-20 lg:pb-10 pt-20">
      {/* Background Ambient Glowing Blobs & Spotlight */}
      <BackgroundBlobs />

      {/* Top Navbar */}
      <Navbar />

      {/* Main 3-Column Responsive Grid */}
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex justify-center gap-6">
          {/* Left Navigation Sidebar */}
          <LeftSidebar />

          {/* Center Dynamic Active View */}
          <main className="flex-1 max-w-2xl min-w-0">
            {renderActivePage()}
          </main>

          {/* Right Sidebar */}
          {activeTab === 'feed' && <RightSidebar />}
        </div>
      </div>

      {/* Mobile Bottom Bar */}
      <MobileBottomNav />

      {/* Modals & Toasts */}
      <StoryViewerModal />
      <CreatePostModal />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <MainLayout />
      </AppProvider>
    </ThemeProvider>
  );
}
