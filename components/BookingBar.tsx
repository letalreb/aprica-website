'use client';

import { useState } from 'react';

import { WHATSAPP } from '@/lib/contatti';
import DateInput from '@/components/DateInput';
const APPARTAMENTI = ['Non ho preferenze', 'Larice', 'Betulla', 'Cembro', 'Abete', 'Intero chalet'];

function fmt(d: string) {
  if (!d) return '';
  const [y, m, g] = d.split('-');
  return `${g}/${m}/${y}`;
}

// Richiesta di disponibilità: compone un messaggio WhatsApp già pronto.
export default function BookingBar() {
  const [arrivo, setArrivo] = useState('');
  const [partenza, setPartenza] = useState('');
  const [adulti, setAdulti] = useState(2);
  const [bambini, setBambini] = useState(0);
  const [app, setApp] = useState('Non ho preferenze');

  const testo = [
    'Buongiorno, vorrei sapere se è libero uno chalet Holly-Wood',
    arrivo || partenza ? `dal ${fmt(arrivo) || '…'} al ${fmt(partenza) || '…'}` : '',
    `per ${adulti} adult${adulti === 1 ? 'o' : 'i'}${bambini ? ` e ${bambini} bambin${bambini === 1 ? 'o' : 'i'}` : ''}`,
    app !== 'Non ho preferenze' ? `(appartamento ${app})` : '',
  ]
    .filter(Boolean)
    .join(' ');
  const href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(testo + '. Grazie!')}`;

  const campo = 'block w-full bg-transparent text-inchiostro font-semibold text-[15px] focus:outline-none';
  const etichetta = 'block text-[11px] tracking-[0.14em] uppercase text-cenere mb-1';
  const cella = 'px-5 py-4 border-linea';

  return (
    <form
      className="relative z-10 -mt-12 lg:-mt-11 mx-4 md:mx-[5vw] bg-white grid grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_0.8fr_1fr_auto] shadow-[0_24px_48px_-24px_rgba(48,51,47,0.45)] max-w-[1400px] lg:mx-auto lg:w-[90vw]"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(href, '_blank', 'noopener');
      }}
      aria-label="Richiesta di disponibilità"
    >
      <label className={`${cella} border-r border-b lg:border-b-0`}>
        <span className={etichetta}>Arrivo</span>
        <DateInput className={campo} value={arrivo} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setArrivo(e.target.value)} />
      </label>
      <label className={`${cella} border-b lg:border-b-0 lg:border-r`}>
        <span className={etichetta}>Partenza</span>
        <DateInput className={campo} value={partenza} min={arrivo || new Date().toISOString().slice(0, 10)} onChange={(e) => setPartenza(e.target.value)} />
      </label>
      <label className={`${cella} border-r border-b lg:border-b-0`}>
        <span className={etichetta}>Adulti</span>
        <select className={campo} value={adulti} onChange={(e) => setAdulti(Number(e.target.value))}>
          {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className={`${cella} border-b lg:border-b-0 lg:border-r`}>
        <span className={etichetta}>Bambini</span>
        <select className={campo} value={bambini} onChange={(e) => setBambini(Number(e.target.value))}>
          {Array.from({ length: 11 }, (_, i) => i).map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className={`${cella} col-span-2 lg:col-span-1`}>
        <span className={etichetta}>Appartamento</span>
        <select className={campo} value={app} onChange={(e) => setApp(e.target.value)}>
          {APPARTAMENTI.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="btn btn-primario col-span-2 lg:col-span-1 !min-h-[64px]"
      >
        Chiedi su WhatsApp
      </button>
    </form>
  );
}
