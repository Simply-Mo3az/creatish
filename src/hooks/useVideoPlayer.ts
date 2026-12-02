"use client";

import { useRef, useCallback, useEffect, useState } from "react";

export function useVideoPlayer(
  videoId: string,
  isVisible: boolean,
  onPlay?: () => void,
  onPause?: () => void
) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const playTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const play = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      setIsLoading(true);
      await video.play();
      setIsPlaying(true);
      setIsLoading(false);
      setError(null);
      onPlay?.();
    } catch (err) {
      setIsLoading(false);
      setError(err instanceof Error ? err.message : "Failed to play");
    }
  }, [onPlay]);

  const pause = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    setIsPlaying(false);
    onPause?.();
  }, [onPause]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(!video.muted);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    if (isVisible && !isPlaying && !error) {
      playTimeoutRef.current = setTimeout(() => {
        play();
      }, 100);
    } else if (!isVisible && isPlaying) {
      pause();
    }

    return () => {
      if (playTimeoutRef.current) {
        clearTimeout(playTimeoutRef.current);
      }
    };
  }, [isVisible, isPlaying, error, play, pause]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      video.currentTime = 0;
      video.play().catch(() => {});
    };

    const handleError = () => {
      setError(video.error?.message || "Video playback error");
      setIsLoading(false);
    };

    const handleLoadedData = () => {
      setIsLoading(false);
    };

    video.addEventListener("ended", handleEnded);
    video.addEventListener("error", handleError);
    video.addEventListener("loadeddata", handleLoadedData);

    return () => {
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("error", handleError);
      video.removeEventListener("loadeddata", handleLoadedData);
    };
  }, []);

  return {
    videoRef,
    isPlaying,
    isMuted,
    isLoading,
    error,
    play,
    pause,
    togglePlay,
    toggleMute,
  };
}