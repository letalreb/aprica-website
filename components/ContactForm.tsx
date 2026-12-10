'use client';

import { useEffect, useState } from 'react';
import { FORMSUBMIT_ENDPOINT, WEB3FORMS_KEY, WHATSAPP_URL } from '@/lib/contatti';
import DateInput from '@/components/DateInput';

export const OPZIONI_APPARTAMENTO = ['Non ho preferenze', 'Larice', 'Betulla', 'Cembro', 'Abete', 'Intero chalet'];

type Stato = 'idle' | 'invio' | 'ok' | 'errore';

function testoWhatsApp(d: Record<string, FormDataEntryValue>) {
  const righe = [
    'Buongiorno, vorrei informazioni sullo Chalet Holly-Wood.',
    d.nome && `Nome: ${d.nome}`,
    d.appartamento && d.appartamento !== 'Non ho preferenze' && `Appartamento: ${d.appartamento}`,
    d.arrivo && `Arrivo: ${d.arrivo}`,
    d.partenza && `Partenza: ${d.partenza}`,
    d.ospiti && `Ospiti: ${d.ospiti}`,
    d.messaggio && `${d.messaggio}`,
  ].filter(Boolean);
  return `${WHATSAPP_URL}?text=${encodeURIComponent(righe.join('\n'))}`;
}

async function invia(dati: Record<string, FormDataEntryValue>) {
  const oggetto = `Richiesta info Chalet Holly-Wood – ${dati.nome ?? ''}`;
  const { _honey, privacy, ...campi } = dati;
  const [url, corpo] = WEB3FORMS_KEY
    ? ['https://api.web3forms.com/submit', { access_key: WEB3FORMS_KEY, subject: oggetto, from_name: 'Sito Chalet Holly-Wood', ...campi }]
    : [FORMSUBMIT_ENDPOINT, { ...campi, _subject: oggetto, _template: 'table', _captcha: 'false' }];
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(corpo),
      signal: ctrl.signal,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.success === 'false' || json.success === false) throw new Error('invio fallito');
  } finally {
    clearTimeout(timer);
  }
}

const campo =
  'w-full bg-white border border-linea px-4 py-3 text-[15px] text-inchiostro placeholder:text-cenere/70 focus:outline-none focus:border-oro';
const label = 'block text-[12px] uppercase tracking-[0.14em] text-cenere mb-2';

export default function ContactForm({ appartamento = 'Non ho preferenze' }: { appartamento?: string }) {
  const [stato, setStato] = useState<Stato>('idle');
  const [scelta, setScelta] = useState(appartamento);
  // Preselezione da link, es. /contatti/?appartamento=Intero%20chalet
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('appartamento');
    if (q && OPZIONI_APPARTAMENTO.includes(q)) setScelta(q);
  }, []);
  const [arrivo, setArrivo] = useState('');
  const [ultimi, setUltimi] = useState<Record<string, FormDataEntryValue>>({});
  const oggi = new Date().toISOString().slice(0, 10);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const dati = Object.fromEntries(new FormData(form).entries());
    if (dati._honey) return; // bot
    setStato('invio');
    setUltimi(dati);
    try {
      await invia(dati);
      setStato('ok');
      form.reset();
      setArrivo('');
    } catch {
      setStato('errore');
    }
  }

  if (stato === 'ok') {
    return (
      <div className="bg-white text-inchiostro p-8 md:p-10 border border-linea">
        <p className="font-serif text-3xl">Grazie, abbiamo ricevuto la vostra richiesta.</p>
        <p className="mt-3 text-cenere">
          Non è ancora una prenotazione: verifichiamo la disponibilità e vi inviamo una proposta personalizzata il prima possibile. Se avete fretta, scriveteci anche su WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setStato('idle')}
          className="mt-6 text-[13px] uppercase tracking-[0.14em] text-oro underline underline-offset-4"
        >
          Invia un’altra richiesta
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white text-inchiostro p-6 md:p-10 border border-linea grid sm:grid-cols-2 gap-5"
      aria-label="Richiesta informazioni"
    >
      <div>
        <label htmlFor="cf-nome" className={label}>Nome e cognome *</label>
        <input id="cf-nome" name="nome" required autoComplete="name" className={campo} />
      </div>
      <div>
        <label htmlFor="cf-email" className={label}>Email *</label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" className={campo} />
      </div>
      <div>
        <label htmlFor="cf-tel" className={label}>Telefono (facoltativo)</label>
        <input id="cf-tel" name="telefono" type="tel" autoComplete="tel" className={campo} />
      </div>
      <div>
        <label htmlFor="cf-app" className={label}>Appartamento desiderato</label>
        <select id="cf-app" name="appartamento" value={scelta} onChange={(e) => setScelta(e.target.value)} className={campo}>
          {OPZIONI_APPARTAMENTO.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="cf-arrivo" className={label}>Data di arrivo</label>
        <DateInput id="cf-arrivo" name="arrivo" min={oggi} value={arrivo} onChange={(e) => setArrivo(e.target.value)} className={campo} />
      </div>
      <div>
        <label htmlFor="cf-partenza" className={label}>Data di partenza</label>
        <DateInput id="cf-partenza" name="partenza" min={arrivo || oggi} className={campo} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-ospiti" className={label}>Numero di ospiti</label>
        <input id="cf-ospiti" name="ospiti" placeholder="Es. 2 adulti e 2 bambini (5 e 8 anni)" className={campo} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-msg" className={label}>Messaggio *</label>
        <textarea id="cf-msg" name="messaggio" required rows={4} className={campo} />
      </div>

      {/* trappola per bot, invisibile alle persone */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <label className="sm:col-span-2 flex gap-3 items-start text-[14px] text-cenere">
        <input type="checkbox" name="privacy" value="accettata" required className="mt-1 accent-[#9C5B2E]" />
        <span>
          Ho letto l’<a href="/privacy/" target="_blank" className="underline underline-offset-2 text-inchiostro">informativa privacy</a> e acconsento al trattamento dei miei dati per ricevere una risposta a questa richiesta. *
        </span>
      </label>

      <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={stato === 'invio'}
          className="btn btn-primario disabled:opacity-60"
        >
          {stato === 'invio' ? 'Invio…' : 'Richiedi disponibilità'}
        </button>
        {stato === 'errore' && (
          <div className="text-[14px] text-[#A33A2B]" role="alert">
            <p>L’invio non è riuscito. Mandateci la stessa richiesta su WhatsApp, è già compilata:</p>
            <a
              href={testoWhatsApp(ultimi)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex bg-inchiostro text-white px-6 py-3 text-[13px] tracking-[0.14em] uppercase"
            >
              Invia su WhatsApp
            </a>
          </div>
        )}
      </div>
    </form>
  );
}
