"use client";

import { useCallback, useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/cn";

interface MuteToggleProps {
  videoRef: { current: HTMLVideoElement | null };
  className?: string;
}

export default function MuteToggle({ videoRef, className }: MuteToggleProps) {
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const sync = () => setMuted(video.muted);
    sync();
    video.addEventListener("volumechange", sync);
    return () => video.removeEventListener("volumechange", sync);
  }, [videoRef]);

  const toggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }, [videoRef]);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={muted ? "Unmute video" : "Mute video"}
      aria-pressed={!muted}
      className={cn(
        "grid size-9 place-items-center rounded-full bg-black/[0.55] text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
        className,
      )}
    >
      {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
    </button>
  );
}
