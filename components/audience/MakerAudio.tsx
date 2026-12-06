"use client";

import { useEffect, useRef, useState } from "react";

/** Small play button with a mini progress bar, for the maker's voice. */
export default function MakerAudio({ src, label = "Hear it in my voice" }: { src: string; label?: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    const onTime = () => setProgress(a.duration ? a.currentTime / a.duration : 0);
    const onEnd = () => setPlaying(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("ended", onEnd);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("ended", onEnd);
    };
  }, []);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (playing) a.pause();
    else void a.play().catch(() => setPlaying(false));
    setPlaying(!playing);
  };

  return (
    <div className="mt-6 flex items-center gap-3">
      <audio ref={ref} src={src} preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause" : label}
        className="flex items-center gap-2 rounded-full bg-cream-ink px-3.5 py-1.5 text-[0.8rem] font-semibold text-cream"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
          {playing ? (
            <>
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </>
          ) : (
            <path d="M7 4.5v15l12-7.5z" />
          )}
        </svg>
        {label}
      </button>
      <span className="h-1 flex-1 overflow-hidden rounded-full bg-cream-ink/15" aria-hidden="true">
        <span className="block h-full rounded-full bg-cream-ink" style={{ width: `${progress * 100}%` }} />
      </span>
    </div>
  );
}
