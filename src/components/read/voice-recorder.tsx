import { Mic, Square, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

type Status = "idle" | "recording" | "ready" | "denied";

export function VoiceRecorder() {
  const recRef = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const urlRef = useRef<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      recRef.current?.stream.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : MediaRecorder.isTypeSupported("audio/mp4")
          ? "audio/mp4"
          : "";
      const rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      chunks.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.current.push(e.data);
      };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        const blob = new Blob(chunks.current, { type: rec.mimeType || "audio/webm" });
        urlRef.current = URL.createObjectURL(blob);
        setStatus("ready");
      };
      rec.start();
      recRef.current = rec;
      setStatus("recording");
    } catch {
      setStatus("denied");
    }
  };

  const stop = () => {
    recRef.current?.stop();
    recRef.current = null;
  };

  const playback = async () => {
    if (!urlRef.current) return;
    const audio = new Audio(urlRef.current);
    setPlaying(true);
    audio.onended = () => setPlaying(false);
    try {
      await audio.play();
    } catch {
      setPlaying(false);
    }
  };

  if (status === "denied") {
    return (
      <p className="mt-3 text-xs text-muted">
        Le micro est bloqué. Tu peux quand même écouter le qāriʾ et te noter toi-même.
      </p>
    );
  }

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      {status === "recording" ? (
        <Button variant="outline" size="sm" onClick={stop}>
          <Square className="size-3 fill-danger text-danger" />
          Stop
        </Button>
      ) : (
        <Button variant="secondary" size="sm" onClick={start}>
          <Mic className="size-3.5" />
          Répéter
        </Button>
      )}
      {status === "ready" && (
        <Button variant="ghost" size="sm" onClick={playback} disabled={playing}>
          <Volume2 className="size-3.5" />
          M’écouter
        </Button>
      )}
      {status === "recording" && (
        <span className="text-xs font-medium text-danger">Enregistrement…</span>
      )}
    </div>
  );
}
