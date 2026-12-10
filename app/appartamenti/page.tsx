import type { Metadata } from 'next';
import appartamentiData from '@/data/appartamenti.json';
import CardAppartamento from '@/components/CardAppartamento';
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

const sezione = 'mx-auto max-w-[1400px] px-5 md:px-[5vw]';

export default function AppartamentiPage() {
  const { appartamenti } = appartamentiData;
  const breadcrumb = generateBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Appartamenti' }]);

  return (
    <>
      <RichDataGenerator data={breadcrumb} />
      <section className={`${sezione} pt-36 md:pt-44 pb-14`}>
        <nav aria-label="Percorso" className="mb-6 text-[13px] text-cenere">
          <ol className="flex gap-2">
            <li><a href="/" className="hover:text-inchiostro">Home</a></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-inchiostro">Appartamenti</li>
          </ol>
        </nav>
        <p className="etichetta">Gli appartamenti</p>
        <h1 className="mt-4 font-serif text-[2.8rem] md:text-[4.6rem] leading-[1.02] text-inchiostro max-w-4xl">
          Quattro appartamenti. Un’unica idea di ospitalità.
        </h1>
        <p className="mt-6 max-w-[60ch] text-[17px] leading-[1.75] text-cenere">
          Spazi indipendenti, atmosfere di montagna e il comfort di sentirsi a casa. Due bilocali per coppie e piccole
          famiglie, due trilocali in mansarda per chi viaggia in sei: scegliete quello che fa per voi, oppure l’intero chalet.
        </p>
      </section>

      <section aria-label="Elenco appartamenti" className={`${sezione} pb-20 grid gap-6 sm:grid-cols-2 xl:grid-cols-4`}>
        {appartamenti.map((apt) => (
          <div key={apt.slug} className="rivela">
            <CardAppartamento apt={apt} titoloLivello={2} />
          </div>
        ))}
      </section>

      <section aria-labelledby="gruppo" className="su-scuro bg-bosco text-avorio">
        <div className={`${sezione} py-20 md:py-24 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end`}>
          <div className="rivela">
            <p className="etichetta !text-avorio/70">Intero chalet</p>
            <h2 id="gruppo" className="mt-4 font-serif text-[2.3rem] md:text-[3.4rem] leading-[1.05] !text-avorio">
              Una vacanza da condividere.
            </h2>
            <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.75] text-avorio/80">
              Con i quattro appartamenti, Chalet Holly-Wood accoglie fino a 20 ospiti: famiglie numerose, gruppi di amici e
              occasioni speciali, ognuno con il proprio spazio e la libertà di ritrovarsi quando si desidera.
            </p>
          </div>
          <a href="/contatti/?appartamento=Intero%20chalet" className="btn btn-chiaro md:justify-self-end">
            Richiedi una proposta per il gruppo
          </a>
        </div>
      </section>

      <section aria-labelledby="comfort" className={`${sezione} py-20 md:py-24`}>
        <h2 id="comfort" className="font-serif text-[2.1rem] md:text-[2.8rem] text-inchiostro">In tutti gli appartamenti</h2>
        <ul className="mt-10 grid grid-cols-2 gap-px border border-linea bg-linea sm:grid-cols-3">
          {COMFORT.map((c) => (
            <li key={c.nome} className="flex flex-col items-start gap-3 bg-white p-5 last:col-span-2 sm:last:col-span-1 md:flex-row md:items-center md:p-6">
              <span className="text-bosco"><IconaComfort nome={c.nome} /></span>
              <span className="text-[15px] text-inchiostro">{c.label}</span>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-linea pt-10">
          <p className="font-serif text-[1.8rem] text-inchiostro">Avete già in mente le date?</p>
          <a href="/contatti/" className="btn btn-primario">Richiedi disponibilità</a>
        </div>
      </section>
    </>
  );
}
