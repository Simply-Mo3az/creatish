"use client";

import { useState } from "react";
import { formatCount } from "@/lib/videos";
import { ActionButton } from "./ActionButton";
import type { Video } from "@/lib/types";

interface VideoOverlayProps {
  video: Video;
  isPlaying?: boolean;
  isLiked?: boolean;
  onProfileClick?: () => void;
  onLikeClick?: () => void;
  onCommentClick?: () => void;
  onShareClick?: () => void;
}

const HeartIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const HeartFilledIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="icon">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const CommentIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const ShareIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

const MusicIcon = ({ spinning = false }: { spinning?: boolean }) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`icon ${spinning ? "animate-spin-slow" : ""}`}
  >
    <circle cx="12" cy="12" r="10" />
    <polygon points="10 8 16 12 10 16 10 8" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const ProfilePlaceholder = ({ className = "" }: { className?: string }) => (
  <div className={`text-[var(--color-fg-muted)] ${className}`} style={{ width: 40, height: 40 }}>
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M12 12v8" />
      <path d="M8 20a4 4 0 0 0 8 0" />
    </svg>
  </div>
);

const VerifiedIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[var(--color-accent)] flex-shrink-0" aria-label="Verified">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.41 15.59L8 13.41l-2.83 2.83-1.42-1.42 4.24-4.24L8 7.17l1.41 1.41 2.59-2.58 1.42 1.42L12.17 15l2.83 2.83-1.41 1.42-4.24-4.24L15.59 17l-1.41 1.41-2.59-2.58z"/>
  </svg>
);

export function VideoOverlay({
  video,
  isPlaying = false,
  isLiked = false,
  onProfileClick,
  onLikeClick,
  onCommentClick,
  onShareClick,
}: VideoOverlayProps) {
  const { author, stats, caption, hashtags } = video;
  const [isExpanded, setIsExpanded] = useState(false);

  // Strip inline #hashtags from caption so they are only rendered once below
  const cleanCaption = caption.replace(/#\w+/g, "").replace(/\s+/g, " ").trim();
  const soundLabel = `Original sound - ${author.displayName}`;

  return (
    <div className="absolute bottom-0 left-0 right-0 pt-24 pb-24 px-4 bg-gradient-to-t from-black/70 via-black/35 to-transparent pointer-events-none animate-fade-in">
      <div className="flex items-end justify-between gap-3 pointer-events-auto">
        {/* Left side: Profile + Caption */}
        <div className="flex-1 min-w-0">
          {/* Profile Row */}
          <div className="flex items-center gap-2.5 mb-3 min-w-0">
            <button
              onClick={onProfileClick}
              className="relative w-11 h-11 rounded-full overflow-hidden border border-white/80 flex-shrink-0 bg-[var(--color-bg-elevated)]"
              aria-label={`View ${author.displayName}'s profile`}
            >
              {author.avatar ? (
                <img
                  src={author.avatar}
                  alt={author.displayName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <ProfilePlaceholder className="w-full h-full" />
              )}
            </button>
            <div className="min-w-0 flex-1">
              <button
                onClick={onProfileClick}
                className="flex items-center gap-1.5 text-white font-semibold text-sm text-shadow max-w-full hover:text-[var(--color-accent)] transition-colors duration-200"
                aria-label={`View ${author.displayName}'s profile`}
              >
                <span className="truncate">{author.displayName}</span>
                {author.verified && <VerifiedIcon />}
              </button>
              <p className="text-white/75 text-xs text-shadow truncate">@{author.username}</p>
            </div>
            <button className="px-4 py-1.5 bg-[var(--color-accent)] text-white font-semibold rounded-full text-xs whitespace-nowrap flex-shrink-0 hover:bg-[var(--color-accent-hover)] active:bg-[var(--color-accent-active)] active:scale-[0.98] transition-all duration-200">
              Follow
            </button>
          </div>
          
          {/* Caption */}
          {cleanCaption && (
            <div className="mb-2">
              <p className={`text-white text-sm leading-snug text-shadow ${isExpanded ? "" : "line-clamp-2"}`}>
                {cleanCaption}
              </p>
              {cleanCaption.length > 65 && (
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  className="text-white/75 text-xs font-medium mt-0.5 hover:text-white"
                >
                  {isExpanded ? "less" : "more"}
                </button>
              )}
            </div>
          )}
          
          {/* Hashtags */}
          {hashtags.length > 0 && (
            <div className="flex flex-wrap gap-x-2 gap-y-1 mb-2.5">
              {hashtags.slice(0, 5).map((tag, i) => (
                <span
                  key={i}
                  className="text-[var(--color-accent)] text-xs font-medium text-shadow hover:text-[var(--color-accent-hover)] hover:underline cursor-pointer transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Music/Audio Marquee */}
          <div className="flex items-center gap-2 text-white/85 text-xs text-shadow overflow-hidden max-w-[240px]">
            <span className="flex-shrink-0">
              <MusicIcon spinning={false} />
            </span>
            <div className="overflow-hidden flex-1">
              <div className="animate-marquee">
                <span className="pr-8">{soundLabel}</span>
                <span className="pr-8" aria-hidden="true">{soundLabel}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side: Action Buttons */}
        <div className="flex flex-col items-center justify-end gap-5 flex-shrink-0 pointer-events-auto">
          <ActionButton
            icon={<HeartIcon />}
            activeIcon={<HeartFilledIcon />}
            active={isLiked}
            count={stats.likes + (isLiked ? 1 : 0)}
            label="Like"
            onClick={onLikeClick}
            aria-label={`Like this video, ${formatCount(stats.likes)} likes`}
          />
          <ActionButton
            icon={<CommentIcon />}
            count={stats.comments}
            label="Comment"
            onClick={onCommentClick}
            aria-label={`View comments, ${formatCount(stats.comments)} comments`}
          />
          <ActionButton
            icon={<ShareIcon />}
            count={stats.shares}
            label="Share"
            onClick={onShareClick}
            aria-label={`Share this video, ${formatCount(stats.shares)} shares`}
          />
          <button
            className="action-button relative w-11 h-11 rounded-full bg-[var(--color-bg-elevated)]/80 border border-white/25 flex items-center justify-center backdrop-blur-xl text-white"
            aria-label="Music"
          >
            <MusicIcon spinning={isPlaying} />
          </button>
        </div>
      </div>
    </div>
  );
}