export const CURRENT_USER = {
  id: "u1",
  username: "john_doe",
  name: "John Doe",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
  cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80",
  bio: "Senior Full Stack Architect & Tech Enthusiast. Passionate about Apple-grade UX, WebGL & Framer Motion animations 🚀",
  location: "San Francisco, CA",
  website: "https://connectsphere.dev",
  verified: true,
  followersCount: 14820,
  followingCount: 492,
  postsCount: 128,
  achievements: ["Top Creator '26", "UI Design MVP", "Early Pioneer"],
  skills: ["React", "Tailwind CSS", "TypeScript", "Python", "Framer Motion"],
  privacy: "public"
};

export const USERS = [
  CURRENT_USER,
  {
    id: "u2",
    username: "sarah_connor",
    name: "Sarah Connor",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80",
    cover: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1200&auto=format&fit=crop&q=80",
    bio: "Lead Product Designer @DesignSphere. Crafting frosted glass UI systems & micro-interactions ✨",
    location: "London, UK",
    website: "https://sarahdesign.co",
    verified: true,
    followersCount: 32400,
    followingCount: 310,
    postsCount: 245,
    isFollowing: true,
    isOnline: true
  },
  {
    id: "u3",
    username: "alex_rivera",
    name: "Alex Rivera",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    cover: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80",
    bio: "AI Engineer & Open Source Contributor. Building neural network visualization tools 🧠💻",
    location: "Toronto, Canada",
    website: "https://alexrivera.ai",
    verified: true,
    followersCount: 8920,
    followingCount: 180,
    postsCount: 94,
    isFollowing: false,
    isOnline: true
  },
  {
    id: "u4",
    username: "emily_watson",
    name: "Emily Watson",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80",
    cover: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&auto=format&fit=crop&q=80",
    bio: "Digital Artist & 3D Environment Designer. Exploring cyberpunk aesthetics and generative art 🎨",
    location: "Berlin, Germany",
    website: "https://emilywatson.art",
    verified: false,
    followersCount: 15400,
    followingCount: 520,
    postsCount: 312,
    isFollowing: true,
    isOnline: false
  }
];

export const INITIAL_POSTS = [
  {
    id: "p1",
    author: USERS[1], // Sarah Connor
    content: "✨ Just launched our new **Glassmorphism Design System** for ConnectSphere! Loving how frosted cards and ambient gradients feel together. What do you think of this aesthetic? 🚀 #UI #Glassmorphism #WebDesign #React",
    media: [
      { type: "image", url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80" },
      { type: "image", url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1000&auto=format&fit=crop&q=80" }
    ],
    likesCount: 1420,
    commentsCount: 84,
    isLiked: true,
    isSaved: false,
    isPinned: true,
    timestamp: "2 hours ago",
    location: "London, UK",
    userReaction: "love",
    comments: [
      {
        id: "c1",
        author: USERS[0],
        content: "This looks absolutely breathtaking Sarah! The blur and shadow depth are perfection 👏",
        timestamp: "1 hour ago",
        likesCount: 18,
        replies: [
          {
            id: "r1",
            author: USERS[1],
            content: "Thanks John! Tailwind CSS backdrop-blur utilities made it super smooth ✨",
            timestamp: "45 mins ago",
            likesCount: 8
          }
        ]
      }
    ]
  },
  {
    id: "p2",
    author: USERS[2], // Alex Rivera
    content: "🚀 Training our latest multi-modal transformer model today on 8x H100 GPUs! Real-time latency dropped to 45ms. Clean code + optimized CUDA kernel = pure speed 🔥 #AI #MachineLearning #Python #Tech",
    media: [
      { type: "image", url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&auto=format&fit=crop&q=80" }
    ],
    likesCount: 890,
    commentsCount: 32,
    isLiked: false,
    isSaved: true,
    isPinned: false,
    timestamp: "4 hours ago",
    location: "Toronto, Canada",
    comments: []
  },
  {
    id: "p3",
    author: USERS[3], // Emily Watson
    content: "Sunset vibes in Berlin 🌅 Working on a new series of 3D generative glass sculptures. Here is a sneak peek preview rendering!",
    media: [
      { type: "image", url: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1000&auto=format&fit=crop&q=80" }
    ],
    likesCount: 2310,
    commentsCount: 112,
    isLiked: true,
    isSaved: false,
    isPinned: false,
    timestamp: "6 hours ago",
    location: "Berlin, Germany",
    comments: []
  }
];

export const STORIES = [
  {
    id: "s1",
    user: USERS[0],
    media: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80",
    caption: "Morning coffee ☕ + productive coding session!",
    timestamp: "30 mins ago",
    isViewed: false
  },
  {
    id: "s2",
    user: USERS[1],
    media: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&auto=format&fit=crop&q=80",
    caption: "Design critique session starting now! 🎨",
    timestamp: "2 hours ago",
    isViewed: false
  },
  {
    id: "s3",
    user: USERS[2],
    media: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
    caption: "GPU cluster running at 100% load 🔥",
    timestamp: "3 hours ago",
    isViewed: true
  },
  {
    id: "s4",
    user: USERS[3],
    media: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop&q=80",
    caption: "New 3D artwork coming soon ✨",
    timestamp: "5 hours ago",
    isViewed: true
  }
];

export const CHAT_CONVERSATIONS = [
  {
    id: "conv1",
    user: USERS[1], // Sarah Connor
    unreadCount: 2,
    lastMessage: {
      text: "Hey John! Check out the updated glass design components ✨",
      timestamp: "10:42 AM",
      isSelf: false
    },
    messages: [
      { id: "m1", senderId: "u2", text: "Hey John! How is the ConnectSphere React frontend coming along?", timestamp: "10:30 AM" },
      { id: "m2", senderId: "u1", text: "Hey Sarah! It looks incredible. Framer motion animations and glass cards feel super fast!", timestamp: "10:35 AM" },
      { id: "m3", senderId: "u2", text: "Hey John! Check out the updated glass design components ✨", timestamp: "10:42 AM" }
    ]
  },
  {
    id: "conv2",
    user: USERS[2], // Alex Rivera
    unreadCount: 0,
    lastMessage: {
      text: "Let me know when you want to benchmark the API response speeds!",
      timestamp: "Yesterday",
      isSelf: false
    },
    messages: [
      { id: "m10", senderId: "u3", text: "Let me know when you want to benchmark the API response speeds!", timestamp: "Yesterday" }
    ]
  }
];

export const NOTIFICATIONS = [
  {
    id: "n1",
    user: USERS[1],
    type: "like",
    text: "reacted ❤️ Love to your post 'Building ConnectSphere Ultra'",
    timestamp: "10 mins ago",
    isRead: false
  },
  {
    id: "n2",
    user: USERS[2],
    type: "comment",
    text: "commented on your photo: 'Clean code & gorgeous UI!'",
    timestamp: "1 hour ago",
    isRead: false
  },
  {
    id: "n3",
    user: USERS[3],
    type: "follow",
    text: "started following you.",
    timestamp: "3 hours ago",
    isRead: true
  }
];

export const TRENDING_HASHTAGS = [
  { name: "Glassmorphism", postsCount: "42.5K" },
  { name: "React2026", postsCount: "28.1K" },
  { name: "TailwindCSS", postsCount: "19.4K" },
  { name: "FramerMotion", postsCount: "14.2K" },
  { name: "WebDesign", postsCount: "9.8K" }
];

export const EXPLORE_MASONRY = [
  { id: "e1", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80", title: "Glass Gradients", likes: "2.4K", category: "UI/UX" },
  { id: "e2", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&auto=format&fit=crop&q=80", title: "Cyber Neon Lights", likes: "1.8K", category: "Art" },
  { id: "e3", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80", title: "Hardware Workstation", likes: "3.1K", category: "Tech" },
  { id: "e4", image: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=600&auto=format&fit=crop&q=80", title: "Abstract Wave Form", likes: "4.2K", category: "3D" },
  { id: "e5", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80", title: "Portrait Concept", likes: "1.5K", category: "Photography" },
  { id: "e6", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80", title: "Minimal Architecture", likes: "2.9K", category: "Design" }
];
