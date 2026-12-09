"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  VolumeX,
} from "lucide-react";

// Minimal typed subset of the official YouTube IFrame Player API
interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  mute: () => void;
  isMuted: () => boolean;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTPlayerEvent {
  target: YTPlayerInstance;
  data: number;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: YTPlayerEvent) => void;
        onStateChange?: (event: YTPlayerEvent) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
    __wdlaYtApiPromise?: Promise<YTNamespace>;
  }
}

function loadYouTubeIframeAPI(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return new Promise(() => {});
  }

  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (window.__wdlaYtApiPromise) {
    return window.__wdlaYtApiPromise;
  }

  window.__wdlaYtApiPromise = new Promise<YTNamespace>((resolve) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousReady === "function") {
        previousReady();
      }
      if (window.YT) {
        resolve(window.YT);
      }
    };

    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    } else {
      // Poll briefly in case script was already inserted by another mount
      const check = window.setInterval(() => {
        if (window.YT?.Player) {
          window.clearInterval(check);
          resolve(window.YT);
        }
      }, 100);
    }
  });

  return window.__wdlaYtApiPromise;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

interface HeroYouTubeLoopProps {
  videoId: string;
  loopSeconds?: number;
  posterSrc: string;
  posterAlt?: string;
}

/**
 * Full-bleed ambient background YouTube video that autoplays silently,
 * loops strictly through the first `loopSeconds` (default 15s) endlessly,
 * and scales to cover any container aspect ratio with zero black bars.
 */
export function HeroYouTubeLoop({
  videoId,
  loopSeconds = 15,
  posterSrc,
  posterAlt = "Hero video background",
}: HeroYouTubeLoopProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerMountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [frameSize, setFrameSize] = useState<{ width: number; height: number } | null>(
    null
  );

  // Dynamically compute 16:9 cover dimensions for the hero box (+12% overscan to crop YT chrome)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const aspect = 16 / 9;
      let width = rect.width;
      let height = width / aspect;

      if (height < rect.height) {
        height = rect.height;
        width = height * aspect;
      }

      // Slight overscan hides YouTube edge UI during seek/restart transitions
      const overscan = 1.14;
      setFrameSize({
        width: Math.ceil(width * overscan),
        height: Math.ceil(height * overscan),
      });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let destroyed = false;
    let loopInterval: number | undefined;

    loadYouTubeIframeAPI().then((YT) => {
      if (destroyed || !playerMountRef.current) return;

      const mountNode = document.createElement("div");
      playerMountRef.current.innerHTML = "";
      playerMountRef.current.appendChild(mountNode);

      const player = new YT.Player(mountNode, {
        videoId,
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          start: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (destroyed) return;
            event.target.mute();
            event.target.seekTo(0, true);
            event.target.playVideo();

            loopInterval = window.setInterval(() => {
              if (destroyed) return;
              try {
                if (!event.target.isMuted()) {
                  event.target.mute();
                }
                const current = event.target.getCurrentTime();
                if (current >= loopSeconds - 0.15) {
                  event.target.seekTo(0, true);
                  event.target.playVideo();
                }
              } catch {
                // Player not ready yet
              }
            }, 200);
          },
          onStateChange: (event) => {
            if (destroyed) return;
            if (event.data === YT.PlayerState.PLAYING) {
              event.target.mute();
              setIsPlaying(true);
            } else if (event.data === YT.PlayerState.ENDED) {
              event.target.mute();
              event.target.seekTo(0, true);
              event.target.playVideo();
            }
          },
        },
      });

      playerRef.current = player;
    });

    return () => {
      destroyed = true;
      if (loopInterval) window.clearInterval(loopInterval);
      try {
        playerRef.current?.destroy();
      } catch {
        // Ignore teardown errors
      }
      playerRef.current = null;
    };
  }, [videoId, loopSeconds]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none select-none bg-[#0B1F33]"
    >
      {/* Poster fallback visible immediately before YouTube stream starts playing */}
      <Image
        src={posterSrc}
        alt={posterAlt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Centered 16:9 cover iframe that fades in smoothly once playing */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700 ${
          isPlaying ? "opacity-100" : "opacity-0"
        }`}
        style={
          frameSize
            ? { width: `${frameSize.width}px`, height: `${frameSize.height}px` }
            : { width: "120%", height: "120%" }
        }
      >
        <div
          ref={playerMountRef}
          className="w-full h-full [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
        />
      </div>
    </div>
  );
}

interface SilentHoverYouTubePlayerProps {
  videoId: string;
  posterSrc: string;
  title?: string;
}

/**
 * Full-width muted YouTube video player with custom hover-only controls
 * (Play/Pause, Restart, Seek bar, Fullscreen) and permanently disabled audio.
 */
export function SilentHoverYouTubePlayer({
  videoId,
  posterSrc,
  title = "Nairobi, Kenya — Getting to Nairobi",
}: SilentHoverYouTubePlayerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const playerMountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const rangeId = useId();

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsPinned, setControlsPinned] = useState(false);

  useEffect(() => {
    let destroyed = false;
    let progressInterval: number | undefined;

    loadYouTubeIframeAPI().then((YT) => {
      if (destroyed || !playerMountRef.current) return;

      const mountNode = document.createElement("div");
      playerMountRef.current.innerHTML = "";
      playerMountRef.current.appendChild(mountNode);

      const player = new YT.Player(mountNode, {
        videoId,
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (destroyed) return;
            event.target.mute();
            event.target.playVideo();
            setDuration(event.target.getDuration() || 0);

            progressInterval = window.setInterval(() => {
              if (destroyed) return;
              try {
                if (!event.target.isMuted()) {
                  event.target.mute();
                }
                const curr = event.target.getCurrentTime() || 0;
                const dur = event.target.getDuration() || 0;
                setCurrentTime(curr);
                if (dur > 0) setDuration(dur);
              } catch {
                // Ignore transient polling errors
              }
            }, 300);
          },
          onStateChange: (event) => {
            if (destroyed) return;
            if (event.data === YT.PlayerState.PLAYING) {
              event.target.mute();
              setIsReady(true);
              setIsPlaying(true);
            } else if (event.data === YT.PlayerState.PAUSED) {
              setIsPlaying(false);
            } else if (event.data === YT.PlayerState.ENDED) {
              event.target.mute();
              event.target.seekTo(0, true);
              event.target.playVideo();
            }
          },
        },
      });

      playerRef.current = player;
    });

    return () => {
      destroyed = true;
      if (progressInterval) window.clearInterval(progressInterval);
      try {
        playerRef.current?.destroy();
      } catch {
        // Ignore teardown errors
      }
      playerRef.current = null;
    };
  }, [videoId]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(document.fullscreenElement === wrapperRef.current);
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    player.mute();
    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  };

  const handleRestart = () => {
    const player = playerRef.current;
    if (!player) return;
    player.mute();
    player.seekTo(0, true);
    player.playVideo();
    setCurrentTime(0);
  };

  const handleSeek = (nextTime: number) => {
    const player = playerRef.current;
    if (!player) return;
    player.mute();
    player.seekTo(nextTime, true);
    setCurrentTime(nextTime);
  };

  const toggleFullscreen = async () => {
    const el = wrapperRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement === el) {
        await document.exitFullscreen();
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      }
    } catch {
      // Fullscreen may not be supported on some mobile browsers
    }
  };

  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={wrapperRef}
      onMouseLeave={() => setControlsPinned(false)}
      className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-md bg-[#0B1F33] group select-none"
      aria-label={title}
    >
      {/* Poster image underneath while YouTube loads */}
      <Image
        src={posterSrc}
        alt={title}
        fill
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* YouTube IFrame layer (non-interactive directly so native audio/unmute never appears) */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          isReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          ref={playerMountRef}
          className="w-full h-full scale-[1.02] [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
        />
      </div>

      {/* Clickable surface to play/pause (and reveal controls on touch devices) */}
      <button
        type="button"
        onClick={() => {
          togglePlay();
          setControlsPinned(true);
        }}
        aria-label={isPlaying ? "Pause video" : "Play video"}
        className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent focus:outline-none"
      >
        {/* Center Play badge shown only when paused */}
        {!isPlaying && isReady && (
          <span className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0B1F33]/80 border border-white/25 text-[#F5A623] shadow-2xl backdrop-blur-sm transition-transform hover:scale-105">
            <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
          </span>
        )}
      </button>

      {/* Hover-Only Control Bar (strictly no audio / unmute control) */}
      <div
        className={`absolute inset-x-0 bottom-0 z-20 px-4 sm:px-6 pb-4 pt-12 bg-gradient-to-t from-black/85 via-black/45 to-transparent transition-opacity duration-300 ${
          controlsPinned || !isPlaying
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100 focus-within:opacity-100"
        }`}
      >
        {/* Interactive Progress Scrubber */}
        <div className="mb-3 flex items-center">
          <label htmlFor={rangeId} className="sr-only">
            Seek video position
          </label>
          <input
            id={rangeId}
            type="range"
            min={0}
            max={duration || 100}
            step={0.5}
            value={Math.min(currentTime, duration || 100)}
            onChange={(e) => handleSeek(Number(e.target.value))}
            style={{
              background: `linear-gradient(to right, #F5A623 ${progressPercent}%, rgba(255,255,255,0.28) ${progressPercent}%)`,
            }}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#F5A623]"
          />
        </div>

        {/* Control Buttons Row */}
        <div className="flex items-center justify-between gap-4 text-white">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#F5A623] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart video"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <span className="text-xs font-mono text-white/90 tabular-nums">
              {formatTime(currentTime)}
              {duration > 0 ? ` / ${formatTime(duration)}` : ""}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Silent indicator (no unmute — audio permanently disabled) */}
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-medium text-white/80"
              title="Audio disabled"
            >
              <VolumeX className="w-3.5 h-3.5 text-[#F5A623]" />
              <span className="hidden sm:inline">Silent</span>
            </span>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
