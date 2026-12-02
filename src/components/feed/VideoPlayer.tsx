"use client";

import { useRef, useEffect, useState } from "react";

interface VideoPlayerProps {
  src: string;
  poster?: string;
  isVisible: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  onPlay?: () => void;
  onPause?: () => void;
  onEnded?: () => void;
  onError?: (error: Error) => void;
  onDoubleTap?: () => void;
  className?: string;
}

interface HeartBurst {
  id: number;
  x: number;
  y: number;
}

export function VideoPlayer({
  src,
  poster,
  isVisible,
  autoPlay = true,
  muted = true,
  loop = true,
  onPlay,
  onPause,
  onEnded,
  onError,
  onDoubleTap,
  className = "",
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [tapFeedback, setTapFeedback] = useState<"play" | "pause" | null>(null);
  const [heartBursts, setHeartBursts] = useState<HeartBurst[]>([]);
  const playAttemptedRef = useRef(false);
  const lastTapRef = useRef<number>(0);
  const singleTapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = muted;
    video.loop = loop;
    video.preload = "metadata";

    const handleLoadedData = () => {
      setIsLoading(false);
    };

    const handleError = () => {
      const err = video.error ? new Error(video.error.message) : new Error("Video playback error");
      setError(err.message);
      setIsLoading(false);
      onError?.(err);
    };

    const handlePlay = () => {
      onPlay?.();
    };

    const handlePause = () => {
      onPause?.();
    };

    const handleEnded = () => {
      onEnded?.();
    };

    const handleTimeUpdate = () => {
      if (video.duration > 0) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("error", handleError);
    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("ended", handleEnded);
    video.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("error", handleError);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [muted, loop, onPlay, onPause, onEnded, onError]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isVisible && autoPlay && !playAttemptedRef.current) {
      playAttemptedRef.current = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay was prevented, user interaction needed
          playAttemptedRef.current = false;
        });
      }
    } else if (!isVisible && !video.paused) {
      video.pause();
    }
  }, [isVisible, autoPlay]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setTapFeedback("play");
    } else {
      video.pause();
      setTapFeedback("pause");
    }

    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => {
      setTapFeedback(null);
    }, 550);
  };

  const handleTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = Date.now();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (now - lastTapRef.current < 260) {
      if (singleTapTimerRef.current) {
        clearTimeout(singleTapTimerRef.current);
        singleTapTimerRef.current = null;
      }
      lastTapRef.current = 0;
      const burstId = now;
      setHeartBursts((prev) => [...prev, { id: burstId, x, y }]);
      setTimeout(() => {
        setHeartBursts((prev) => prev.filter((b) => b.id !== burstId));
      }, 750);
      onDoubleTap?.();
    } else {
      lastTapRef.current = now;
      singleTapTimerRef.current = setTimeout(() => {
        togglePlay();
        singleTapTimerRef.current = null;
      }, 260);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
  };

  if (error) {
    return (
      <div className={`video-element ${className} flex items-center justify-center bg-tiktok-gray-900`}>
        <div className="text-center p-4 text-tiktok-gray-400">
          <p>Unable to play video</p>
          <p className="text-xs mt-1">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full" onClick={handleTap}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        className={`video-element ${className}`}
        playsInline
      />

      {/* Thin top playback progress bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/20 z-20 pointer-events-none">
        <div
          className="h-full bg-[var(--color-accent)] transition-[width] duration-150 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Tap Play/Pause feedback icon */}
      {tapFeedback && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white">
            {tapFeedback === "play" ? (
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
            ) : (
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            )}
          </div>
        </div>
      )}

      {/* Double-tap heart burst */}
      {heartBursts.map((burst) => (
        <div
          key={burst.id}
          className="absolute pointer-events-none z-30 text-[var(--color-accent)] animate-heart-burst drop-shadow-lg"
          style={{ left: burst.x, top: burst.y }}
        >
          <svg width="76" height="76" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}
    </div>
  );
}