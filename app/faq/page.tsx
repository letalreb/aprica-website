import type { Metadata } from 'next';
import FAQSection from '@/components/FAQSection';
import locales from '@/locales/it.json';
import { WHATSAPP_URL, TELEFONO_HREF } from '@/lib/contatti';
import Intestazione from '@/components/Intestazione';

export const metadata: Metadata = {
  title: 'Domande frequenti sugli appartamenti vacanze ad Aprica',
  description:
    'Distanza dagli impianti, box auto, check-in autonomo, dotazioni e prezzi degli appartamenti vacanze di Chalet Holly-Wood ad Aprica.',
  alternates: {
    canonical: '/faq/',
  },
  openGraph: {
    title: 'Domande frequenti | Chalet Holly-Wood, Aprica',
    description: 'Prezzi, distanza impianti, parcheggio, check-in e dotazioni dei nostri appartamenti indipendenti ad Aprica.',
    url: '/faq/',
    type: 'website',
    images: [
      {
        url: '/images/og-chalet-holly-wood.jpg',
        width: 1200,
        height: 630,
        alt: 'FAQ Chalet Holly-Wood',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Domande frequenti | Chalet Holly-Wood, Aprica',
    description: 'Prezzi, check-in, dotazioni e distanze dei nostri appartamenti indipendenti ad Aprica.',
    images: ['/images/og-chalet-holly-wood.jpg'],
  },
};

export default function FAQPage() {
  const faqs = [
    {
      question: locales.faq.q1,
      answer: locales.faq.a1,
    },
    {
      question: locales.faq.q2,
      answer: locales.faq.a2,
    },
    {
      question: locales.faq.q3,
      answer: locales.faq.a3,
    },
    {
      question: locales.faq.q4,
      answer: locales.faq.a4,
    },
    {
      question: locales.faq.q5,
      answer: locales.faq.a5,
    },
    {
      question: locales.faq.q6,
      answer: locales.faq.a6,
    },
    {
      question: locales.faq.q7,
      answer: locales.faq.a7,
    },
    {
      question: locales.faq.q8,
      answer: locales.faq.a8,
    },
  ];

  return (
    <>
      <Intestazione
        percorso="Domande frequenti"
        titolo="Tutto quello che c’è da sapere prima di partire"
        riga="Distanze, parcheggio, arrivo, dotazioni e prezzi: le risposte alle domande che ci fanno più spesso."
      />
      <section className="pb-[var(--section-gap)] pt-[var(--section-gap-s)]" aria-label="Domande e risposte">
        <div className="container griglia">
          <div className="col-span-12 lg:col-span-9 lg:col-start-4">
            <FAQSection faqs={faqs} lang="it" />
          </div>
        </div>
      </section>
      <section className="sezione-s fascia-paper-2" aria-labelledby="altre-domande">
        <div className="container flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="altre-domande">Avete altre domande?</h2>
            <p className="testo mt-3">Scriveteci: vi rispondiamo volentieri.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="/contatti/" className="btn btn-primario">Richiedi informazioni</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondario text-ink">WhatsApp</a>
            <a href={TELEFONO_HREF} className="btn btn-secondario text-ink">Chiama</a>
          </div>
        </div>
      </section>
    </>
  );
}
