"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { classNames } from "@/lib/utils";

const HomeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const HomeIconFilled = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
  </svg>
);

const UploadIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const UploadIconFilled = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z" />
  </svg>
);

const ProfileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const ProfileIconFilled = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
  </svg>
);

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  activeIcon: React.ReactNode;
}

const navItems: NavItem[] = [
  { href: "/", label: "Feed", icon: <HomeIcon />, activeIcon: <HomeIconFilled /> },
  { href: "/upload", label: "Create", icon: <UploadIcon />, activeIcon: <UploadIconFilled /> },
  { href: "/profile", label: "Profile", icon: <ProfileIcon />, activeIcon: <ProfileIconFilled /> },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--color-bg)]/85 backdrop-blur-xl border-t border-[var(--color-border)] pb-[env(safe-area-inset-bottom)]"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-[480px] mx-auto flex items-center justify-around h-16 md:h-14">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const isCreate = item.href === "/upload";

          if (isCreate) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex items-center justify-center w-12 h-9 rounded-xl bg-[var(--color-accent)] text-white shadow-md hover:bg-[var(--color-accent-hover)] active:scale-95 transition-all duration-200"
                aria-current={isActive ? "page" : undefined}
                aria-label={item.label}
              >
                {isActive ? item.activeIcon : item.icon}
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={classNames(
                "relative flex flex-col items-center justify-center gap-1 px-4 py-1.5 transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
                isActive ? "text-[var(--color-accent)]" : "text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
              )}
              aria-current={isActive ? "page" : undefined}
              aria-label={item.label}
            >
              <span className="transition-all duration-200">
                {isActive ? item.activeIcon : item.icon}
              </span>
              <span className={classNames("text-[11px] font-medium leading-none", isActive && "text-[var(--color-accent)]")}>
                {item.label}
              </span>
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-[var(--color-accent)]" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}