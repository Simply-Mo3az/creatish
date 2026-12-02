import type { Video } from "./types";

export const videos: Video[] = [
  {
    id: "1",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnail: "https://www.w3schools.com/html/pic_trulli.jpg",
    caption: "Big Buck Bunny - Classic open source animation 🎬 #animation #opensource #classic",
    hashtags: ["animation", "opensource", "classic", "bigbuckbunny"],
    author: {
      id: "user1",
      username: "blender_foundation",
      displayName: "Blender Foundation",
      avatar: "https://www.blender.org/wp-content/uploads/2024/01/logo-community.png",
      verified: true,
    },
    stats: {
      likes: 125400,
      comments: 3200,
      shares: 8900,
      views: 2100000,
    },
    createdAt: "2024-01-15T10:30:00Z",
    duration: 596,
  },
  {
    id: "2",
    url: "https://www.w3schools.com/html/movie.mp4",
    thumbnail: "https://www.w3schools.com/html/img_chania.jpg",
    caption: "Beautiful nature scenes from Chania, Crete 🌊 #greece #crete #travel #nature",
    hashtags: ["greece", "crete", "travel", "nature", "beach"],
    author: {
      id: "user2",
      username: "travel_gr",
      displayName: "Travel Greece",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face",
    },
    stats: {
      likes: 89200,
      comments: 2100,
      shares: 5600,
      views: 1450000,
    },
    createdAt: "2024-01-20T14:45:00Z",
    duration: 34,
  },
  {
    id: "3",
    url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    thumbnail: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=711&fit=crop",
    caption: "Time-lapse of a blooming flower 🌸 #nature #timelapse #flowers #beautiful",
    hashtags: ["nature", "timelapse", "flowers", "beautiful", "spring"],
    author: {
      id: "user3",
      username: "nature_lens",
      displayName: "Nature Lens",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      verified: true,
    },
    stats: {
      likes: 234500,
      comments: 5600,
      shares: 12300,
      views: 3800000,
    },
    createdAt: "2024-02-01T09:15:00Z",
    duration: 120,
  },
  {
    id: "4",
    url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flying.mp4",
    thumbnail: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=400&h=711&fit=crop",
    caption: "Eagle soaring through the mountains 🦅 #wildlife #eagle #mountains #freedom",
    hashtags: ["wildlife", "eagle", "mountains", "freedom", "4k"],
    author: {
      id: "user4",
      username: "wildlife_hd",
      displayName: "Wildlife HD",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    },
    stats: {
      likes: 178900,
      comments: 4300,
      shares: 9800,
      views: 2900000,
    },
    createdAt: "2024-02-10T16:20:00Z",
    duration: 85,
  },
  {
    id: "5",
    url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/forest.mp4",
    thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=711&fit=crop",
    caption: "Peaceful forest walk - ASMR nature sounds 🌲 #forest #asmr #relaxing #nature",
    hashtags: ["forest", "asmr", "relaxing", "nature", "peaceful"],
    author: {
      id: "user5",
      username: "forest_sounds",
      displayName: "Forest Sounds",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    },
    stats: {
      likes: 95600,
      comments: 2800,
      shares: 4200,
      views: 1650000,
    },
    createdAt: "2024-02-18T11:00:00Z",
    duration: 200,
  },
];

export function getVideoById(id: string): Video | undefined {
  return videos.find((v) => v.id === id);
}

export function getNextVideoId(currentId: string): string | undefined {
  const index = videos.findIndex((v) => v.id === currentId);
  if (index === -1) return undefined;
  const nextIndex = (index + 1) % videos.length;
  return videos[nextIndex].id;
}

export function getPreviousVideoId(currentId: string): string | undefined {
  const index = videos.findIndex((v) => v.id === currentId);
  if (index === -1) return undefined;
  const prevIndex = (index - 1 + videos.length) % videos.length;
  return videos[prevIndex].id;
}

export function formatCount(count: number): string {
  if (count >= 1000000) {
    return (count / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (count >= 1000) {
    return (count / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  return count.toString();
}