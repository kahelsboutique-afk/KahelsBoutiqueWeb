"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

interface HeroVideoProps {
  src: string;
  ariaLabel: string;
  className?: string;
  buttonPositionClass?: string;
}

export function HeroVideo({
  src,
  ariaLabel,
  className = "",
  buttonPositionClass = "bottom-4 right-4",
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      video.pause();
    } else {
      video.play().catch(() => {
        video.pause();
      });
    }
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onPlay={() => setIsPaused(false)}
        onPause={() => setIsPaused(true)}
        aria-label={ariaLabel}
        className={className}
      />
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPaused ? "Play hero video" : "Pause hero video"}
        className={`absolute z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-espresso-deep/65 text-cream backdrop-blur-xs border border-cream/25 hover:bg-espresso-deep/85 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush cursor-pointer ${buttonPositionClass}`}
      >
        {isPaused ? (
          <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
