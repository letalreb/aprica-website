'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const VOCI = [
  { href: '/appartamenti/', label: 'Appartamenti' },
  { href: '/aprica/', label: 'Vivere Aprica' },
  { href: '/galleria/', label: 'Galleria' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/contatti/', label: 'Contatti' },
];

export default function Header() {
  const [aperto, setAperto] = useState(false);
  const [scorso, setScorso] = useState(false);
  const [nascosto, setNascosto] = useState(false);
  const ultimoY = useRef(0);
  const pathname = usePathname() || '/';
  const isHome = pathname === '/';

  useEffect(() => {
    ultimoY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScorso(y > 40);
      if (y < 80) setNascosto(false);
      else if (y > ultimoY.current) {
        setNascosto(true);
        setAperto(false);
      } else setNascosto(false);
      ultimoY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!aperto) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setAperto(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [aperto]);

  // Sulla foto d'apertura della home l'header è trasparente con testi bianchi
  const suFoto = isHome && !scorso && !aperto;
  const tc = suFoto ? 'text-ondark' : 'text-ink';
  const attivo = (href: string) => pathname.startsWith(href.replace(/\/$/, ''));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pt-safe transition-[transform,background-color] duration-300 ease-out ${
        nascosto ? '-translate-y-full' : 'translate-y-0'
      } ${suFoto ? 'velo-alto su-foto' : 'bg-paper border-b border-rule'}`}
    >
      <nav aria-label="Navigazione principale" className="container flex min-h-[72px] items-center justify-between py-2">
        <a href="/" aria-label="Chalet Holly-Wood, torna alla home" className="shrink-0">
          <img
            src="/images/brand/insegna-hollywood-header.webp"
            alt="Chalet Holly-Wood"
            width={420}
            height={177}
            className="h-11 w-auto md:h-14"
          />
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {VOCI.map((v) => (
            <li key={v.href}>
              <a
                href={v.href}
                aria-current={attivo(v.href) ? 'page' : undefined}
                className={`${tc} text-[15px] underline-offset-[6px] decoration-1 hover:underline ${
                  attivo(v.href) ? 'underline' : ''
                }`}
              >
                {v.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/contatti/" className={`btn ${suFoto ? 'btn-chiaro' : 'btn-primario'} !min-h-[44px]`}>
              Richiedi disponibilità
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setAperto((x) => !x)}
          className={`lg:hidden -mr-2 flex h-11 w-11 items-center justify-center ${tc}`}
          aria-expanded={aperto}
          aria-controls="menu-mobile"
          aria-label={aperto ? 'Chiudi il menu' : 'Apri il menu'}
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            {aperto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {aperto && (
        <div id="menu-mobile" className="lg:hidden border-t border-rule bg-paper px-[var(--gutter)] pb-8 pt-2">
          <ul>
            {VOCI.map((v) => (
              <li key={v.href} className="border-b border-rule">
                <a
                  href={v.href}
                  onClick={() => setAperto(false)}
                  aria-current={attivo(v.href) ? 'page' : undefined}
                  className="block py-4 font-serif text-[1.6rem] text-ink"
                >
                  {v.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="/contatti/" onClick={() => setAperto(false)} className="btn btn-primario mt-6 w-full">
            Richiedi disponibilità
          </a>
        </div>
      )}
    </header>
  );
}
