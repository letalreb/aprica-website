import type { Metadata } from 'next';
import appartamentiData from '@/data/appartamenti.json';
import CardAppartamento from '@/components/CardAppartamento';
import Intestazione from '@/components/Intestazione';
import IconaComfort, { COMFORT } from '@/components/IconeComfort';
import RichDataGenerator, { generateBreadcrumbSchema } from '@/components/RichDataGenerator';

export const metadata: Metadata = {
  title: 'Appartamenti in affitto ad Aprica: bilocali e trilocali',
  description:
    'Affitto appartamenti ad Aprica per l’inverno e l’estate: due bilocali da 4 ospiti e due trilocali mansardati da 6, o l’intero chalet fino a 20 ospiti. Box auto coperto e deposito sci.',
  alternates: { canonical: '/appartamenti/' },
  openGraph: {
    title: 'Appartamenti in affitto ad Aprica | Chalet Holly-Wood',
    description: 'Due bilocali da 4 ospiti e due trilocali mansardati da 6, o l’intero chalet fino a 20 ospiti.',
    url: '/appartamenti/',
    images: [{ url: '/images/og-chalet-holly-wood.jpg', width: 1200, height: 630, alt: 'Chalet Holly-Wood, appartamenti ad Aprica' }],
  },
};

export default function AppartamentiPage() {
  const { appartamenti } = appartamentiData;
  const breadcrumb = generateBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Appartamenti' }]);

  return (
    <>
      <RichDataGenerator data={breadcrumb} />
      <Intestazione
        percorso="Appartamenti"
        titolo="Quattro appartamenti, un’unica idea di ospitalità"
        riga="Due bilocali per coppie e piccole famiglie, due trilocali in mansarda per chi viaggia in sei, oppure l’intero chalet."
      />
      <section className="pb-[var(--section-gap)] pt-[var(--section-gap-s)]" aria-labelledby="elenco">
        <h2 id="elenco" className="visually-hidden">Gli appartamenti</h2>
        <ul className="container grid gap-x-[var(--gap-columns)] gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
          {appartamenti.map((apt, i) => (
            <li key={apt.slug} className="rivela">
              <CardAppartamento apt={apt} priorita={i < 2} />
            </li>
          ))}
        </ul>
      </section>

      <section className="sezione fascia-accent su-scuro" aria-labelledby="gruppo">
        <div className="container griglia gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <h2 id="gruppo">L’intero chalet</h2>
            <p className="statement mt-8">Una vacanza da condividere, fino a 20 ospiti.</p>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="testo">
              Con i quattro appartamenti, Chalet Holly-Wood accoglie famiglie numerose, gruppi di amici e occasioni speciali,
              ognuno con il proprio spazio e la libertà di ritrovarsi quando si desidera.
            </p>
            <a href="/contatti/?appartamento=Intero%20chalet" className="btn btn-chiaro mt-8">Proposta per gruppi</a>
          </div>
        </div>
      </section>

      <section className="sezione" aria-labelledby="comfort">
        <div className="container griglia gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="comfort">In tutti gli appartamenti</h2>
            <p className="lead mt-5">Tutto quello che serve. Niente di cui preoccuparsi.</p>
          </div>
          <ul className="col-span-12 grid border-t border-rule sm:grid-cols-2 sm:gap-x-[var(--gap-columns)] lg:col-span-7 lg:col-start-6">
            {COMFORT.map((c) => (
              <li key={c.nome} className="flex items-center gap-4 border-b border-rule py-4 sm:last:col-span-2">
                <span className="text-accent"><IconaComfort nome={c.nome} /></span>
                <span className="text-[length:var(--text-lead)] text-ink">{c.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="container mt-20 flex flex-col items-start gap-6 border-t border-rule pt-10 sm:flex-row sm:items-center sm:justify-between">
          <h2>Avete già in mente le date?</h2>
          <a href="/contatti/" className="btn btn-primario">Richiedi disponibilità</a>
        </div>
      </section>
    </>
  );
}
