"use client";

import { useRef, useState } from "react";
import { siteContent } from "@/content/site";
import { InstagramIcon } from "@/components/Icons";

/**
 * Renders a local video player for the Mercedes G-Wagon studio reel
 * with the same style as the Prado walkaround section.
 */
export function InstagramReelCard() {
  const { src, caption, videoSrc, instagramReelUrl } = siteContent.aboutSection.studioImage;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <figure className="studio-card bg-[var(--bg-surface)] p-3">
      <div className="relative w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-black">
        {/* Video Player */}
        <div className="relative aspect-[4/5] sm:aspect-[5/4] w-full overflow-hidden">
          <video
            ref={videoRef}
            src={videoSrc}
            poster={src}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onClick={togglePlay}
            className="h-full w-full cursor-pointer object-cover"
          />
          
          {/* Gradient Overlay at Bottom */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />

          {/* Play/Mute Controls */}
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="rounded-md border border-white/25 bg-black/75 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f0f3f5] transition-colors hover:border-[#00d4e6] cursor-pointer"
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="rounded-md border border-white/25 bg-black/75 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f0f3f5] transition-colors hover:border-[#00d4e6] cursor-pointer"
            >
              {isMuted ? "Muted" : "Audio On"}
            </button>
          </div>
        </div>
      </div>

      {/* Caption with Instagram Link */}
      <figcaption className="flex flex-wrap items-center justify-between gap-3 px-1.5 pt-3 text-xs">
        <span className="font-semibold text-[var(--text-primary)]">
          {caption}
        </span>
        <a
          href={instagramReelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
        >
          <InstagramIcon className="h-3.5 w-3.5" />
          <span>View on Instagram</span>
        </a>
      </figcaption>
    </figure>
  );
}
