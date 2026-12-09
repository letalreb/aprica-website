import type { Metadata } from 'next';
import appartamentiData from '@/data/appartamenti.json';
import locales from '@/locales/it.json';
import FullPhoto from '@/components/FullPhoto';
import HomeSlideshow from '@/components/HomeSlideshow';

export const metadata: Metadata = {
  title: 'Appartamenti Indipendenti ad Aprica',
  description:
    '4 appartamenti indipendenti ad Aprica, senza reception né aree condivise, per un totale di 20 posti letto. A soli 800 metri dagli impianti sciistici, con box auto privato e ogni comfort.',
  alternates: { canonical: '/' },
};

const dotazioni = [
  'Lavatrice e lavastoviglie',
  'Cucina a induzione e frigo',
  'Wi-Fi veloce, Netflix e TV',
  'Bagno con doccia',
  'Riscaldamento autonomo',
  'Box auto privato',
];

const distanze = [
  { luogo: 'Impianti di risalita', valore: '800 m', nota: 'Funivia Aprica-Magnolta, 10 minuti a piedi' },
  { luogo: 'Centro del paese', valore: '200 m', nota: 'Negozi, ristoranti e servizi' },
  { luogo: 'Trenino del Bernina', valore: '35 km', nota: 'Patrimonio UNESCO, partenza da Tirano' },
];

const kicker = 'mt-4 flex flex-wrap gap-x-6 gap-y-1 text-oro font-semibold';

export default function HomePage() {
  const { appartamenti } = appartamentiData;
  const totalBeds = appartamenti.reduce((sum, apt) => sum + apt.postiLetto, 0);

  return (
    <>
      {/* 1. Apertura */}
      <FullPhoto
        src="/images/foto-2026/casa-autunno-balconi.webp"
        alt="La casa Chalet Holly-Wood in larice, con i balconi in legno, tra i boschi d’autunno di Aprica"
        position="center 40%"
        priority
        tall
      >
        <h1 className="font-serif text-crema text-[3.25rem] sm:text-7xl lg:text-[7rem] font-medium leading-[0.92] tracking-[-0.01em] max-w-5xl text-balance">
          Uno chalet di larice ai piedi del bosco
        </h1>
        <p className="mt-5 max-w-xl text-lg text-crema/85 leading-relaxed">
          Quattro appartamenti, ognuno con la sua porta, il suo box e il suo pezzo di terrazzo. Le piste sono a dieci minuti a piedi.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a href="#appartamenti" className="inline-flex justify-center bg-oro text-notte px-8 py-4 font-semibold hover:bg-oro-chiaro">
            Vedi gli appartamenti
          </a>
          <a
            href="mailto:info@apricamountainlodge.it"
            className="inline-flex justify-center border border-crema/50 text-crema px-8 py-4 font-semibold hover:border-oro hover:text-oro"
          >
            Chiedi le date libere
          </a>
        </div>
      </FullPhoto>

      {/* 2. Testo */}
      <section className="container mx-auto px-6 md:px-12 py-16 md:py-28">
        <div className="grid md:grid-cols-2 gap-8 md:gap-20 items-start">
          <h2 className="font-serif text-[2.6rem] md:text-6xl font-medium leading-[1.02] text-balance">
            Ogni appartamento è una casa a sé
          </h2>
          <div className="space-y-5 text-lg leading-[1.7] text-crema/80 max-w-[58ch]">
            <p>{locales.home.intro}</p>
            <p>{locales.home.description1}</p>
          </div>
        </div>
      </section>

      {/* Slideshow */}
      <HomeSlideshow />

      {/* 3. Terrazza */}
      <FullPhoto
        src="/images/foto-2026/terrazza-fuoco-campanile.webp"
        alt="Il braciere acceso sulla terrazza, con il paese e il campanile sullo sfondo"
        position="center 55%"
        split
      >
        <h2 className="font-serif text-crema text-[2.75rem] md:text-7xl font-medium leading-[0.98] max-w-3xl text-balance">
          La terrazza, con il campanile di fronte
        </h2>
        <p className="mt-4 max-w-xl text-lg text-crema/85">
          Ogni appartamento ha il suo terrazzo o spazio esterno. Dietro c’è il bosco, davanti il paese e la valle.
        </p>
        <div className={kicker}>
          <span>{totalBeds} posti letto</span>
          <span>{appartamenti.length} appartamenti</span>
          <span>Box privato</span>
        </div>
      </FullPhoto>

      {/* 4. Dotazioni */}
      <section className="container mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-8 md:gap-20">
          <h2 className="font-serif text-[2.6rem] md:text-6xl font-medium leading-[1.02]">In ogni appartamento</h2>
          <ul className="grid sm:grid-cols-2 gap-x-10 border-t border-oro/25">
            {dotazioni.map((d) => (
              <li key={d} className="flex items-center gap-4 py-4 border-b border-oro/25 text-lg text-crema/90">
                <span className="block h-2 w-2 rotate-45 border border-oro shrink-0" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Aprica tutto l'anno */}
      <section aria-labelledby="stagioni-heading" className="bg-legno border-y border-oro/30">
        <div className="container mx-auto px-6 md:px-12 py-16 md:py-24">
          <h2 id="stagioni-heading" className="font-serif text-[2.6rem] md:text-6xl font-medium leading-[1.02] max-w-3xl">
            Aprica, tutto l’anno
          </h2>
          <p className="mt-5 text-lg text-crema/80 max-w-[60ch] leading-relaxed">
            Si viene per la neve e si torna d’estate, o il contrario. Per le famiglie, per chi fa sport, per chi vuole solo staccare.
          </p>
          <div className="mt-12 grid md:grid-cols-2 gap-x-16 gap-y-12">
            <div className="border-t border-oro/40 pt-6">
              <h3 className="font-serif text-4xl text-oro">D’inverno</h3>
              <ul className="mt-5 space-y-3 text-lg text-crema/85 leading-relaxed">
                <li>Oltre 50 km di piste in quattro zone collegate, dalle azzurre per chi inizia alle nere della Magnolta.</li>
                <li>Scuole sci, snowpark per i bambini e campetti con skilift per i primi passi sulla neve.</li>
                <li>Sci di fondo verso Pian di Gembro e Trivigno, ciaspolate nel bosco, pattinaggio sul ghiaccio.</li>
                <li>La sera si scia ancora: la Superpanoramica al Baradello è illuminata.</li>
              </ul>
            </div>
            <div className="border-t border-oro/40 pt-6">
              <h3 className="font-serif text-4xl text-oro">D’estate</h3>
              <ul className="mt-5 space-y-3 text-lg text-crema/85 leading-relaxed">
                <li>Sentieri nel bosco, la cabinovia verso la Magnolta e il lago Palabione, il panorama dal Monte della Croce al tramonto.</li>
                <li>La riserva naturale di Pian di Gembro, a piedi, a cavallo o in fat bike.</li>
                <li>L’Osservatorio eco-faunistico, con camosci, stambecchi e orsi bruni: visite guidate al mattino, su prenotazione.</li>
                <li>Il Passo del Mortirolo per chi va in bici, il tiro con l’arco per i bambini dai 5 anni, il parco giochi lungo il torrente.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Appartamenti */}
      <div id="appartamenti" className="scroll-mt-20">
        <FullPhoto
          src="/images/foto-2026/casa-autunno-balconi-dettaglio.webp"
          alt="Facciata con i balconi in legno degli appartamenti"
          position="center 55%"
        >
          <h2 className="font-serif text-crema text-[2.75rem] md:text-7xl font-medium leading-[0.98]">Gli appartamenti</h2>
          <p className="mt-4 max-w-xl text-lg text-crema/85">
            Larice e Betulla, bilocali da quattro posti; Cembro e Abete, trilocali da sei. Scegliete in base a quanti siete: le dotazioni sono le stesse.
          </p>
        </FullPhoto>
      </div>
      <section aria-label="Elenco appartamenti" className="container mx-auto px-6 md:px-12 pb-16 md:pb-24">
        <ul className="border-t border-oro/25 md:grid md:grid-cols-2 md:gap-x-16">
          {appartamenti.map((apt) => (
            <li key={apt.slug} className="border-b border-oro/25">
              <a href={`/appartamento/${apt.slug}`} className="group grid grid-cols-[112px_1fr] md:grid-cols-[160px_1fr] gap-5 py-6 items-center">
                <img
                  src={apt.image}
                  alt={`${apt.nome}: interni`}
                  loading="lazy"
                  className="h-24 w-28 md:h-32 md:w-40 object-cover brightness-90 group-hover:brightness-100 transition"
                />
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-3xl font-medium text-crema group-hover:text-oro transition-colors leading-none">
                      {apt.nome.replace(/^Appartamento\s+/i, '')}
                    </h3>
                  </div>
                  <p className="mt-2 text-cenere">
                    {apt.postiLetto} ospiti, {apt.superficieMq} m²
                  </p>
                  <p className="mt-1 text-crema/70 line-clamp-1">{apt.descrizione}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Posizione */}
      <FullPhoto
        src="/images/esterni/esterno-terrazza-autunno.webp"
        alt="Il lato della casa con l'ingresso indipendente, in autunno"
        position="center 40%"
        split
      >
        <h2 className="font-serif text-crema text-[2.75rem] md:text-7xl font-medium leading-[0.98] max-w-3xl">
          A dieci minuti a piedi dalle piste
        </h2>
        <p className="mt-4 max-w-xl text-lg text-crema/85">
          Si esce di casa con gli sci in spalla e si arriva alla funivia. Il centro è a 200 metri, il bar proprio sotto casa.
        </p>
      </FullPhoto>
      <section aria-labelledby="location-heading" className="container mx-auto px-6 md:px-12 pb-16 md:pb-24">
        <h2 id="location-heading" className="sr-only">Distanze</h2>
        <ul className="border-t border-oro/25 md:grid md:grid-cols-3 md:gap-x-12">
          {distanze.map((d) => (
            <li key={d.luogo} className="py-6 border-b border-oro/25">
              <span className="font-serif text-4xl text-oro">{d.valore}</span>
              <h3 className="mt-1 font-serif text-2xl text-crema">{d.luogo}</h3>
              <p className="text-cenere">{d.nota}</p>
            </li>
          ))}
        </ul>
        <address className="mt-6 not-italic text-cenere">Via Valtellina 74, 23031 Aprica (SO)</address>
      </section>

      {/* 7. Contatti */}
      <section className="bg-notte-profonda border-t border-oro/30">
        <div className="container mx-auto px-6 md:px-12 py-16 md:py-24 grid md:grid-cols-2 gap-8 items-end">
          <div>
            <h2 className="font-serif text-[2.6rem] md:text-6xl font-medium leading-[1.02]">Scriveteci per le date</h2>
            <p className="mt-4 text-lg text-crema/80 max-w-[48ch]">
              Diteci le date e in quanti siete. Vi risponde una persona, non un sistema di prenotazione.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
            <a
              href="https://wa.me/393331234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center bg-oro text-notte px-8 py-4 font-semibold hover:bg-oro-chiaro"
            >
              Scrivi su WhatsApp
            </a>
            <a
              href="mailto:info@apricamountainlodge.it"
              className="inline-flex justify-center border border-crema/50 px-8 py-4 font-semibold hover:border-oro hover:text-oro"
            >
              Invia un’email
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
