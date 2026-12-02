"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BottomNav } from "@/components/ui/BottomNav";
import { useAuth } from "@/components/providers/AuthProvider";

export default function ProfilePage() {
  const router = useRouter();
  const { user, profile, loading, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[var(--color-bg)] text-white pb-24 flex justify-center">
      <div className="w-full max-w-[480px] p-6 flex flex-col items-center justify-center text-center">
        {loading ? (
          <p className="text-sm text-[var(--color-fg-muted)]">Loading profile...</p>
        ) : user ? (
          <div className="w-full bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-2xl p-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[var(--color-accent)]/20 border border-[var(--color-accent)] mx-auto flex items-center justify-center text-xl font-bold text-[var(--color-accent)]">
              {(profile?.username || user.email || "U")[0].toUpperCase()}
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">
                @{profile?.username || "user"}
              </h1>
              <p className="text-xs text-[var(--color-fg-muted)] mt-0.5">
                {user.email}
              </p>
            </div>
            <button
              onClick={handleSignOut}
              disabled={signingOut}
              className="w-full py-2.5 rounded-xl bg-[var(--color-bg-hover)] hover:bg-[var(--color-bg-active)] border border-[var(--color-border)] text-white text-sm font-semibold transition-colors disabled:opacity-50"
            >
              {signingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        ) : (
          <div className="w-full bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-2xl p-6 space-y-4">
            <h1 className="text-lg font-bold text-white">Profile</h1>
            <p className="text-sm text-[var(--color-fg-muted)]">
              Sign in to upload videos and manage your profile.
            </p>
            <Link
              href="/login"
              className="inline-block w-full py-2.5 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-sm font-semibold transition-colors"
            >
              Sign in
            </Link>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
