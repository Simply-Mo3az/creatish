"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { VideoCard } from "./VideoCard";
import { videos as fallbackVideos } from "@/lib/videos";
import { fetchFeedVideos } from "@/lib/videoRepository";
import type { Video } from "@/lib/types";

interface VideoFeedProps {
  initialVideoIndex?: number;
}

export function VideoFeed({ initialVideoIndex = 0 }: VideoFeedProps) {
  const [isEntered, setIsEntered] = useState(false);
  const [feedVideos, setFeedVideos] = useState<Video[]>(fallbackVideos);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsEntered(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let active = true;
    fetchFeedVideos().then((data) => {
      if (active) setFeedVideos(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleProfileClick = useCallback((video: Video) => {
    console.log("Profile clicked:", video.author.username);
  }, []);

  const handleLikeClick = useCallback((video: Video) => {
    console.log("Like clicked:", video.id);
  }, []);

  const handleCommentClick = useCallback((video: Video) => {
    console.log("Comment clicked:", video.id);
  }, []);

  const handleShareClick = useCallback((video: Video) => {
    console.log("Share clicked:", video.id);
    if (navigator.share) {
      navigator.share({
        title: video.caption,
        text: video.caption,
        url: window.location.href,
      }).catch(() => {});
    }
  }, []);

  return (
    <div
      ref={feedRef}
      className={`scroll-snap-feed ${isEntered ? "entered" : ""}`}
      role="feed"
      aria-label="Video feed"
      data-enter
    >
      {feedVideos.map((video, index) => (
        <VideoCard
          key={video.id}
          video={video}
          index={index}
          onProfileClick={() => handleProfileClick(video)}
          onLikeClick={() => handleLikeClick(video)}
          onCommentClick={() => handleCommentClick(video)}
          onShareClick={() => handleShareClick(video)}
        />
      ))}
    </div>
  );
}