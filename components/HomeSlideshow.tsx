'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type Slide = { src: string; caption: string; video?: string };

const slides: Slide[] = [
  { src: '/images/foto-2026/terrazza-fuoco-campanile.webp', caption: 'Il braciere in terrazza, con il campanile di fronte' },
  { src: '/images/app1/IMG_20251128_095112.jpg', caption: 'La terrazza sotto la neve' },
  { src: '/images/foto-2026/soggiorno-divano-balcone.webp', caption: 'Il soggiorno con la porta sul balcone' },
  {
    src: '/videos/divano-letto-larice-poster.jpg',
    video: '/videos/divano-letto-larice.mp4',
    caption: 'Il divano letto del soggiorno, aperto in pochi secondi',
  },
  { src: '/images/foto-2026/vista-dal-balcone.webp', caption: 'La vista dal balcone' },
  { src: '/images/foto-2026/casa-autunno-balconi.webp', caption: 'La casa in autunno' },
  { src: '/images/foto-2026/cucina-soggiorno.webp', caption: 'Cucina e soggiorno' },
  { src: '/images/foto-2026/tavolo-tv-muro-pietra.webp', caption: 'Il tavolo e il muro in pietra' },
  { src: '/images/foto-2026/terrazza-fuoco-tramonto.webp', caption: 'La terrazza al tramonto' },
  { src: '/images/foto-2026/cucina-pensili-legno.webp', caption: 'La cucina' },
  { src: '/images/foto-2026/cucina-corridoio.webp', caption: 'La cucina, dal lato del frigorifero' },
  { src: '/images/foto-2026/camera-matrimoniale-larice.webp', caption: 'La camera matrimoniale' },
  { src: '/images/foto-2026/terrazza-luci-notte.webp', caption: 'La terrazza di sera' },
  { src: '/images/esterni/terrazza-estate-relax.webp', caption: 'La terrazza d’estate' },
  { src: '/images/foto-2026/mansarda-camera-matrimoniale.webp', caption: 'La camera sotto le travi' },
  { src: '/images/foto-2026/cucina-trilocale.webp', caption: 'La cucina sotto le travi, con il muro in pietra' },
];

const INTERVAL = 5500;
const VIDEO_INTERVAL = 7000;

export default function HomeSlideshow() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const touchX = useRef(0);

  useEffect(() => {
    const mq = globalThis.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Parte solo quando la slideshow è sullo schermo.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = useCallback((i: number) => setCurrent((i + slides.length) % slides.length), []);
  const auto = playing && !reduced && visible;

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => go(current + 1), slides[current].video ? VIDEO_INTERVAL : INTERVAL);
    return () => clearTimeout(id);
  }, [auto, current, go]);

  const manual = (i: number) => {
    go(i);
    setPlaying(false);
  };

  return (
    <section
      ref={ref}
      aria-roledescription="carosello"
      aria-label="Le foto più belle della casa"
      className="sezione"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') manual(current + 1);
        if (e.key === 'ArrowLeft') manual(current - 1);
      }}
    >
      <div className="container">
        <div className="flex items-end justify-between gap-6 mb-8">
          <h2>La casa in foto</h2>
          <a href="/galleria" className="link hidden whitespace-nowrap sm:inline">
            Tutta la galleria
          </a>
        </div>

        <div
          className="relative aspect-[4/5] sm:aspect-[3/2] lg:aspect-[16/9] overflow-hidden bg-ink"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 45) manual(current + (dx < 0 ? 1 : -1));
          }}
        >
          {slides.map((s, i) => {
            const near = Math.abs(i - current) <= 1 || (current === 0 && i === slides.length - 1) || (current === slides.length - 1 && i === 0);
            return (
              <figure
                key={s.src}
                aria-hidden={i !== current}
                className={`absolute inset-0 transition-opacity duration-[1100ms] ease-out ${i === current ? 'opacity-100' : 'opacity-0'}`}
              >
                {near && (
                  <>
                    {/* sfondo sfocato: le foto verticali non vengono tagliate */}
                    <img src={s.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover blur-2xl scale-110 brightness-[.45]" />
                    {s.video ? (
                      <SlideVideo src={s.video} poster={s.src} label={s.caption} active={i === current} still={reduced} />
                    ) : (
                      <img
                        src={s.src}
                        alt={s.caption}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        className="relative h-full w-full object-contain"
                      />
                    )}
                  </>
                )}
              </figure>
            );
          })}
          

          <button
            type="button"
            onClick={() => manual(current - 1)}
            aria-label="Foto precedente"
            className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 flex items-center justify-center bg-paper text-ink transition-colors hover:bg-paper-3"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button
            type="button"
            onClick={() => manual(current + 1)}
            aria-label="Foto successiva"
            className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 flex items-center justify-center bg-paper text-ink transition-colors hover:bg-paper-3"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => manual(i)}
                aria-label={`Foto ${i + 1}: ${s.caption}`}
                aria-current={i === current}
                className="px-1 py-5"
              >
                <span className={`block h-0.5 w-6 transition-colors ${i === current ? 'bg-accent' : 'bg-rule hover:bg-muted'}`} />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 text-[length:var(--text-sm)] text-muted">
            <span aria-live="polite">
              {current + 1} di {slides.length}
            </span>
            {!reduced && (
              <button type="button" onClick={() => setPlaying((p) => !p)} className="link">
                {playing ? 'Pausa' : 'Riprendi'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function SlideVideo({ src, poster, label, active, still }: { src: string; poster: string; label: string; active: boolean; still: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    if (active && !still) {
      el.currentTime = 0;
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [active, still]);
  return (
    <video
      ref={v}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      playsInline
      preload="metadata"
      controls={still}
      className="relative h-full w-full object-contain"
    />
  );
}
