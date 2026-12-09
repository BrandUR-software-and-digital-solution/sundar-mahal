"use client";

import Image from "@/components/SiteImage";
import { publicAssetPath } from "@/lib/site";
import { useRef, useState } from "react";

export type VenueVideo = {
  slug: string;
  name: string;
  description: string;
  poster: string;
  posterAlt: string;
  src: string | null;
  durationLabel?: string;
  available: boolean;
};

/**
 * Poster-first video player.
 * Nothing but a still image is downloaded until the visitor presses play, so
 * five venue videos cost one JPEG each on first paint.
 */
export default function VideoPlayer({
  video,
  sizes = "(max-width: 1024px) 100vw, 50vw",
}: {
  video: VenueVideo;
  sizes?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  const start = () => {
    if (!video.src) return;
    setPlaying(true);
    requestAnimationFrame(() => {
      ref.current?.play().catch(() => setFailed(true));
    });
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-maroon-950">
      {!playing && (
        <>
          <Image
            src={video.poster}
            alt={video.posterAlt}
            fill
            sizes={sizes}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-maroon-950/35" />
          {video.src && !failed ? (
            <button
              type="button"
              onClick={start}
              aria-label={`Play the ${video.name} venue film`}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-3"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ivory-50/60 bg-maroon-950/40 backdrop-blur-sm transition-all duration-500 group-hover:scale-105 group-hover:border-gold-200 group-hover:bg-maroon-900/60">
                <svg width="15" height="17" viewBox="0 0 15 17" aria-hidden="true">
                  <path d="M1 1l13 7.5L1 16V1Z" fill="#FBF8F3" />
                </svg>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-ivory-50/80">
                Watch the hall
              </span>
            </button>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
              <p className="text-[11px] uppercase tracking-[0.18em] text-gold-300">
                Film coming soon
              </p>
              <p className="max-w-[22ch] text-[13px] leading-relaxed text-ivory-50/70">
                {failed
                  ? "This film could not be loaded on your connection."
                  : "Footage for this hall is being filmed."}
              </p>
            </div>
          )}
        </>
      )}

      {playing && video.src && (
        <video
          ref={ref}
          controls
          playsInline
          preload="none"
          poster={publicAssetPath(video.poster)}
          className="h-full w-full object-cover"
          onError={() => {
            setFailed(true);
            setPlaying(false);
          }}
        >
          <source src={publicAssetPath(video.src)} type="video/mp4" />
          Your browser does not support the video element.
        </video>
      )}
    </div>
  );
}
