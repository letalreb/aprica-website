'use client';


import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '';

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 40);

      // Reveal on scroll-up, hide on scroll-down (app-bar behavior), never hide near the top
      if (currentScrollY < 80) {
        setIsHidden(false);
      } else if (currentScrollY > lastScrollY.current) {
        setIsHidden(true);
        setMobileMenuOpen(false);
      } else {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sulla foto d'apertura della home l'header è trasparente con testi bianchi
  const onPhoto = isHome && !isScrolled && !mobileMenuOpen;
  const tc = onPhoto ? 'text-white' : 'text-crema';

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 pt-safe transition-all duration-300 ease-out ${
        isHidden ? '-translate-y-full' : 'translate-y-0'
      } ${
        onPhoto
          ? 'bg-gradient-to-b from-black/45 to-transparent'
          : 'bg-notte/95 backdrop-blur-md border-b border-linea'
      }`}
    >
      <nav
        role="navigation"
        aria-label="Navigazione principale"
        className="container mx-auto px-8 md:px-12 py-5"
      >
        <div className="flex justify-between items-center">
          <a href="/" aria-label="Torna alla home" className="hover:opacity-80 transition-opacity">
            <img src="/images/brand/insegna-hollywood-header.webp" alt="Chalet Holly-Wood, case vacanza ad Aprica" width={420} height={177} className="h-12 md:h-16 w-auto drop-shadow-[0_3px_8px_rgba(0,0,0,0.35)]" />
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-6 items-center" role="menubar">
            <li role="none">
              <a
                href="/"
                role="menuitem"
                className={`${tc} hover:text-oro transition-colors text-[15px] tracking-[0.02em]`}
              >
                Home
              </a>
            </li>
            <li role="none">
              <a
                href="/appartamenti"
                role="menuitem"
                className={`${tc} hover:text-oro transition-colors text-[15px] tracking-[0.02em]`}
              >
                Appartamenti
              </a>
            </li>
            <li role="none">
              <a
                href="/galleria"
                role="menuitem"
                className={`${tc} hover:text-oro transition-colors text-[15px] tracking-[0.02em]`}
              >
                Galleria
              </a>
            </li>
            <li role="none">
              <a
                href="/faq"
                role="menuitem"
                className={`${tc} hover:text-oro transition-colors text-[15px] tracking-[0.02em]`}
              >
                FAQ
              </a>
            </li>
            <li role="none">
              <a
                href="mailto:info@apricamountainlodge.it"
                role="menuitem"
                className={`border ${onPhoto ? 'border-white text-white hover:bg-white hover:text-inchiostro' : 'border-oro text-oro hover:bg-oro hover:text-white'} px-5 py-2.5 text-xs uppercase tracking-[0.14em]`}
              >
                Contatti
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none focus:ring-2 focus:ring-oro rounded"
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span
              className={`block h-0.5 w-6 ${onPhoto ? 'bg-white' : 'bg-crema'} transition-all duration-300 ${
                mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            ></span>
            <span
              className={`block h-0.5 w-6 ${onPhoto ? 'bg-white' : 'bg-crema'} transition-all duration-300 ${
                mobileMenuOpen ? 'opacity-0' : ''
              }`}
            ></span>
            <span
              className={`block h-0.5 w-6 ${onPhoto ? 'bg-white' : 'bg-crema'} transition-all duration-300 ${
                mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            ></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <ul className="flex flex-col gap-4 py-4 bg-notte/95 backdrop-blur-md border border-oro/30 px-4" role="menu">
            <li role="none">
              <a
                href="/"
                role="menuitem"
                onClick={closeMobileMenu}
                className="block text-crema hover:text-oro transition-colors text-base font-medium py-2"
              >
                Home
              </a>
            </li>
            <li role="none">
              <a
                href="/appartamenti"
                role="menuitem"
                onClick={closeMobileMenu}
                className="block text-crema hover:text-oro transition-colors text-base font-medium py-2"
              >
                Appartamenti
              </a>
            </li>
            <li role="none">
              <a
                href="/galleria"
                role="menuitem"
                onClick={closeMobileMenu}
                className="block text-crema hover:text-oro transition-colors text-base font-medium py-2"
              >
                Galleria
              </a>
            </li>
            <li role="none">
              <a
                href="/faq"
                role="menuitem"
                onClick={closeMobileMenu}
                className="block text-crema hover:text-oro transition-colors text-base font-medium py-2"
              >
                FAQ
              </a>
            </li>
            <li role="none">
              <a
                href="mailto:info@apricamountainlodge.it"
                role="menuitem"
                onClick={closeMobileMenu}
                className="block bg-oro text-white px-5 py-3 text-base font-semibold text-center"
              >
                Contatti
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
