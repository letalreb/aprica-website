'use client';

import { useState } from 'react';

const INDIRIZZO = 'Via Valtellina 74, 23031 Aprica SO';
const q = encodeURIComponent(INDIRIZZO);
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${q}`;
export const INDICAZIONI_URL = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

// La mappa di Google si carica solo su richiesta: fino al clic nessun cookie di terze parti.
export default function Mappa({ className = 'aspect-[4/3]' }: { className?: string }) {
  const [attiva, setAttiva] = useState(false);
  return (
    <div className={`relative w-full bg-notte-profonda border border-linea overflow-hidden ${className}`}>
      {attiva ? (
        <iframe
          title="Mappa: Chalet Holly-Wood, Via Valtellina 74, Aprica"
          src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-9 w-9 text-oro" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          <p className="font-serif text-2xl text-inchiostro">Via Valtellina 74, Aprica</p>
          <button type="button" onClick={() => setAttiva(true)} className="btn btn-primario">
            Mostra la mappa
          </button>
          <p className="max-w-[36ch] text-xs text-cenere">
            La mappa è fornita da Google Maps, che può usare cookie propri. Si carica solo se la aprite.
          </p>
        </div>
      )}
    </div>
  );
}
