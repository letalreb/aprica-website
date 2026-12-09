'use client';

import { useEffect, useState } from 'react';

// Solo foto reali della casa, scattate sul posto.
const slides = [
  { src: '/images/foto-2026/casa-autunno-balconi.webp', alt: 'Lo chalet in larice tra i boschi autunnali di Aprica', pos: 'center 40%' },
  { src: '/images/esterni/terrazza-estate-relax.webp', alt: 'Terrazza con salotto e ombrellone affacciata sulla valle', pos: 'center 60%' },
  { src: '/images/foto-2026/casa-autunno-balconi-dettaglio.webp', alt: 'Facciata con i balconi in legno degli appartamenti', pos: 'center 55%' },
];

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);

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
    const id = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6500);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <section className="relative h-[92svh] min-h-[580px] w-full overflow-hidden bg-notte p-3 md:p-4" aria-label="Foto della casa">
      <div className="relative h-full w-full overflow-hidden">
      {slides.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={i === current ? s.alt : ''}
          aria-hidden={i !== current}
          style={{ objectPosition: s.pos }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-out ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
          fetchPriority={i === 0 ? 'high' : 'auto'}
          loading={i === 0 ? 'eager' : 'lazy'}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-notte/95 via-notte/35 to-notte/45" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-notte/60 via-transparent to-transparent" aria-hidden="true" />
      <div className="absolute inset-3 md:inset-4 border border-oro/55 pointer-events-none" aria-hidden="true" />

      <div className="absolute inset-x-0 bottom-0">
        <div className="container mx-auto px-8 md:px-12 pb-14 md:pb-20">
          <h1 className="font-serif text-crema text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] font-medium leading-[0.95] tracking-[-0.01em] max-w-4xl text-balance">
            Uno chalet di larice ai piedi del bosco
          </h1>
          <p className="mt-6 max-w-xl text-lg text-crema/85 leading-relaxed">
            Quattro appartamenti indipendenti ad Aprica, a 800 metri dagli impianti. Ognuno con il suo ingresso, il suo box e il suo terrazzo.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <a
              href="/appartamenti"
              className="inline-flex justify-center items-center bg-oro text-notte px-8 py-4 font-semibold hover:bg-oro-chiaro"
            >
              Vedi gli appartamenti
            </a>
            <a
              href="mailto:info@apricamountainlodge.it"
              className="inline-flex justify-center items-center border border-crema/50 text-crema px-8 py-4 font-semibold hover:border-oro hover:text-oro"
            >
              Chiedi le date libere
            </a>
          </div>

          <div className="mt-10 flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => {
                  setCurrent(i);
                  setPlaying(false);
                }}
                aria-label={`Mostra foto ${i + 1} di ${slides.length}`}
                aria-current={i === current}
                className={`h-px py-[3px] bg-clip-content transition-all ${i === current ? 'w-10 bg-oro' : 'w-5 bg-crema/40 hover:bg-crema/70'}`}
              />
            ))}
            {!reduced && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="ml-3 text-sm text-crema/70 underline underline-offset-4 hover:text-oro"
              >
                {auto ? 'Ferma le foto' : 'Riprendi le foto'}
              </button>
            )}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
