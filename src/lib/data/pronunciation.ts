import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { invalidate, swr } from "@/lib/swr";

const AUDIO_BUCKET = "pronunciation-audio";

/** Sube el audio grabado a Storage, en una carpeta propia del usuario, y
 * devuelve la ruta guardada (no la URL: el bucket es privado). */
export async function uploadPronunciationAudio(userId: string, blob: Blob) {
  const supabase = getSupabaseBrowserClient();
  // iOS records MP4, Chrome/Firefox WebM: keep the real format so it plays back.
  const type = blob.type.split(";")[0] || "audio/webm";
  const ext = type.includes("mp4") ? "mp4" : type.includes("ogg") ? "ogg" : "webm";
  const path = `${userId}/${Date.now()}.${ext}`;
  const { error } = await supabase.storage
    .from(AUDIO_BUCKET)
    .upload(path, blob, { contentType: type });
  if (error) throw error;
  return path;
}

/** URL temporal para reproducir un audio guardado (el bucket no es público). */
export async function getPronunciationAudioUrl(path: string) {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase.storage
    .from(AUDIO_BUCKET)
    .createSignedUrl(path, 60 * 10);
  if (error) throw error;
  return data.signedUrl;
}

export async function savePronunciationAttempt(
  userId: string,
  phrase: string,
  transcript: string | null,
  isMatch: boolean | null,
  audioPath: string | null = null
) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("pronunciation_attempts").insert({
    user_id: userId,
    phrase,
    transcript,
    is_match: isMatch,
    audio_path: audioPath,
  });
  if (error) throw error;
  invalidate("attempts:");
}

export function getRecentPronunciationAttempts(userId: string) {
  return swr(`attempts:${userId}`, () => fetchAttempts(userId));
}

async function fetchAttempts(userId: string) {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("pronunciation_attempts")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(30);
  if (error) throw error;
  return data ?? [];
}
