export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  verified?: boolean;
}

export interface Video {
  id: string;
  url: string;
  thumbnail: string;
  caption: string;
  hashtags: string[];
  author: User;
  stats: {
    likes: number;
    comments: number;
    shares: number;
    views: number;
  };
  createdAt: string;
  duration?: number;
}

export interface Comment {
  id: string;
  videoId: string;
  author: User;
  text: string;
  likes: number;
  createdAt: string;
  replies?: Comment[];
}