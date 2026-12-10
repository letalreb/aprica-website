import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import Mappa, { INDICAZIONI_URL } from '@/components/Mappa';
import RichDataGenerator, { generateBreadcrumbSchema } from '@/components/RichDataGenerator';
import { WHATSAPP_URL, TELEFONO, TELEFONO_HREF } from '@/lib/contatti';

export const metadata: Metadata = {
  title: 'Richiedi disponibilità – Appartamenti vacanze ad Aprica',
  description:
    'Richiedete la disponibilità degli appartamenti di Chalet Holly-Wood ad Aprica, o dell’intero chalet per gruppi fino a 20 ospiti: modulo, WhatsApp o telefono. Via Valtellina 74, Aprica (SO).',
  alternates: { canonical: '/contatti/' },
};

const sezione = 'mx-auto max-w-[1400px] px-5 md:px-[5vw]';

export default function ContattiPage() {
  return (
    <>
      <RichDataGenerator data={generateBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Contatti' }])} />
      <section className={`${sezione} pt-36 md:pt-44 pb-24 grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
        <div>
          <nav aria-label="Percorso" className="mb-6 text-[13px] text-cenere">
            <ol className="flex gap-2">
              <li><a href="/" className="hover:text-inchiostro">Home</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-inchiostro">Contatti</li>
            </ol>
          </nav>
          <p className="etichetta">Richiedi disponibilità</p>
          <h1 className="mt-4 font-serif text-[2.8rem] md:text-[4.2rem] leading-[1.02] text-inchiostro">
            La vostra prossima vacanza comincia da qui.
          </h1>
          <p className="mt-6 text-[17px] leading-[1.75] text-cenere max-w-[46ch]">
            Raccontateci quando vorreste partire e quante persone sarete: vi aiuteremo a individuare l’appartamento più adatto
            e vi invieremo una proposta personalizzata. La richiesta non è vincolante e non equivale a una prenotazione.
          </p>
          <dl className="mt-10 space-y-6 text-[15px]">
            <div>
              <dt className="etichetta">WhatsApp</dt>
              <dd className="mt-1">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-lg text-inchiostro underline-offset-4 hover:underline">{TELEFONO}</a>
              </dd>
            </div>
            <div>
              <dt className="etichetta">Telefono</dt>
              <dd className="mt-1">
                <a href={TELEFONO_HREF} className="text-lg text-inchiostro underline-offset-4 hover:underline">{TELEFONO}</a>
              </dd>
            </div>
            <div>
              <dt className="etichetta">Indirizzo</dt>
              <dd className="mt-1 text-lg text-inchiostro">Via Valtellina 74, 23031 Aprica (SO)</dd>
              <dd className="mt-2">
                <a href={INDICAZIONI_URL} target="_blank" rel="noopener noreferrer" className="link-freccia">
                  Indicazioni stradali <span aria-hidden="true">→</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </section>
      <section className={`${sezione} pb-24`} aria-label="Mappa">
        <Mappa className="aspect-[4/3] md:aspect-[21/9]" />
      </section>
    </>
  );
}
