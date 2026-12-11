import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import Mappa, { INDICAZIONI_URL } from '@/components/Mappa';
import Intestazione from '@/components/Intestazione';
import RichDataGenerator, { generateBreadcrumbSchema } from '@/components/RichDataGenerator';
import { WHATSAPP_URL, TELEFONO, TELEFONO_HREF } from '@/lib/contatti';

export const metadata: Metadata = {
  title: 'Richiedi disponibilità – Appartamenti vacanze ad Aprica',
  description:
    'Richiedete la disponibilità degli appartamenti di Chalet Holly-Wood ad Aprica, o dell’intero chalet per gruppi fino a 20 ospiti: modulo, WhatsApp o telefono. Via Valtellina 74, Aprica (SO).',
  alternates: { canonical: '/contatti/' },
};


export default function ContattiPage() {
  return (
    <>
      <RichDataGenerator data={generateBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Contatti' }])} />
      <Intestazione
        percorso="Contatti"
        titolo="Richiedi disponibilità"
        riga="La vostra prossima vacanza comincia da qui."
      />
      <section className="pb-[var(--section-gap)] pt-[var(--section-gap-s)]" aria-label="Richiesta e recapiti">
        <div className="container griglia gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <p className="testo">
              Raccontateci quando vorreste partire e quante persone sarete: vi aiuteremo a individuare l’appartamento più adatto e
              vi invieremo una proposta personalizzata. La richiesta non è vincolante e non equivale a una prenotazione.
            </p>
            <dl className="mt-10 border-t border-rule">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-4">
                <dt className="text-muted">WhatsApp</dt>
                <dd><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link whitespace-nowrap">{TELEFONO}</a></dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-4">
                <dt className="text-muted">Telefono</dt>
                <dd><a href={TELEFONO_HREF} className="link whitespace-nowrap">{TELEFONO}</a></dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-4">
                <dt className="text-muted">Indirizzo</dt>
                <dd className="text-right text-ink">Via Valtellina 74, 23031 Aprica (SO)</dd>
              </div>
            </dl>
            <a href={INDICAZIONI_URL} target="_blank" rel="noopener noreferrer" className="link mt-6 inline-block">
              Indicazioni stradali
            </a>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </section>
      <section className="pb-[var(--section-gap)]" aria-label="Mappa">
        <div className="container">
          <Mappa className="aspect-[4/3] md:aspect-[21/9]" />
        </div>
      </section>
    </>
  );
}
