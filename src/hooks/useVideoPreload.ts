"use client";

import { useEffect, useRef, useCallback } from "react";

export function useVideoPreload(videoUrls: string[]) {
  const preloadedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    videoUrls.forEach((url) => {
      if (!preloadedRef.current.has(url)) {
        const video = document.createElement("video");
        video.src = url;
        video.preload = "metadata";
        video.muted = true;
        video.load();
        preloadedRef.current.add(url);
      }
    });
  }, [videoUrls]);

  const preloadVideo = useCallback((url: string) => {
    if (!preloadedRef.current.has(url)) {
      const video = document.createElement("video");
      video.src = url;
      video.preload = "auto";
      video.muted = true;
      video.load();
      preloadedRef.current.add(url);
    }
  }, []);

  return { preloadVideo };
}