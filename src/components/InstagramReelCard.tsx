"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteContent } from "@/content/site";
import { ArrowUpRightIcon, InstagramIcon } from "@/components/Icons";

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

/**
 * Renders the official Instagram Reel embed (`embed.js`) inside a studio card,
 * with a crisp G-Wagon fallback poster + direct Reel link if privacy shields
 * (e.g. Brave) or X-Frame-Options prevent third-party iframe rendering.
 */
export function InstagramReelCard() {
  const { src, alt, caption, instagramReelUrl } = siteContent.aboutSection.studioImage;
  const containerRef = useRef<HTMLDivElement>(null);
  const [embedReady, setEmbedReady] = useState(false);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!event.origin.includes("instagram.com")) return;
      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (
          data?.type === "MEASURE" &&
          typeof data?.details?.height === "number" &&
          data.details.height > 180
        ) {
          setEmbedReady(true);
        }
      } catch {
        // Ignore non-JSON postMessage payloads
      }
    };

    window.addEventListener("message", onMessage);

    const existingScript = document.querySelector(
      'script[src="https://www.instagram.com/embed.js"]'
    ) as HTMLScriptElement | null;

    if (window.instgrm?.Embeds) {
      window.instgrm.Embeds.process();
    } else if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = () => {
        window.instgrm?.Embeds?.process();
      };
      document.body.appendChild(script);
    }

    return () => {
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return (
    <figure className="studio-card bg-[var(--bg-surface)] p-3">
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--media-bg)]"
      >
        {/* Official Instagram Embed Container (becomes visible only once Instagram confirms MEASURE height) */}
        <div
          className={
            embedReady
              ? "relative z-10 flex w-full justify-center bg-white"
              : "pointer-events-none absolute inset-0 opacity-0 overflow-hidden"
          }
        >
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={`${instagramReelUrl}?utm_source=ig_embed&utm_campaign=loading`}
            data-instgrm-version="14"
            style={{
              background: "#04060d",
              border: 0,
              margin: 0,
              padding: 0,
              width: "100%",
              maxWidth: "540px",
            }}
          >
            <a
              href={instagramReelUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {caption}
            </a>
          </blockquote>
        </div>

        {/* Crisp G-Wagon Studio Fallback Poster (visible immediately & whenever Instagram iframe is blocked) */}
        {!embedReady && (
          <a
            href={instagramReelUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${caption} reel on Instagram`}
            className="group relative block aspect-[5/4] w-full overflow-hidden"
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="studio-grade object-cover object-[50%_46%] transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-[#04060d]/85 text-[#f0f3f5] shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-0.5 h-6 w-6"
                  aria-hidden="true"
                >
                  <path d="M8 5.14v14l11-7-11-7z" />
                </svg>
              </span>
            </div>
          </a>
        )}
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-3 px-1.5 pt-3 text-xs">
        <span className="font-semibold text-[var(--text-primary)]">
          {caption}
        </span>
        <a
          href={instagramReelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline"
        >
          <InstagramIcon className="h-3.5 w-3.5" />
          <span>Watch Reel</span>
          <ArrowUpRightIcon className="h-3 w-3" />
        </a>
      </figcaption>
    </figure>
  );
}
