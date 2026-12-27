import { NextResponse } from "next/server";
import { toFile } from "openai";
import { rateLimit, requireUser } from "@/lib/api-auth";
import { formatAIError, getAIClient, getAIProvider } from "@/lib/ai";

/** About a minute of compressed speech; recordings are capped at 20 s. */
const MAX_BYTES = 3 * 1024 * 1024;

const EXTENSIONS: Record<string, string> = {
  "audio/mp4": "mp4",
  "audio/x-m4a": "m4a",
  "audio/aac": "m4a",
  "audio/webm": "webm",
  "audio/ogg": "ogg",
  "audio/mpeg": "mp3",
  "audio/wav": "wav",
};

/**
 * Speech to text for every recording in the app (German). The browser's own
 * SpeechRecognition is not used: on iOS Safari it only works once per tab and
 * fights MediaRecorder for the microphone, so the app records audio and
 * transcribes it here instead.
 */
export async function POST(req: Request) {
  const auth = await requireUser(req);
  if (auth instanceof NextResponse) return auth;

  const provider = getAIProvider();
  if (!provider) {
    return NextResponse.json({ error: "El reconocimiento de voz no está configurado." }, { status: 500 });
  }
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES) {
    return NextResponse.json({ error: "La grabación es demasiado larga." }, { status: 413 });
  }

  let audio: File;
  try {
    const form = await req.formData();
    const value = form.get("audio");
    if (!(value instanceof File) || value.size === 0) throw new Error();
    audio = value;
  } catch {
    return NextResponse.json({ error: "No llegó ningún audio." }, { status: 400 });
  }
  if (audio.size > MAX_BYTES) {
    return NextResponse.json({ error: "La grabación es demasiado larga." }, { status: 413 });
  }

  const limited = await rateLimit(auth.user.id, "transcribe", 150, 60);
  if (limited) return limited;

  // The provider detects the format from the file extension.
  const ext = EXTENSIONS[audio.type.split(";")[0].trim()] ?? "webm";
  try {
    const result = await getAIClient().audio.transcriptions.create({
      file: await toFile(await audio.arrayBuffer(), `audio.${ext}`),
      model: provider === "groq" ? "whisper-large-v3-turbo" : "whisper-1",
      language: "de",
    });
    return NextResponse.json({ text: result.text.trim() });
  } catch (err) {
    return NextResponse.json({ error: formatAIError(err) }, { status: 502 });
  }
}
