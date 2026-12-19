"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

interface AutoPlayVideoProps {
  src: string;
  className?: string;
  muted: boolean;
  aspectClass?: string;
  poster?: string;
  ariaLabel?: string;
}

export function AutoPlayVideo({
  src,
  className = "",
  muted,
  aspectClass = "",
  poster,
  ariaLabel,
}: AutoPlayVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = muted;
  }, [muted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <div
      onClick={handleTogglePlay}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel || "Putar atau jeda pratinjau video"}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          handleTogglePlay();
        }
      }}
      className={`group relative cursor-pointer select-none ${aspectClass}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        loop
        muted={muted}
        playsInline
        preload="metadata"
        onPlay={() => setIsPaused(false)}
        onPause={() => setIsPaused(true)}
        className={`h-full w-full ${className}`}
      />

      {isPaused && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[1px] transition-opacity">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FF6B00]/60 bg-black/70 text-[#FF8A1F] shadow-lg">
            <Play className="ml-0.5 h-5 w-5 fill-[#FF8A1F]" />
          </span>
        </div>
      )}
    </div>
  );
}
