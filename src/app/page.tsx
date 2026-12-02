"use client";

import { VideoPlayerProvider } from "@/components/providers/VideoPlayerProvider";
import { VideoFeed } from "@/components/feed/VideoFeed";
import { BottomNav } from "@/components/ui/BottomNav";

export default function FeedPage() {
  return (
    <VideoPlayerProvider>
      <div className="min-h-[100dvh] w-full bg-[var(--color-bg)] flex justify-center" data-type="software" data-page-type="software" data-site-kind="software">
        <div className="relative w-full max-w-[480px] h-[100dvh]">
          <VideoFeed />
        </div>
        <BottomNav />
      </div>
    </VideoPlayerProvider>
  );
}