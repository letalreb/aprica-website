'use client';

import { useEffect, useRef, useState } from 'react';

type Slide = { src: string; alt: string; pos?: string; video?: string };

// Copertina a tutto schermo: le foto più belle in dissolvenza, con il video del divano letto.
const slides: Slide[] = [
  { src: '/images/foto-2026/casa-autunno-balconi.webp', alt: 'La casa in larice, con i balconi in legno, tra i boschi d’autunno di Aprica', pos: 'center 38%' },
  { src: '/images/foto-2026/notte-albero-natale.webp', alt: 'La casa la sera, con l’albero di Natale e il braciere in terrazza', pos: 'center 45%' },
  { src: '/images/foto-2026/terrazza-fuoco-campanile.webp', alt: 'Il braciere in terrazza, con il campanile di fronte', pos: 'center 60%' },
  { src: '/images/foto-2026/camera-matrimoniale-larice.webp', alt: 'La camera matrimoniale di Larice', pos: 'center 55%' },
  {
    src: '/videos/divano-letto-larice-poster.jpg',
    video: '/videos/divano-letto-larice.mp4',
    alt: 'Il divano letto del soggiorno che si apre',
  },
  { src: '/images/app1/IMG_20251128_095112.jpg', alt: 'La terrazza sotto la neve, con il paese di fronte', pos: 'center 35%' },
  { src: '/images/esterni/terrazza-estate-relax.webp', alt: 'La terrazza d’estate, con l’ombrellone e i fiori', pos: 'center 55%' },
  { src: '/images/foto-2026/mansarda-camera-matrimoniale.webp', alt: 'La camera sotto le travi in legno', pos: 'center 55%' },
  { src: '/images/foto-2026/soggiorno-dalla-cucina.webp', alt: 'Il soggiorno, visto dalla cucina', pos: 'center 55%' },
  { src: '/images/foto-2026/cucina-trilocale-muro-pietra.webp', alt: 'La cucina sotto le travi, con il muro in pietra', pos: 'center 50%' },
  { src: '/images/foto-2026/terrazza-luci-notte.webp', alt: 'La terrazza di sera, con le luci di Natale', pos: 'center 45%' },
];

const INTERVAL = 6000;
const VIDEO_INTERVAL = 7000;

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = globalThis.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const auto = playing && !reduced;

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => setCurrent((c) => (c + 1) % slides.length), slides[current].video ? VIDEO_INTERVAL : INTERVAL);
    return () => clearTimeout(id);
  }, [auto, current]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (slides[current].video && auto) {
      el.currentTime = 0;
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [current, auto]);

  return (
    <>
      <div className="absolute inset-0" aria-roledescription="carosello" aria-label="Le foto più belle della casa">
        {slides.map((s, i) => {
          const on = i === current;
          const near = on || i === (current + 1) % slides.length || i === 0;
          return (
            <div
              key={s.src}
              aria-hidden={!on}
              className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${on ? 'opacity-100' : 'opacity-0'}`}
            >
              {near &&
                (s.video ? (
                  <>
                    {/* il video è verticale: al centro, con lo sfondo sfocato */}
                    <img src={s.src} alt="" className="foto absolute inset-0 blur-2xl scale-110 brightness-[.55]" />
                    <video
                      ref={videoRef}
                      src={s.video}
                      poster={s.src}
                      aria-label={s.alt}
                      muted
                      playsInline
                      preload="metadata"
                      className="relative h-full w-full object-contain"
                    />
                  </>
                ) : (
                  <img
                    src={s.src}
                    alt={s.alt}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className={`foto ${auto && on ? 'animate-[zoomlento_8s_ease-out_forwards]' : ''}`}
                    style={{ objectPosition: s.pos ?? 'center' }}
                  />
                ))}
            </div>
          );
        })}
      </div>

      <div className="absolute right-4 top-24 z-10 flex items-center gap-3 md:right-8">
        <span className="whitespace-nowrap px-2 py-1 text-[length:var(--text-sm)] text-ondark" style={{ background: "var(--color-scrim-strong)" }} aria-live="polite">
          {current + 1} / {slides.length}
        </span>
        <button
          type="button"
          onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}
          aria-label="Foto precedente"
          className="flex h-10 w-10 items-center justify-center bg-paper text-ink transition-colors hover:bg-paper-3"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button
          type="button"
          onClick={() => setCurrent((c) => (c + 1) % slides.length)}
          aria-label="Foto successiva"
          className="flex h-10 w-10 items-center justify-center bg-paper text-ink transition-colors hover:bg-paper-3"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Metti in pausa le foto' : 'Riprendi le foto'}
            className="flex h-10 w-10 items-center justify-center bg-paper text-ink transition-colors hover:bg-paper-3"
          >
            {playing ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5l12 7-12 7z" /></svg>
            )}
          </button>
        )}
      </div>
    </>
  );
}
