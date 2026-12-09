'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const slides = [
  { src: '/images/foto-2026/notte-albero-natale.webp', caption: 'La terrazza la sera, sotto Natale' },
  { src: '/images/foto-2026/soggiorno-divano-balcone.webp', caption: 'Il soggiorno con la porta sul balcone' },
  { src: '/images/foto-2026/vista-dal-balcone.webp', caption: 'La vista dal balcone' },
  { src: '/images/esterni/chalet-foliage-autunno.webp', caption: 'Lo chalet in autunno' },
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
    const id = setTimeout(() => go(current + 1), INTERVAL);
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
      className="py-16 md:py-24"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') manual(current + 1);
        if (e.key === 'ArrowLeft') manual(current - 1);
      }}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-end justify-between gap-6 mb-8">
          <h2 className="font-serif text-[2.6rem] md:text-6xl font-medium leading-[1.02]">La casa in foto</h2>
          <a href="/galleria" className="hidden sm:inline text-oro font-semibold underline underline-offset-4 hover:text-oro-chiaro whitespace-nowrap">
            Tutta la galleria
          </a>
        </div>

        <div
          className="relative aspect-[4/5] sm:aspect-[3/2] lg:aspect-[16/9] overflow-hidden bg-legno"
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
                    <img
                      src={s.src}
                      alt={s.caption}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      className="relative h-full w-full object-contain"
                    />
                  </>
                )}
              </figure>
            );
          })}
          <div className="absolute inset-3 border border-oro/50 pointer-events-none" aria-hidden="true" />

          <button
            type="button"
            onClick={() => manual(current - 1)}
            aria-label="Foto precedente"
            className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 flex items-center justify-center bg-notte/60 border border-oro/50 text-crema hover:bg-notte/85 hover:text-oro"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button
            type="button"
            onClick={() => manual(current + 1)}
            aria-label="Foto successiva"
            className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 flex items-center justify-center bg-notte/60 border border-oro/50 text-crema hover:bg-notte/85 hover:text-oro"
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
                className="py-3"
              >
                <span className={`block h-px transition-all ${i === current ? 'w-8 bg-oro' : 'w-4 bg-crema/35 hover:bg-crema/70'}`} />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 text-sm text-cenere">
            <span aria-live="polite">
              {current + 1} di {slides.length}
            </span>
            {!reduced && (
              <button type="button" onClick={() => setPlaying((p) => !p)} className="underline underline-offset-4 hover:text-oro">
                {playing ? 'Pausa' : 'Riprendi'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
