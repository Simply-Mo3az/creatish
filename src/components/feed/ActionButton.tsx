"use client";

import { useState, useRef, useEffect } from "react";
import { formatCount } from "@/lib/videos";

interface ActionButtonProps {
  icon: React.ReactNode;
  count: number;
  label?: string;
  onClick?: () => void;
  active?: boolean;
  activeIcon?: React.ReactNode;
  className?: string;
  "aria-label"?: string;
}

export function ActionButton({
  icon,
  count,
  label,
  onClick,
  active = false,
  activeIcon,
  className = "",
  "aria-label": ariaLabel,
}: ActionButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [displayCount, setDisplayCount] = useState(count);
  const [isHovered, setIsHovered] = useState(false);
  const countRef = useRef(count);
  const animationRef = useRef<number>();

  useEffect(() => {
    countRef.current = count;
    setDisplayCount(count);
  }, [count]);

  const handleClick = () => {
    if (isAnimating) return;

    setIsAnimating(true);
    animationRef.current = requestAnimationFrame(() => {
      setDisplayCount((prev) => prev + 1);
    });

    setTimeout(() => {
      setIsAnimating(false);
    }, 300);

    onClick?.();
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  const IconComponent = active && activeIcon ? activeIcon : icon;

  return (
    <button
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`action-button relative ${className}`}
      aria-label={ariaLabel || label}
      aria-pressed={active}
    >
      <span
        className={`icon flex items-center justify-center transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isAnimating ? "animate-scale-pop" : ""
        } ${active ? "text-[var(--color-accent)] fill-[var(--color-accent)]" : "text-white"} ${
          isHovered && !active ? "text-white/90" : ""
        }`}
      >
        {IconComponent}
      </span>
      {count > 0 && (
        <span className={`text-[11px] leading-none font-medium tabular-nums whitespace-nowrap text-center text-shadow transition-colors duration-200 ${
          active ? "text-[var(--color-accent)]" : "text-white/90"
        }`}>
          {formatCount(displayCount)}
        </span>
      )}
    </button>
  );
}