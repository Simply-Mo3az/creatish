"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BottomNav } from "@/components/ui/BottomNav";
import { useAuth } from "@/components/providers/AuthProvider";
import { uploadVideo } from "@/lib/uploadVideo";

const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024;
const ALLOWED_TYPES = ["video/mp4", "video/quicktime"];

export default function UploadPage() {
  const router = useRouter();
  const { user, profile, loading: authLoading } = useAuth();

  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    setSuccess(false);
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (!ALLOWED_TYPES.includes(selected.type)) {
      setError("Please select an MP4 or MOV (QuickTime) video file.");
      setFile(null);
      setPreviewUrl(null);
      return;
    }

    if (selected.size > MAX_FILE_SIZE_BYTES) {
      setError("File is too large. Maximum allowed size is 50MB.");
      setFile(null);
      setPreviewUrl(null);
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !user) return;

    setError(null);
    setSuccess(false);
    setUploading(true);
    setProgress(5);

    try {
      const username = profile?.username || user.email?.split("@")[0] || "user";
      await uploadVideo({
        file,
        caption,
        userId: user.id,
        username,
        onProgress: setProgress,
      });

      setSuccess(true);
      router.push("/");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[var(--color-bg)] text-white pb-24 flex justify-center">
      <div className="w-full max-w-[480px] p-5">
        <h1 className="text-xl font-bold mb-1">Upload Video</h1>
        <p className="text-xs text-[var(--color-fg-muted)] mb-5">
          MP4 or MOV up to 50MB
        </p>

        {authLoading ? (
          <p className="text-sm text-[var(--color-fg-muted)]">Checking session...</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block w-full cursor-pointer rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-5 text-center hover:border-[var(--color-accent)] transition-colors">
              <input
                type="file"
                accept="video/mp4,video/quicktime"
                onChange={handleFileChange}
                disabled={uploading}
                className="hidden"
              />
              <span className="text-sm font-medium text-white block">
                {file ? file.name : "Tap to choose a video"}
              </span>
              <span className="text-xs text-[var(--color-fg-muted)] mt-1 block">
                {file
                  ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
                  : "video/mp4 or video/quicktime"}
              </span>
            </label>

            {previewUrl && (
              <div className="rounded-2xl overflow-hidden bg-black border border-[var(--color-border)] aspect-[9/16] max-h-[320px] mx-auto">
                <video
                  src={previewUrl}
                  controls
                  playsInline
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[var(--color-fg-muted)] mb-1.5">
                Caption
              </label>
              <textarea
                rows={3}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                disabled={uploading}
                placeholder="Write a caption... #fyp"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-white text-sm focus:outline-none focus:border-[var(--color-accent)] resize-none"
              />
            </div>

            {uploading && (
              <div className="space-y-1.5">
                <div className="w-full h-2 rounded-full bg-[var(--color-bg-elevated)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--color-accent)] transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-[var(--color-fg-muted)] text-right">
                  Uploading... {progress}%
                </p>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-[var(--color-error)]/15 border border-[var(--color-error)]/40 text-xs text-[var(--color-error)]">
                {error}
              </div>
            )}

            {success && (
              <div className="p-3 rounded-xl bg-[var(--color-success)]/15 border border-[var(--color-success)]/40 text-xs text-[var(--color-success)]">
                Video uploaded! Redirecting to feed...
              </div>
            )}

            <button
              type="submit"
              disabled={!file || uploading}
              className="w-full py-3 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white font-semibold text-sm transition-all disabled:opacity-50 disabled:pointer-events-none"
            >
              {uploading ? "Uploading..." : "Post Video"}
            </button>
          </form>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
