"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

type Connection = { saveData?: boolean; effectiveType?: string };

/** Flammes en boucle par-dessus la photo d’accueil. La photo reste seule si le visiteur économise ses données ou réduit les animations. */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const { saveData, effectiveType = "" } = (navigator as Navigator & { connection?: Connection }).connection ?? {};
    if (saveData || effectiveType.includes("2g") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => setSrc(matchMedia("(max-width: 720px)").matches ? "/video/braise-mobile.mp4" : "/video/braise.mp4");
    // La vidéo attend que la page soit chargée : la photo et le menu passent d’abord.
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  if (!src) return null;

  const toggle = () => {
    const video = ref.current!;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <div className="absolute inset-0 bg-night opacity-0 transition-opacity duration-1400 data-visible:opacity-100" data-visible={visible || undefined} aria-hidden="true">
        <video
          ref={ref}
          className="absolute -inset-0.5 size-full max-w-none object-cover transform-[translate3d(calc(var(--mx,0)_*_-16px),calc(var(--my,0)_*_-10px_+_var(--scroll-y,0px)),0)_scale(1.12)]"
          src={src}
          autoPlay
          muted
          loop
          playsInline
          tabIndex={-1}
          onPlaying={() => { setVisible(true); setPaused(false); }}
          onPause={() => setPaused(true)}
        />
        <div className="absolute inset-0 bg-hero-video-scrim max-sm:bg-hero-video-scrim-sm" />
      </div>
      {visible && (
        <button
          type="button"
          className="absolute right-6 bottom-6 z-3 inline-flex size-12 items-center justify-center rounded-full border border-cream/40 bg-night/60 text-[18px] text-cream transition-colors hover:border-cream hover:bg-night focus-visible:outline-gold max-sm:right-5 max-sm:bottom-5 print:hidden!"
          aria-label={paused ? "Relancer la vidéo" : "Mettre la vidéo en pause"}
          onClick={toggle}
        >
          <Icon name={paused ? "play" : "pause"} />
        </button>
      )}
    </>
  );
}
