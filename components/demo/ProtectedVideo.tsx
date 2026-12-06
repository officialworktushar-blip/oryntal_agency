"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Maximize,
  Minimize,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";

let currentlyPlaying: HTMLVideoElement | null = null;

type WebkitDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type WebkitElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

const WATERMARK_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='130' y='80' fill='white' fill-opacity='0.08' font-family='Arial, sans-serif' font-size='22' font-weight='700' text-anchor='middle' transform='rotate(-25 130 80)'>ORYNTAL</text></svg>`;

const WATERMARK_BG = `url("data:image/svg+xml,${encodeURIComponent(WATERMARK_SVG)}")`;

function formatTime(value: number): string {
  if (!Number.isFinite(value) || value < 0) return "00:00";
  const total = Math.floor(value);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

interface ProtectedVideoProps {
  src: string;
  title: string;
}

export default function ProtectedVideo({ src, title }: ProtectedVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);

  const videoSrc = src.includes("#") ? src : `${src}#t=0.1`;

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const element = containerRef.current;
    if (!element) return;
    const doc = document as WebkitDocument;
    const isFs = Boolean(document.fullscreenElement || doc.webkitFullscreenElement);
    if (isFs) {
      if (document.exitFullscreen) {
        void document.exitFullscreen().catch(() => undefined);
      } else {
        void doc.webkitExitFullscreen?.();
      }
      return;
    }
    const fsElement = element as WebkitElement;
    if (element.requestFullscreen) {
      void element.requestFullscreen().catch(() => undefined);
    } else {
      void fsElement.webkitRequestFullscreen?.();
    }
  }, []);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (currentlyPlaying && currentlyPlaying !== video) {
      currentlyPlaying.pause();
    }
    currentlyPlaying = video;
    setIsPlaying(true);
  };

  const handlePause = () => {
    const video = videoRef.current;
    setIsPlaying(false);
    if (currentlyPlaying === video) {
      currentlyPlaying = null;
    }
  };

  const handleEnded = () => {
    const video = videoRef.current;
    setIsPlaying(false);
    if (currentlyPlaying === video) {
      currentlyPlaying = null;
    }
  };

  const handleSeek = (value: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = value;
    setCurrentTime(value);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    const video = videoRef.current;
    if (!video) return;
    if (event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      togglePlay();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      video.currentTime = Math.max(0, video.currentTime - 5);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      const max = Number.isFinite(video.duration) ? video.duration : video.currentTime + 5;
      video.currentTime = Math.min(max, video.currentTime + 5);
    }
  };

  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        videoRef.current?.pause();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const element = containerRef.current;
    const video = videoRef.current;
    if (!element || !video) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) video.pause();
        });
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      const doc = document as WebkitDocument;
      setIsFullscreen(Boolean(document.fullscreenElement || doc.webkitFullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", onFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", onFullscreenChange);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    return () => {
      if (currentlyPlaying === video) {
        currentlyPlaying = null;
      }
      video?.pause();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={title}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative aspect-video w-full select-none overflow-hidden rounded-2xl bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        preload="metadata"
        playsInline
        controls={false}
        controlsList="nodownload noplaybackrate noremoteplayback"
        disablePictureInPicture
        disableRemotePlayback
        draggable={false}
        onContextMenu={(event) => event.preventDefault()}
        onLoadedMetadata={(event) => {
          const value = event.currentTarget.duration;
          setDuration(Number.isFinite(value) ? value : 0);
        }}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={handlePlay}
        onPause={handlePause}
        onEnded={handleEnded}
        onError={() => setHasError(true)}
        className="absolute inset-0 h-full w-full object-contain"
        style={{ userSelect: "none", WebkitTouchCallout: "none" }}
      />

      {hasError && (
        <div className="absolute inset-0 z-20 grid place-items-center bg-black/70 px-4 text-center">
          <p className="text-sm font-medium text-white">Video unavailable</p>
        </div>
      )}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: WATERMARK_BG,
            backgroundSize: "260px 160px",
            backgroundRepeat: "repeat",
          }}
        />
        <motion.div
          className="absolute flex items-center gap-2"
          style={{
            opacity: 0.55,
            filter: "drop-shadow(0 1px 6px rgba(0,0,0,0.6))",
          }}
          initial={false}
          animate={
            reduceMotion
              ? { left: "6%", top: "8%" }
              : {
                  left: ["6%", "62%", "70%", "18%", "40%", "6%"],
                  top: ["8%", "12%", "70%", "74%", "42%", "8%"],
                }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 28, ease: "linear", repeat: Infinity }
          }
        >
          <Image
            src="/logo.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
          <span className="text-sm font-semibold tracking-[0.18em] text-white md:text-base">
            ORYNTAL
          </span>
        </motion.div>
        <span className="absolute bottom-20 right-3 rounded-md bg-black/40 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white opacity-50">
          ORYNTAL
        </span>
      </div>

      {!isPlaying && !hasError && (
        <div className="pointer-events-none absolute inset-0 z-20 grid place-items-center">
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play video"
            className="pointer-events-auto grid size-16 place-items-center rounded-full bg-black/[0.55] text-white shadow-lift ring-1 ring-white/30 transition hover:scale-105 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Play className="size-7 translate-x-0.5" fill="currentColor" />
          </button>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/[0.85] via-black/[0.55] to-transparent px-3 pb-2.5 pt-8 sm:px-4">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="grid size-8 shrink-0 place-items-center rounded-md text-white transition hover:bg-white/[0.15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>

          <span className="w-9 shrink-0 text-center text-[11px] tabular-nums text-white/80">
            {formatTime(currentTime)}
          </span>

          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={duration > 0 ? Math.min(currentTime, duration) : 0}
            onChange={(event) => handleSeek(Number(event.target.value))}
            aria-label="Seek"
            className="h-1 min-w-0 flex-1 cursor-pointer rounded-full bg-white/30 accent-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          />

          <span className="w-9 shrink-0 text-center text-[11px] tabular-nums text-white/80">
            {formatTime(duration)}
          </span>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            className="grid size-8 shrink-0 place-items-center rounded-md text-white transition hover:bg-white/[0.15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            className="grid size-8 shrink-0 place-items-center rounded-md text-white transition hover:bg-white/[0.15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            {isFullscreen ? <Minimize className="size-4" /> : <Maximize className="size-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
