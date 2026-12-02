import { createClient } from "@/lib/supabase/client";
import { videos as fallbackVideos } from "@/lib/videos";
import type { Video } from "@/lib/types";

interface VideoRow {
  id: string;
  user_id: string;
  username: string;
  caption: string;
  video_url: string;
  likes: number;
  created_at: string;
}

function mapRowToVideo(row: VideoRow): Video {
  const hashtags = (row.caption.match(/#(\w+)/g) || []).map((t) => t.slice(1));

  return {
    id: row.id,
    url: row.video_url,
    thumbnail: "",
    caption: row.caption,
    hashtags,
    author: {
      id: row.user_id,
      username: row.username,
      displayName: row.username,
      avatar: "",
    },
    stats: {
      likes: row.likes ?? 0,
      comments: 0,
      shares: 0,
      views: 0,
    },
    createdAt: row.created_at,
    duration: 0,
  };
}

export async function fetchFeedVideos(): Promise<Video[]> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("videos")
      .select("id, user_id, username, caption, video_url, likes, created_at")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return fallbackVideos;
    }

    return data.map(mapRowToVideo);
  } catch {
    return fallbackVideos;
  }
}
