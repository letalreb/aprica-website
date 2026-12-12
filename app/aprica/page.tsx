import type { Metadata } from 'next';
import RichDataGenerator, { generateBreadcrumbSchema } from '@/components/RichDataGenerator';

export const metadata: Metadata = {
  title: 'Vacanze in montagna ad Aprica: cosa fare in inverno e in estate',
  description:
    'Cosa fare ad Aprica, in Valtellina: circa 50 km di piste e la Superpanoramica illuminata d’inverno, sentieri, Pian di Gembro e l’Osservatorio eco-faunistico d’estate. A pochi passi da Chalet Holly-Wood.',
  alternates: { canonical: '/aprica/' },
};


const inverno = [
  ['Sci per tutti', 'Circa 50 km di piste collegate, dalle facili per chi inizia alle più impegnative della Magnolta, con scuole sci e campi scuola per i bambini.', 'Centro_del_paese_di_Aprica.jpg', 'Il centro di Aprica d’inverno'],
  ['Sci la sera', 'La Superpanoramica del Baradello è illuminata: una lunga discesa sotto le luci, quando il resto della giornata è già finito.'],
  ['Ciaspole e fondo', 'I boschi intorno al paese e la piana di Pian di Gembro si percorrono con le ciaspole o con gli sci da fondo.'],
];
const estate = [
  ['Sentieri e cabinovia', 'Passeggiate nei boschi e la cabinovia verso la Magnolta, per salire in quota anche con i bambini.', 'Panoramica_Aprica.jpg', 'Panoramica di Aprica e delle sue montagne'],
  ['Pian di Gembro', 'Una riserva naturale con una torbiera d’alta quota, da scoprire a piedi lungo il sentiero che la attraversa.'],
  ['Osservatorio eco-faunistico', 'Un’area protetta dove osservare da vicino la fauna alpina, compresi gli orsi bruni. Le visite seguono gli orari dell’Osservatorio.', 'Eurasian_brown_bear_(Ursus_arctos_arctos)_female_1.jpg', 'Un orso bruno (foto d’archivio, non dell’Osservatorio)'],
  ['In bicicletta', 'Il Passo del Mortirolo, una delle salite più famose del ciclismo, e le strade della Valtellina per chi ama pedalare.', 'Passo_del_Mortirolo.JPG', 'Il Passo del Mortirolo'],
];
const dintorni = [
  ['Trenino Rosso del Bernina', 'Da Tirano parte il Trenino Rosso, patrimonio UNESCO, che attraversa le Alpi fino in Svizzera.', 'Brusio_spiral_viaduct.jpg', 'Il Trenino Rosso sul viadotto elicoidale di Brusio'],
  ['La Valtellina', 'Paesi, vigneti terrazzati e cucina di montagna: pizzoccheri, sciatt e formaggi della valle.', 'Pizzoccheri_alla_Valtellinese3.jpg', 'Un piatto di pizzoccheri alla valtellinese'],
];

// Foto a licenza libera da Wikimedia Commons, caricate dal file originale con il link alla pagina (autore e licenza).
const commons = (file: string, w = 1200) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${w}`;
const paginaCommons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;

function Blocco({ titolo, voci }: { titolo: string; voci: string[][] }) {
  return (
    <section className="rivela griglia gap-y-8 border-t border-rule pt-10" aria-label={titolo}>
      <h2 className="col-span-12 lg:col-span-4">{titolo}</h2>
      <dl className="col-span-12 lg:col-span-8">
        {voci.map(([t, d, foto, alt]) => (
          <div key={t} className="grid gap-2 border-b border-rule py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-[var(--gap-columns)]">
            <dt className="font-serif text-[length:var(--text-title)] text-ink">{t}</dt>
            <dd className="testo">
              {d}
              {foto && (
                <figure className="mt-5">
                  <img
                    src={commons(foto)}
                    srcSet={`${commons(foto, 800)} 800w, ${commons(foto, 1200)} 1200w`}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    alt={alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="aspect-[3/2] w-full object-cover bg-paper-2"
                  />
                  <figcaption className="mt-2 text-[length:var(--text-sm)] text-muted">
                    {alt} · Foto:{' '}
                    <a href={paginaCommons(foto)} target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">
                      Wikimedia Commons, autore e licenza
                    </a>
                  </figcaption>
                </figure>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function ApricaPage() {
  return (
    <>
      <RichDataGenerator data={generateBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Vivere Aprica' }])} />
      <section className="su-foto relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink" aria-labelledby="titolo-aprica">
        <img src="/images/foto-2026/terrazza-fuoco-tramonto.webp" alt="La terrazza dello chalet al tramonto, con le montagne innevate" fetchPriority="high" className="foto absolute inset-0" />
        <div className="velo absolute inset-0" aria-hidden="true" />
        <div className="container relative pb-12 pt-40 md:pb-16">
          <nav aria-label="Percorso" className="mb-8 text-[length:var(--text-sm)] text-ondark-muted">
            <ol className="flex gap-2">
              <li><a href="/" className="hover:text-ondark hover:underline">Home</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ondark">Vivere Aprica</li>
            </ol>
          </nav>
          <h1 id="titolo-aprica">La montagna da vivere, con i propri tempi.</h1>
          <p className="lead mt-5 !text-ondark">Cosa fare ad Aprica d’inverno e d’estate, a pochi passi dallo chalet.</p>
        </div>
      </section>

      <div className="sezione">
        <div className="container space-y-20">
          <div>
          <p className="statement max-w-[24ch] !text-[length:var(--text-3xl)]">
            Aprica si trova tra la Valtellina e la Val Camonica, a circa 1.200 metri di quota.
          </p>
          <p className="testo mt-6 max-w-[60ch]">
            D’inverno è una stazione sciistica adatta a tutti, d’estate un punto di partenza per sentieri, natura e bicicletta.
            Ecco qualche idea per le vostre giornate.
          </p>
          </div>
          <Blocco titolo="In inverno" voci={inverno} />
          <Blocco titolo="In estate" voci={estate} />
          <Blocco titolo="Nei dintorni" voci={dintorni} />
          <p className="nota">
            Orari, aperture degli impianti e calendari delle attività cambiano di stagione in stagione: vi consigliamo di
            verificarli prima della partenza sui siti ufficiali.
          </p>
        </div>
      </div>

      <section className="sezione-s fascia-paper-2" aria-labelledby="partenza">
        <div className="container flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 id="partenza">Il punto di partenza: una casa in montagna</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="/appartamenti/" className="btn btn-secondario text-ink">Scopri gli appartamenti</a>
            <a href="/contatti/" className="btn btn-primario">Richiedi disponibilità</a>
          </div>
        </div>
      </section>
    </>
  );
}
