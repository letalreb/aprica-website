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

      {/* pallini sotto: uno per foto, più il tasto pausa */}
      <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-1 md:bottom-4">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Foto ${i + 1} di ${slides.length}: ${s.alt}`}
            aria-current={i === current}
            className="flex h-8 w-6 items-center justify-center"
          >
            <span
              className={`block h-2.5 w-2.5 rounded-full border border-white transition-colors ${i === current ? 'bg-white' : 'bg-transparent hover:bg-white/60'}`}
              style={{ boxShadow: '0 0 3px rgb(0 0 0 / .5)' }}
            />
          </button>
        ))}
        {!reduced && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Metti in pausa le foto' : 'Riprendi le foto'}
            className="ml-2 flex h-8 w-8 items-center justify-center text-white"
            style={{ filter: 'drop-shadow(0 0 3px rgb(0 0 0 / .6))' }}
          >
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5l12 7-12 7z" /></svg>
            )}
          </button>
        )}
      </div>
    </>
  );
}
