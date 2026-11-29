'use client';

import { useEffect, useState } from 'react';

// Solo foto reali della casa, scattate sul posto.
const slides = [
  { src: '/images/esterni/chalet-foliage-autunno.webp', alt: 'Lo chalet in larice tra i boschi autunnali di Aprica', pos: 'center 40%' },
  { src: '/images/esterni/terrazza-estate-relax.webp', alt: 'Terrazza con salotto e ombrellone affacciata sulla valle', pos: 'center 60%' },
  { src: '/images/esterni/facciata-balconi-autunno.webp', alt: 'Facciata con i balconi in legno degli appartamenti', pos: 'center 55%' },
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
    <section className="relative h-[92svh] min-h-[560px] w-full overflow-hidden bg-ardesia" aria-label="Foto della casa">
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

      <div className="absolute inset-0 bg-gradient-to-t from-ardesia/90 via-ardesia/30 to-ardesia/40" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-ardesia/60 via-ardesia/10 to-transparent" aria-hidden="true" />

      <div className="absolute inset-x-0 bottom-0">
        <div className="container mx-auto px-6 pb-16 md:pb-20">
          <h1 className="font-serif text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] max-w-4xl text-balance [text-shadow:0_2px_24px_rgba(0,0,0,0.35)]">
            Quattro appartamenti in uno chalet di larice, ad Aprica
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl text-white/90 leading-relaxed">
            Ingresso indipendente, box auto e terrazzo. Gli impianti sono a 800 metri, il centro a 200.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <a
              href="/appartamenti"
              className="inline-flex justify-center items-center bg-oro text-ardesia px-8 py-4 rounded-md font-bold text-lg hover:bg-[#E6B45A]"
            >
              Vedi gli appartamenti
            </a>
            <a
              href="mailto:info@apricamountainlodge.it"
              className="inline-flex justify-center items-center border-2 border-white/80 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-white/10"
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
                className={`h-1.5 rounded-full transition-all ${i === current ? 'w-10 bg-white' : 'w-5 bg-white/45 hover:bg-white/70'}`}
              />
            ))}
            {!reduced && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="ml-3 text-sm text-white/80 underline underline-offset-4 hover:text-white"
              >
                {auto ? 'Ferma le foto' : 'Riprendi le foto'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
