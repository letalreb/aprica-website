import type { Metadata } from 'next';
import appartamentiData from '@/data/appartamenti.json';
import locales from '@/locales/it.json';
import HeroSlideshow from '@/components/HeroSlideshow';
import ApartmentCard from '@/components/ApartmentCard';
import { IconWasher, IconWifi, IconTv, IconShower, IconGarage } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Appartamenti Indipendenti ad Aprica',
  description:
    '4 appartamenti indipendenti ad Aprica, senza reception né aree condivise, per un totale di 20 posti letto. A soli 800 metri dagli impianti sciistici, con box auto privato e ogni comfort. A partire da €60/notte.',
  alternates: { canonical: '/' },
};

const dotazioni = [
  { label: 'Lavatrice e lavastoviglie', Icon: IconWasher },
  { label: 'Wi-Fi veloce', Icon: IconWifi },
  { label: 'Netflix e TV', Icon: IconTv },
  { label: 'Bagno con doccia', Icon: IconShower },
  { label: 'Posto auto e box garage', Icon: IconGarage },
  { label: 'Cucina a induzione e frigo', Icon: null },
  { label: 'Terrazzo o spazio esterno', Icon: null },
  { label: 'Riscaldamento autonomo', Icon: null },
];

const distanze = [
  { luogo: 'Impianti di risalita', dettaglio: 'Funivia Aprica-Magnolta, 10 minuti a piedi', valore: '800 m' },
  { luogo: 'Centro del paese', dettaglio: 'Negozi, ristoranti e servizi', valore: '200 m' },
  { luogo: 'Trenino del Bernina', dettaglio: 'Patrimonio UNESCO, partenza da Tirano', valore: '35 km' },
];

export default function HomePage() {
  const { appartamenti } = appartamentiData;
  const totalBeds = appartamenti.reduce((sum, apt) => sum + apt.postiLetto, 0);

  return (
    <>
      <HeroSlideshow />

      {/* Benvenuto */}
      <section className="container mx-auto px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">
          <div className="md:col-span-7">
            <h2 className="font-serif text-4xl md:text-6xl font-medium leading-[1.02] text-crema text-balance">
              {locales.home.welcome}
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-[1.7] text-crema/80 max-w-[62ch]">
              <p>{locales.home.intro}</p>
              <p>{locales.home.description1}</p>
              <p>{locales.home.description2}</p>
            </div>
          </div>
          <figure className="md:col-span-5">
            <div className="cornice">
            <img
              src="/images/esterni/esterno-terrazza-autunno.webp"
              alt="Il lato della casa con la terrazza, in autunno"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover"
            />
            </div>
            <figcaption className="mt-3 text-sm text-cenere">La terrazza sul retro, a novembre.</figcaption>
          </figure>
        </div>
      </section>

      {/* Dati in sintesi */}
      <section aria-labelledby="quick-facts" data-ai-extract="key-information" className="border-y border-oro/25">
        <div className="container mx-auto px-6">
          <h2 id="quick-facts" className="sr-only">Dati in sintesi</h2>
          <dl className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-oro/25">
            <div className="py-8 sm:px-8 first:sm:pl-0">
              <dt className="text-cenere font-medium">Posti letto</dt>
              <dd className="mt-1 font-serif text-3xl font-medium text-crema">
                {totalBeds} in {appartamenti.length} appartamenti
              </dd>
            </div>
            <div className="py-8 sm:px-8">
              <dt className="text-cenere font-medium">Dagli impianti</dt>
              <dd className="mt-1 font-serif text-3xl font-medium text-crema">800 metri a piedi</dd>
            </div>
            <div className="py-8 sm:px-8">
              <dt className="text-cenere font-medium">Parcheggio</dt>
              <dd className="mt-1 font-serif text-3xl font-medium text-crema">Box privato coperto</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Dotazioni */}
      <section className="container mx-auto px-6 py-20 md:py-24">
        <div className="grid md:grid-cols-12 gap-10">
          <h2 className="md:col-span-4 font-serif text-3xl md:text-4xl font-semibold leading-tight">
            In ogni appartamento
          </h2>
          <ul className="md:col-span-8 grid sm:grid-cols-2 gap-x-10">
            {dotazioni.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-4 py-4 border-b border-oro/25 text-lg">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center text-oro" aria-hidden="true">
                  {Icon ? <Icon size={26} /> : <span className="block h-2 w-2 rotate-45 border border-oro" />}
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Appartamenti: la parte "in legno" della pagina */}
      <section className="bg-legno py-20 md:py-28 border-y border-oro/30" aria-labelledby="apartments-heading">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <h2 id="apartments-heading" className="font-serif text-4xl md:text-6xl font-medium text-crema">
              Gli appartamenti
            </h2>
            <p className="mt-4 text-lg text-crema/80 leading-relaxed">
              Due bilocali da 4 posti e due appartamenti da 6, ognuno con il suo ingresso e il suo box.
            </p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {appartamenti.map((apt) => (
              <ApartmentCard
                key={apt.slug}
                slug={apt.slug}
                nome={apt.nome}
                postiLetto={apt.postiLetto}
                descrizione={apt.descrizione}
                image={apt.image}
                superficieMq={apt.superficieMq}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Posizione */}
      <section className="container mx-auto px-6 py-20 md:py-28" aria-labelledby="location-heading">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-5">
            <h2 id="location-heading" className="font-serif text-4xl md:text-5xl font-semibold leading-tight">
              Dove si trova
            </h2>
            <p className="mt-6 text-lg leading-[1.7] text-crema/80 max-w-[52ch]">
              In una via tranquilla ai piedi del bosco, a due passi dal centro. D’inverno si va a sciare a piedi,
              d’estate si parte per i sentieri e per il Mortirolo.
            </p>
            <address className="mt-6 not-italic text-cenere">Via Roma 123, 23031 Aprica (SO)</address>
          </div>
          <ul className="md:col-span-7 border-t border-oro/25">
            {distanze.map((d) => (
              <li key={d.luogo} className="flex items-baseline justify-between gap-6 py-6 border-b border-oro/25">
                <div>
                  <h3 className="font-serif text-2xl font-semibold">{d.luogo}</h3>
                  <p className="text-cenere">{d.dettaglio}</p>
                </div>
                <span className="font-serif text-3xl md:text-4xl font-semibold text-oro whitespace-nowrap">{d.valore}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contatti */}
      <section className="bg-notte-profonda text-crema border-t border-oro/30">
        <div className="container mx-auto px-6 py-20 md:py-24 grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight">Scrivici per le date</h2>
            <p className="mt-5 text-lg text-crema/80 leading-relaxed max-w-[52ch]">
              Dicci quando vorresti venire e in quanti siete: ti rispondiamo con disponibilità e prezzo.
            </p>
          </div>
          <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3">
            <a
              href="https://wa.me/393331234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex justify-center items-center bg-oro text-notte px-6 py-4 font-semibold hover:bg-oro-chiaro"
            >
              Scrivi su WhatsApp
            </a>
            <a
              href="mailto:info@apricamountainlodge.it"
              className="flex-1 inline-flex justify-center items-center border border-crema/50 px-6 py-4 font-semibold hover:border-oro hover:text-oro"
            >
              Invia un’email
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
