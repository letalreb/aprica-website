import type { Metadata } from 'next';
import RichDataGenerator, { generateBreadcrumbSchema } from '@/components/RichDataGenerator';

export const metadata: Metadata = {
  title: 'Vacanze in montagna ad Aprica: cosa fare in inverno e in estate',
  description:
    'Cosa fare ad Aprica, in Valtellina: circa 50 km di piste e la Superpanoramica illuminata d’inverno, sentieri, Pian di Gembro e l’Osservatorio eco-faunistico d’estate. A pochi passi da Chalet Holly-Wood.',
  alternates: { canonical: '/aprica/' },
};

const sezione = 'mx-auto max-w-[1400px] px-5 md:px-[5vw]';

const inverno = [
  ['Sci per tutti', 'Circa 50 km di piste collegate, dalle facili per chi inizia alle più impegnative della Magnolta, con scuole sci e campi scuola per i bambini.'],
  ['Sci la sera', 'La Superpanoramica del Baradello è illuminata: una lunga discesa sotto le luci, quando il resto della giornata è già finito.'],
  ['Ciaspole e fondo', 'I boschi intorno al paese e la piana di Pian di Gembro si percorrono con le ciaspole o con gli sci da fondo.'],
];
const estate = [
  ['Sentieri e cabinovia', 'Passeggiate nei boschi e la cabinovia verso la Magnolta, per salire in quota anche con i bambini.'],
  ['Pian di Gembro', 'Una riserva naturale con una torbiera d’alta quota, da scoprire a piedi lungo il sentiero che la attraversa.'],
  ['Osservatorio eco-faunistico', 'Un’area protetta dove osservare da vicino la fauna alpina, compresi gli orsi bruni. Le visite seguono gli orari dell’Osservatorio.'],
  ['In bicicletta', 'Il Passo del Mortirolo, una delle salite più famose del ciclismo, e le strade della Valtellina per chi ama pedalare.'],
];
const dintorni = [
  ['Trenino Rosso del Bernina', 'Da Tirano parte il Trenino Rosso, patrimonio UNESCO, che attraversa le Alpi fino in Svizzera.'],
  ['La Valtellina', 'Paesi, vigneti terrazzati e cucina di montagna: pizzoccheri, sciatt e formaggi della valle.'],
];

function Blocco({ titolo, voci }: { titolo: string; voci: string[][] }) {
  return (
    <section className="rivela border-t border-linea pt-10">
      <h2 className="font-serif text-[2.2rem] md:text-[2.8rem] text-inchiostro">{titolo}</h2>
      <dl className="mt-8 grid gap-8 md:grid-cols-2">
        {voci.map(([t, d]) => (
          <div key={t}>
            <dt className="font-serif text-[1.6rem] text-inchiostro">{t}</dt>
            <dd className="mt-2 text-[16px] leading-[1.75] text-cenere">{d}</dd>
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
      <section className="relative h-[70svh] min-h-[480px] overflow-hidden bg-antracite">
        <img src="/images/foto-2026/terrazza-fuoco-tramonto.webp" alt="La terrazza dello chalet al tramonto, con le montagne innevate" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/65" aria-hidden="true" />
        <div className={`${sezione} relative flex h-full flex-col justify-end pb-14 text-white`}>
          <nav aria-label="Percorso" className="mb-6 text-[13px] text-white/80">
            <ol className="flex gap-2">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">Vivere Aprica</li>
            </ol>
          </nav>
          <p className="etichetta !text-white/85">Aprica · Valtellina</p>
          <h1 className="mt-3 font-serif text-[2.9rem] md:text-[5rem] leading-[1.0]">La montagna da vivere, con i propri tempi.</h1>
        </div>
      </section>

      <div className={`${sezione} py-20 md:py-28 space-y-20`}>
        <p className="rivela max-w-[60ch] text-[18px] leading-[1.8] text-cenere">
          Aprica si trova tra la Valtellina e la Val Camonica, a circa 1.200 metri di quota. D’inverno è una stazione sciistica
          adatta a tutti, d’estate un punto di partenza per sentieri, natura e bicicletta. Ecco qualche idea per le vostre
          giornate.
        </p>
        <Blocco titolo="In inverno" voci={inverno} />
        <Blocco titolo="In estate" voci={estate} />
        <Blocco titolo="Nei dintorni" voci={dintorni} />
        <p className="text-[14px] text-cenere">
          Orari, aperture degli impianti e calendari delle attività cambiano di stagione in stagione: vi consigliamo di
          verificarli prima della partenza sui siti ufficiali.
        </p>
        <div className="flex flex-col items-start gap-4 border-t border-linea pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-[1.9rem] text-inchiostro">Il punto di partenza ideale? Una casa in montagna.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="/appartamenti/" className="btn btn-secondario text-inchiostro">Scopri gli appartamenti</a>
            <a href="/contatti/" className="btn btn-primario">Richiedi disponibilità</a>
          </div>
        </div>
      </div>
    </>
  );
}
