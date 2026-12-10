'use client';

import { useEffect } from 'react';

// Fa comparire con una dissolvenza gli elementi con classe "rivela" quando entrano nello schermo.
export default function Rivela() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.rivela'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visibile'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visibile');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
