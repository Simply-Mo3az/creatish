"use client";

import { useState } from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { VideoPlayer } from "./VideoPlayer";
import { VideoOverlay } from "./VideoOverlay";
import type { Video } from "@/lib/types";

interface VideoCardProps {
  video: Video;
  index: number;
  onProfileClick?: () => void;
  onLikeClick?: () => void;
  onCommentClick?: () => void;
  onShareClick?: () => void;
}

export function VideoCard({
  video,
  index,
  onProfileClick,
  onLikeClick,
  onCommentClick,
  onShareClick,
}: VideoCardProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.5,
    rootMargin: "0px 0px -10% 0px",
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleDoubleTap = () => {
    if (!isLiked) {
      setIsLiked(true);
      onLikeClick?.();
    }
  };

  const handleLikeToggle = () => {
    setIsLiked((prev) => !prev);
    onLikeClick?.();
  };

  return (
    <div
      ref={ref}
      className="video-card"
      data-index={index}
      data-video-id={video.id}
      role="region"
      aria-label={`Video ${index + 1} by ${video.author.displayName}`}
    >
      <VideoPlayer
        src={video.url}
        poster={video.thumbnail}
        isVisible={isIntersecting}
        autoPlay={true}
        muted={true}
        loop={true}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onDoubleTap={handleDoubleTap}
      />
      <VideoOverlay
        video={video}
        isPlaying={isPlaying}
        isLiked={isLiked}
        onProfileClick={onProfileClick}
        onLikeClick={handleLikeToggle}
        onCommentClick={onCommentClick}
        onShareClick={onShareClick}
      />
    </div>
  );
}