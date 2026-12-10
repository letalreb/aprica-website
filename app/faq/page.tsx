import type { Metadata } from 'next';
import FAQSection from '@/components/FAQSection';
import locales from '@/locales/it.json';
import { WHATSAPP_URL, TELEFONO_HREF } from '@/lib/contatti';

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
      <section className="mx-auto max-w-[1400px] px-5 md:px-[5vw] pt-36 md:pt-44 pb-12">
        <nav aria-label="Percorso" className="mb-6 text-[13px] text-cenere">
          <ol className="flex gap-2">
            <li><a href="/" className="hover:text-inchiostro">Home</a></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-inchiostro">Domande frequenti</li>
          </ol>
        </nav>
        <p className="etichetta">Domande frequenti</p>
        <h1 className="mt-4 font-serif text-[2.8rem] md:text-[4.4rem] leading-[1.02] text-inchiostro max-w-4xl">Tutto quello che c’è da sapere prima di partire.</h1>
        <p className="mt-6 max-w-[60ch] text-[17px] leading-[1.75] text-cenere">Distanze, parcheggio, arrivo, dotazioni e prezzi: le risposte alle domande che ci fanno più spesso.</p>
      </section>
      <div className="mx-auto max-w-[1000px] px-5 md:px-[5vw] pb-20">
        <FAQSection faqs={faqs} lang="it" />
        <div className="mt-16 border-t border-linea pt-10">
          <p className="font-serif text-[1.9rem] text-inchiostro">Avete altre domande?</p>
          <p className="mt-2 text-cenere">Scriveteci: vi rispondiamo volentieri.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="/contatti/" className="btn btn-primario">Richiedi informazioni</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondario text-inchiostro">WhatsApp</a>
            <a href={TELEFONO_HREF} className="btn btn-secondario text-inchiostro">Chiama</a>
          </div>
        </div>
      </div>
    </>
  );
}
