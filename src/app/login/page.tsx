"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  isUsernameAvailable,
  signInWithEmail,
  signUpWithEmail,
  validateUsername,
} from "@/lib/auth";
import { useAuth } from "@/components/providers/AuthProvider";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/";
  const { refreshAuth } = useAuth();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleMode = () => {
    setMode((prev) => (prev === "signin" ? "signup" : "signin"));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === "signin") {
        await signInWithEmail(email.trim(), password);
      } else {
        const trimmedUsername = username.trim();
        const usernameErr = validateUsername(trimmedUsername);
        if (usernameErr) {
          throw new Error(usernameErr);
        }
        const available = await isUsernameAvailable(trimmedUsername);
        if (!available) {
          throw new Error("That username is taken");
        }
        await signUpWithEmail(email.trim(), password, trimmedUsername);
      }

      await refreshAuth();
      router.push(nextPath);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[var(--color-bg)] text-[var(--color-fg)] flex items-center justify-center p-4">
      <div className="w-full max-w-[400px] bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-2xl p-6 shadow-xl">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-white">
            {mode === "signin" ? "Sign in" : "Create account"}
          </h1>
          <p className="text-sm text-[var(--color-fg-muted)] mt-1">
            {mode === "signin"
              ? "Welcome back to the feed"
              : "Pick a username to start posting"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label className="block text-xs font-medium text-[var(--color-fg-muted)] mb-1.5">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="your_username"
                autoComplete="username"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-white text-sm focus:outline-none focus:border-[var(--color-accent)]"
              />
              <p className="text-[11px] text-[var(--color-fg-subtle)] mt-1">
                3–20 characters, letters, numbers, and underscores only.
              </p>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[var(--color-fg-muted)] mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-white text-sm focus:outline-none focus:border-[var(--color-accent)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--color-fg-muted)] mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-white text-sm focus:outline-none focus:border-[var(--color-accent)]"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-[var(--color-error)]/15 border border-[var(--color-error)]/40 text-xs text-[var(--color-error)]">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] active:scale-[0.99] text-white font-semibold text-sm transition-all disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading
              ? mode === "signin"
                ? "Signing in..."
                : "Creating account..."
              : mode === "signin"
              ? "Sign in"
              : "Create account"}
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-[var(--color-fg-muted)]">
          {mode === "signin" ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            onClick={toggleMode}
            className="text-[var(--color-accent)] font-semibold hover:underline"
          >
            {mode === "signin" ? "Create account" : "Sign in"}
          </button>
        </div>

        <div className="mt-4 text-center">
          <Link
            href="/"
            className="text-xs text-[var(--color-fg-subtle)] hover:text-white transition-colors"
          >
            Back to Feed
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[100dvh] w-full bg-[var(--color-bg)] flex items-center justify-center text-white text-sm">
          Loading...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
