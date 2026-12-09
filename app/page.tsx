import type { Metadata } from 'next';
import appartamentiData from '@/data/appartamenti.json';
import locales from '@/locales/it.json';
import BookingBar from '@/components/BookingBar';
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

const inverno = [
  'Oltre 50 km di piste in quattro zone collegate, dalle azzurre per chi inizia alle nere della Magnolta.',
  'Scuole sci, snowpark per i bambini e campetti con skilift per i primi passi sulla neve.',
  'Fondo verso Pian di Gembro e Trivigno, ciaspolate nel bosco, pattinaggio sul ghiaccio.',
  'La sera si scia ancora: la Superpanoramica al Baradello è illuminata.',
];
const estate = [
  'Sentieri nel bosco, la cabinovia verso la Magnolta e il lago Palabione.',
  'La riserva naturale di Pian di Gembro, a piedi, a cavallo o in fat bike.',
  'L’Osservatorio eco-faunistico, con camosci, stambecchi e orsi bruni: visite guidate su prenotazione.',
  'Il Passo del Mortirolo per chi va in bici, il tiro con l’arco per i bambini dai 5 anni.',
];

const sezione = 'px-5 md:px-[5vw]';
const titolo = 'font-serif text-[2.6rem] md:text-[4.25rem] leading-[1.02] text-inchiostro';

export default function HomePage() {
  const { appartamenti } = appartamentiData;

  return (
    <>
      {/* Apertura */}
      <section className="relative h-[100svh] min-h-[620px] overflow-hidden bg-inchiostro">
        <img
          src="/images/foto-2026/casa-autunno-balconi.webp"
          alt="La casa Chalet Holly-Wood in larice, con i balconi in legno, tra i boschi d’autunno di Aprica"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent via-30% to-black/55" aria-hidden="true" />
        <div className={`absolute inset-x-0 bottom-[14vh] md:bottom-[12vh] ${sezione} text-white`}>
          <h1 className="font-serif text-[3.4rem] sm:text-7xl md:text-[7.5rem] leading-[0.92] max-w-5xl">
            Uno chalet di larice,
            <br />
            <i>ai piedi del bosco</i>
          </h1>
          <p className="mt-5 max-w-[44ch] text-[17px] text-white/90">
            Quattro appartamenti indipendenti ad Aprica. Le piste a dieci minuti a piedi, la valle davanti.
          </p>
        </div>
      </section>

      <BookingBar />

      {/* Introduzione */}
      <section className={`${sezione} py-20 md:py-28 grid md:grid-cols-2 gap-8 md:gap-[6vw] items-end`}>
        <div>
          <span className="etichetta">Chalet Holly-Wood · Aprica</span>
          <h2 className={`${titolo} mt-4`}>Ogni appartamento ha la sua porta, il suo box, il suo pezzo di terrazzo.</h2>
        </div>
        <div className="space-y-4 text-[17px] leading-[1.7] text-cenere max-w-[52ch]">
          <p>{locales.home.intro}</p>
          <p>{locales.home.description1}</p>
        </div>
      </section>

      {/* Appartamenti */}
      <section id="appartamenti" className={`${sezione} pb-20 md:pb-28 scroll-mt-24`}>
        <span className="etichetta">Gli appartamenti</span>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">
          {appartamenti.map((apt) => {
            const nome = apt.nome.replace(/^Appartamento\s+/i, '');
            const tipo = apt.postiLetto <= 4 ? 'Bilocale' : 'Trilocale';
            return (
              <a key={apt.slug} href={`/appartamento/${apt.slug}`} className="group">
                <div className="overflow-hidden">
                  <img
                    src={apt.image}
                    alt={`${apt.nome}: interni`}
                    loading="lazy"
                    className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="font-serif text-[1.9rem] md:text-[2.1rem] mt-4 leading-none group-hover:text-oro transition-colors">{nome}</h3>
                <p className="mt-2 text-sm text-cenere">
                  {tipo} · {apt.postiLetto} ospiti · {apt.superficieMq} m²
                </p>
              </a>
            );
          })}
        </div>
      </section>

      {/* Aprica tutto l'anno */}
      <section className="grid md:grid-cols-[1.15fr_1fr] md:min-h-[85vh] bg-notte-profonda" aria-labelledby="stagioni">
        <img
          src="/images/foto-2026/notte-albero-natale.webp"
          alt="La terrazza addobbata per Natale, con l’albero illuminato, le lanterne e il braciere acceso"
          loading="lazy"
          className="w-full h-[62vh] md:h-full object-cover"
        />
        <div className={`${sezione} md:px-[5vw] py-16 md:py-24 flex flex-col justify-center`}>
          <span className="etichetta">Aprica, tutto l’anno</span>
          <h2 id="stagioni" className={`${titolo} mt-4`}>D’inverno sulle piste, d’estate nei boschi.</h2>
          <div className="mt-10 grid sm:grid-cols-2 gap-8">
            {[
              ['Inverno', inverno],
              ['Estate', estate],
            ].map(([t, lista]) => (
              <div key={t as string}>
                <h3 className="font-serif text-[1.75rem] border-t border-linea pt-3">{t as string}</h3>
                <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-cenere">
                  {(lista as string[]).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Foto */}
      <HomeSlideshow />

      {/* Dotazioni */}
      <section className={`${sezione} py-20 md:py-24 grid md:grid-cols-2 gap-8 md:gap-[6vw]`}>
        <div>
          <span className="etichetta">Dotazioni</span>
          <h2 className={`${titolo} mt-4`}>In ogni appartamento</h2>
        </div>
        <ul className="grid sm:grid-cols-2 gap-x-10 border-t border-linea">
          {dotazioni.map((d) => (
            <li key={d} className="py-4 border-b border-linea text-[17px]">
              {d}
            </li>
          ))}
        </ul>
      </section>

      {/* Posizione */}
      <section className="grid md:grid-cols-2 bg-notte-profonda" aria-labelledby="posizione">
        <div className={`${sezione} py-16 md:py-24 flex flex-col justify-center order-2 md:order-1`}>
          <span className="etichetta">Dove si trova</span>
          <h2 id="posizione" className={`${titolo} mt-4`}>A dieci minuti a piedi dalle piste</h2>
          <ul className="mt-8 border-t border-linea">
            {distanze.map((d) => (
              <li key={d.luogo} className="flex items-baseline justify-between gap-6 py-4 border-b border-linea">
                <div>
                  <p className="font-serif text-2xl">{d.luogo}</p>
                  <p className="text-sm text-cenere">{d.nota}</p>
                </div>
                <span className="font-serif text-3xl text-oro whitespace-nowrap">{d.valore}</span>
              </li>
            ))}
          </ul>
          <address className="mt-6 not-italic text-cenere">Via Valtellina 74, 23031 Aprica (SO)</address>
        </div>
        <img
          src="/images/esterni/esterno-terrazza-autunno.webp"
          alt="Il retro della casa con l’ingresso indipendente sulla terrazza"
          loading="lazy"
          className="w-full h-[60vh] md:h-full object-cover order-1 md:order-2"
        />
      </section>

      {/* Contatti */}
      <section className="bg-inchiostro text-[#F6F2EB]">
        <div className={`${sezione} py-20 md:py-24 grid md:grid-cols-2 gap-8 items-end`}>
          <div>
            <span className="etichetta !text-[#D9A06A]">Contatti</span>
            <h2 className="font-serif text-[2.6rem] md:text-[4.25rem] leading-[1.02] mt-4 !text-[#F6F2EB]">Scriveteci per le date</h2>
            <p className="mt-4 text-[17px] text-[#F6F2EB]/75 max-w-[48ch]">
              Diteci quando vorreste venire e in quanti siete. Vi risponde una persona, non un sistema di prenotazione.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
            <a
              href="https://wa.me/393331234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center bg-oro hover:bg-oro-chiaro text-white px-8 py-4 text-[13px] tracking-[0.14em] uppercase"
            >
              Scrivi su WhatsApp
            </a>
            <a
              href="mailto:info@apricamountainlodge.it"
              className="inline-flex justify-center border border-[#F6F2EB]/60 px-8 py-4 text-[13px] tracking-[0.14em] uppercase hover:border-white"
            >
              Invia un’email
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
