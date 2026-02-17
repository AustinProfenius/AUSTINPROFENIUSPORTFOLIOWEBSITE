"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

interface VideoPlayerProps {
  src: string;
  title?: string;
  className?: string;
  /** Constrain height for portrait / mobile screen recordings */
  portrait?: boolean;
}

export function VideoPlayer({ src, title, className, portrait }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  function handlePlayPause() {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }

  return (
    <div
      className={`relative rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-black ${className ?? ""}`}
    >
      <video
        ref={videoRef}
        src={src}
        className={portrait ? "max-h-[500px] w-auto mx-auto" : "w-full"}
        controls
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <track kind="captions" />
      </video>

      {!isPlaying && (
        <button
          onClick={handlePlayPause}
          className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors cursor-pointer"
          aria-label={`Play ${title ?? "video"}`}
        >
          <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-lg backdrop-blur-sm">
            <Icon name="play_arrow" size={32} className="text-white ml-1" />
          </div>
        </button>
      )}
    </div>
  );
}
