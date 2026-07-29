# 🌐 ConnectSphere Ultra - Next-Gen Glassmorphism Social Media Platform

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.11-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**ConnectSphere Ultra** is an ultra-premium, modern client-side social media platform designed to match the visual standards of **Apple, Instagram, and Discord**. Built with **React 18**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**, it features frosted glass cards, ambient background glowing blobs, smooth micro-interactions, an Instagram-style story viewer, Discord-inspired direct messaging, a Pinterest-style Explore masonry grid, and animated profile dashboards.

---

## ✨ Features & Highlights

### 🎨 1. Glassmorphism & Aesthetics
- **Frosted Glass Cards**: HSL tailored glass translucency (`backdrop-blur-xl`, `bg-white/75`, `bg-slate-900/75`).
- **Ambient Glowing Blobs**: Floating background gradient blobs with a smooth mouse-spotlight gradient tracking effect.
- **Dark & Light Mode**: Seamless dark/light theme switcher persisted in `localStorage` with smooth transition keyframes.
- **Typography**: Google Fonts pairing (**Inter**, **Poppins**, **Manrope**).

### 📰 2. Home Feed & Post Interactions
- **3-Column Responsive Grid**: Left Navigation Sidebar, Center Feed, Right Creators & Hashtags Sidebar, Mobile Bottom Bar.
- **Tabbed Feeds**: Filter between *For You*, *Following*, and *Trending* posts.
- **Double-Tap to Like**: Floating 3D heart animation overlay on double-tapping post images.
- **Multi-Reaction Popovers**: 6 reaction choices (👍 Like, ❤️ Love, 😆 Haha, 😲 Wow, 😢 Sad, 😡 Angry).
- **Nested Comments & Bookmarks**: Collapsible inline comments drawer and bookmark collection toggle.
- **Skeleton Shimmer Loaders**: Smooth initial load simulation.

### 📸 3. Stories & Interactive Player
- **Gradient Story Rings**: Instagram-style story circles with active unread indicators.
- **Interactive Story Viewer**: Modal viewer with automated progress bar timer (5s per story), prev/next controls, and direct message story replies.

### 💬 4. Discord-Inspired Direct Messenger
- **Split Chat Interface**: Left conversation drawer and right active chat area.
- **Voice Message UI**: Audio waveform representation.
- **Typing Indicators & Reactions**: Live typing status and message emoji reactions.

### 🔍 5. Explore Page & Search
- **Pinterest-Style Masonry Grid**: Dynamic multi-column layout for media cards.
- **Category Filter Pills**: Filter by *UI/UX*, *Art*, *Tech*, *3D*, *Photography*, and *Design*.
- **Live Search**: Header navbar search input with real-time dropdown autocomplete.

### 👤 6. User Profile Dashboard
- **Profile Cover Banner & Avatar**: High-res cover photo, avatar with online status indicator.
- **Animated Statistics**: Dynamic counts for *Posts*, *Followers*, and *Following*.
- **Achievement Badges**: Verified user indicator and custom badges (*Top Creator '26*, *UI Design MVP*).
- **Grid / List View Switcher**: Toggle post display formats.

### ⚙️ 7. Settings & Preferences
- **Tabbed Settings Center**: *Account*, *Privacy*, *Security*, *Appearance*, *Notifications*, and *Accessibility*.

---

## 📂 Project Structure

```
connectsphere_react/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
├── src/
│   ├── index.css                 # Glassmorphism tokens & custom scrollbars
│   ├── main.jsx                  # React entry point
│   ├── App.jsx                   # Layout container & view switcher
│   ├── context/
│   │   ├── ThemeContext.jsx      # Dark/Light mode provider
│   │   └── AppContext.jsx        # Global state provider
│   ├── components/
│   │   ├── Navbar.jsx            # Top glass navbar & live search
│   │   ├── LeftSidebar.jsx       # Left navigation menu
│   │   ├── RightSidebar.jsx      # Suggested creators & trending hashtags
│   │   ├── MobileBottomNav.jsx   # Mobile navigation bar & FAB
│   │   ├── StoryBar.jsx          # Instagram-style story highlights
│   │   ├── StoryViewerModal.jsx  # Story player modal with progress bar
│   │   ├── PostCard.jsx          # Glass post card with reactions
│   │   ├── CreatePostModal.jsx   # Post creation modal
│   │   ├── Toast.jsx             # Toast notification alerts
│   │   ├── SkeletonPost.jsx      # Loading skeleton cards
│   │   └── BackgroundBlobs.jsx   # Ambient glowing animated blobs
│   ├── pages/
│   │   ├── HomeFeed.jsx          # Home feed page
│   │   ├── ExplorePage.jsx       # Masonry grid page
│   │   ├── MessagesPage.jsx      # Discord-style chat page
│   │   ├── ProfilePage.jsx       # User profile page
│   │   ├── NotificationsPage.jsx # Activity notifications page
│   │   └── SettingsPage.jsx      # Settings & preferences page
│   └── data/
│       └── mockData.js           # Rich seed data
```

---

## 🛠️ Quick Start & Local Setup

### 1. Prerequisite
Ensure [Node.js](https://nodejs.org/) (v18+) and `npm` are installed.

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open **`http://localhost:3000`** in your browser.

### 4. Build for Production
```bash
npm run build
```
Generates optimized static output files in `dist/`.

---

## 📄 License & Portfolio Notice

Distributed under the MIT License. Suitable for inclusion in developer portfolios, academic submissions, and placement showcases.
