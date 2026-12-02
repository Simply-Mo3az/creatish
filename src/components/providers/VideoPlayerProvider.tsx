"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface VideoPlayerContextType {
  playingVideoId: string | null;
  setPlayingVideoId: (id: string | null) => void;
  pausedVideoIds: Set<string>;
  togglePause: (id: string) => void;
  mutedVideoIds: Set<string>;
  toggleMute: (id: string) => void;
}

const VideoPlayerContext = createContext<VideoPlayerContextType | undefined>(undefined);

export function VideoPlayerProvider({ children }: { children: ReactNode }) {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [pausedVideoIds, setPausedVideoIds] = useState<Set<string>>(new Set());
  const [mutedVideoIds, setMutedVideoIds] = useState<Set<string>>(new Set());

  const togglePause = useCallback((id: string) => {
    setPausedVideoIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const toggleMute = useCallback((id: string) => {
    setMutedVideoIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return (
    <VideoPlayerContext.Provider
      value={{
        playingVideoId,
        setPlayingVideoId,
        pausedVideoIds,
        togglePause,
        mutedVideoIds,
        toggleMute,
      }}
    >
      {children}
    </VideoPlayerContext.Provider>
  );
}

export function useVideoPlayerContext() {
  const context = useContext(VideoPlayerContext);
  if (!context) {
    throw new Error("useVideoPlayerContext must be used within a VideoPlayerProvider");
  }
  return context;
}