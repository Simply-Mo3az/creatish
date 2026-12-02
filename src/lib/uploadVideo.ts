import { createClient } from "@/lib/supabase/client";

export interface UploadVideoParams {
  file: File;
  caption: string;
  userId: string;
  username: string;
  onProgress?: (percent: number) => void;
}

export async function uploadVideo({
  file,
  caption,
  userId,
  username,
  onProgress,
}: UploadVideoParams) {
  const supabase = createClient();
  const ext = file.name.split(".").pop()?.toLowerCase() || "mp4";
  const filePath = `${userId}/${Date.now()}.${ext}`;

  onProgress?.(15);

  const { error: uploadError } = await supabase.storage
    .from("videos")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  onProgress?.(75);

  const {
    data: { publicUrl },
  } = supabase.storage.from("videos").getPublicUrl(filePath);

  const { error: insertError } = await supabase.from("videos").insert({
    user_id: userId,
    username,
    caption: caption.trim(),
    video_url: publicUrl,
  });

  if (insertError) {
    throw new Error(insertError.message);
  }

  onProgress?.(100);
  return publicUrl;
}
