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

  const campo = 'campo';
  const etichetta = 'etichetta-campo';
  const cella = 'block min-w-0';

  return (
    <form
      className="su-chiaro grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-4 gap-y-4 bg-paper p-5 text-ink md:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.7fr)_minmax(0,0.7fr)_minmax(0,1.1fr)_auto] lg:items-end"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(href, '_blank', 'noopener');
      }}
      aria-label="Richiesta di disponibilità"
    >
      <label className={cella}>
        <span className={etichetta}>Arrivo</span>
        <DateInput className={campo} value={arrivo} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setArrivo(e.target.value)} />
      </label>
      <label className={cella}>
        <span className={etichetta}>Partenza</span>
        <DateInput className={campo} value={partenza} min={arrivo || new Date().toISOString().slice(0, 10)} onChange={(e) => setPartenza(e.target.value)} />
      </label>
      <label className={cella}>
        <span className={etichetta}>Adulti</span>
        <select className={campo} value={adulti} onChange={(e) => setAdulti(Number(e.target.value))}>
          {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className={cella}>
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
        className="btn btn-primario col-span-2 lg:col-span-1 !min-h-[52px]"
      >
        Chiedi su WhatsApp
      </button>
    </form>
  );
}
