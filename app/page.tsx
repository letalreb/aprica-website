import type { Metadata } from 'next';
import appartamentiData from '@/data/appartamenti.json';
import BookingBar from '@/components/BookingBar';
import ContactForm from '@/components/ContactForm';
import HomeSlideshow from '@/components/HomeSlideshow';
import { WHATSAPP_URL, TELEFONO } from '@/lib/contatti';
import { INDICAZIONI_URL } from '@/components/Mappa';

export const metadata: Metadata = {
  title: 'Appartamenti vacanze ad Aprica | Chalet Holly-Wood',
  description:
    'Chalet Holly-Wood: quattro appartamenti vacanze ad Aprica per coppie, famiglie e gruppi fino a 20 ospiti, a pochi minuti a piedi dagli impianti e dal centro. Box auto coperto e deposito sci.',
  alternates: { canonical: '/' },
};

const dotazioni = [
  'Cucina completamente attrezzata con piano a induzione',
  'Lavastoviglie e lavatrice',
  'Bagno con doccia',
  'Wi-Fi gratuito ad alta velocità',
  'Smart TV e Netflix',
  'Riscaldamento autonomo regolabile',
  'Box auto privato coperto',
  'Deposito sci',
  'Check-in autonomo',
];

const distanze = [
  { valore: '10 min', luogo: 'a piedi dagli impianti della Magnolta' },
  { valore: '200 m', luogo: 'dal centro, tra negozi, ristoranti e servizi' },
  { valore: '150 m', luogo: 'dal supermercato' },
  { valore: '18 km', luogo: 'da Tirano, punto di partenza del celebre Trenino Rosso del Bernina' },
];

const stagioni = [
  {
    titolo: 'Inverno: lasciatevi conquistare dalla neve',
    testo: [
      'Oltre 50 km di piste, impianti di risalita, scuole sci e percorsi per tutti i livelli.',
      'Dalle prime discese dei più piccoli alle piste più impegnative, Aprica offre tante occasioni per vivere la montagna sulla neve.',
      'E dopo una giornata sugli sci? Il piacere di rientrare in un ambiente caldo e accogliente, concedersi una cena in tranquillità e godersi il meritato riposo.',
    ],
  },
  {
    titolo: 'Estate: respirate la libertà',
    testo: [
      'Sentieri immersi nei boschi, passeggiate panoramiche, escursioni in bicicletta e giornate all’aria aperta.',
      'Dai paesaggi di Pian di Gembro al lago Palabione, fino agli itinerari della Magnolta, il territorio offre esperienze per grandi e piccoli.',
      'Una montagna da scoprire con calma, lasciandosi sorprendere dalla natura e dalla bellezza dei suoi paesaggi.',
    ],
  },
];

export default function HomePage() {
  const { appartamenti } = appartamentiData;

  return (
    <>
      {/* 1. Poster: la casa contro il bosco, con la richiesta di date */}
      <section className="su-foto relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink" aria-labelledby="titolo-home">
        <img
          src="/images/foto-2026/casa-autunno-balconi.webp"
          alt="La casa Chalet Holly-Wood in larice, con i balconi in legno, tra i boschi d’autunno di Aprica"
          fetchPriority="high"
          className="foto absolute inset-0 object-[center_38%]"
        />
        <div className="velo absolute inset-0" aria-hidden="true" />
        <div className="container relative pb-10 pt-40 md:pb-14">
          <h1 id="titolo-home" className="max-w-[16ch]">La montagna, con il piacere di sentirsi a casa.</h1>
          <p className="lead mt-5 !text-ondark">
            Quattro appartamenti indipendenti ad Aprica, a pochi minuti a piedi dagli impianti.
          </p>
          <div className="mt-8 max-w-[1100px]">
            <BookingBar />
          </div>
          <p className="mt-5">
            <a href="#appartamenti" className="link !text-ondark">Scopri gli appartamenti</a>
          </p>
        </div>
      </section>

      {/* 2. Lo chalet: il benvenuto e la casa */}
      <section className="sezione" aria-labelledby="benvenuti">
        <div className="container">
          <div className="griglia gap-y-8">
            <h2 id="benvenuti" className="col-span-12 lg:col-span-5">Benvenuti a Chalet Holly-Wood</h2>
            <div className="col-span-12 lg:col-span-7">
              <p className="statement !text-[length:var(--text-2xl)] md:!text-[length:var(--text-3xl)] !leading-[1.2]">
                Nel cuore di Aprica, un luogo accogliente dove ritrovare il piacere delle cose semplici: il profumo del legno, il
                silenzio della montagna, il calore di una casa curata e il tempo da dedicare a ciò che conta.
              </p>
              <p className="corsivo mt-6 text-muted">La vostra vacanza in montagna comincia qui.</p>
            </div>
          </div>

          <div className="griglia mt-24 gap-y-10 border-t border-rule pt-12">
            <h3 className="col-span-12 !text-[length:var(--text-2xl)] lg:col-span-4">Una casa, tante occasioni per sentirsi bene.</h3>
            <div className="testo col-span-12 md:col-span-6 lg:col-span-4">
              <p>Ci sono luoghi che diventano subito familiari. Chalet Holly-Wood è uno di questi.</p>
              <p>
                Un ambiente raccolto, dove il fascino della montagna incontra il comfort di una casa moderna. Gli interni,
                ristrutturati e curati nei dettagli, accostano materiali naturali, legno e pietra, creando un’atmosfera calda,
                raffinata e piacevole.
              </p>
              <p>
                Ogni appartamento è indipendente e dispone di tutto ciò che serve per vivere il soggiorno in piena libertà: cucina
                attrezzata, lavatrice, lavastoviglie, Wi-Fi, Smart TV e box auto coperto.
              </p>
            </div>
            <div className="testo col-span-12 md:col-span-6 lg:col-span-4">
              <p>
                Che sia una settimana sulla neve, qualche giorno d’estate o una fuga dalla routine, qui troverete il vostro spazio per
                rallentare e godervi la montagna.
              </p>
              <p>
                E per chi viaggia in compagnia, i quattro appartamenti possono accogliere fino a 20 ospiti, rendendo l’intero chalet la
                soluzione ideale per vacanze in famiglia o con gli amici.
              </p>
            </div>
          </div>

          <dl className="mt-16 grid grid-cols-3 border-y border-rule">
            {[
              ['4', 'appartamenti indipendenti'],
              ['20', 'ospiti al massimo'],
              ['Aprica', 'in Valtellina'],
            ].map(([n, l], i) => (
              <div key={l} className={`flex flex-col-reverse py-6 pr-4 ${i ? 'border-l border-rule pl-4 md:pl-8' : ''}`}>
                <dt className="nota mt-1">{l}</dt>
                <dd className="font-serif text-[length:var(--text-3xl)] leading-none md:text-[length:var(--text-display-s)]">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. I nostri appartamenti: griglia delle quattro case */}
      <section id="appartamenti" className="sezione fascia-paper-2 scroll-mt-20" aria-labelledby="titolo-appartamenti">
        <div className="container">
          <div className="griglia gap-y-6">
            <div className="col-span-12 lg:col-span-6">
              <h2 id="titolo-appartamenti">I nostri appartamenti</h2>
              <p className="lead mt-5">Quattro appartamenti. Un’unica idea di ospitalità.</p>
            </div>
            <p className="testo col-span-12 self-end lg:col-span-5 lg:col-start-8">
              Spazi indipendenti, atmosfere di montagna e il comfort di sentirsi a casa. Ogni appartamento ha una propria
              personalità, per rispondere a esigenze diverse senza rinunciare alla stessa cura e attenzione ai dettagli.
            </p>
          </div>
          <ul className="mt-16 grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
            {appartamenti.map((apt) => {
              const nome = apt.nome.replace(/^Appartamento\s+/i, '');
              return (
                <li key={apt.slug} className="rivela">
                  <a href={`/appartamento/${apt.slug}/`} className="carta-link group block no-underline">
                    <div className="cornice aspect-[4/5]">
                      <img src={apt.image} alt={`${apt.nome}: interni`} loading="lazy" className="foto" />
                    </div>
                    <h3 className="titolo-carta mt-5 !text-[length:var(--text-2xl)]">{nome}</h3>
                    <p className="corsivo mt-1 text-muted">{apt.sottotitolo}</p>
                    <p className="mt-3 text-[15px] font-medium text-ink">
                      {apt.tipo} di {apt.superficieMq} m², fino a {apt.postiLetto} ospiti.
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{apt.breve}</p>
                    <span className="link mt-4 inline-block">Scopri l’appartamento</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. La posizione: le distanze come cifre */}
      <section className="sezione-l" aria-labelledby="posizione">
        <div className="container">
          <div className="griglia gap-y-6">
            <div className="col-span-12 lg:col-span-5">
              <h2 id="posizione">La posizione</h2>
              <p className="lead mt-5">Tutto vicino. Il tempo per godersi tutto.</p>
            </div>
            <div className="testo col-span-12 lg:col-span-6 lg:col-start-7">
              <p>
                Chalet Holly-Wood si trova in una posizione strategica, a pochi passi dal centro di Aprica e comodamente
                raggiungibile dagli impianti di risalita.
              </p>
              <p>
                Dimenticate gli spostamenti complicati: qui potete lasciare l’auto nel vostro box privato e godervi la vacanza con
                maggiore libertà.
              </p>
            </div>
          </div>
          <dl className="mt-16 grid grid-cols-2 border-y border-rule lg:grid-cols-4">
            {distanze.map((d, i) => (
              <div
                key={d.valore}
                className={`flex flex-col-reverse justify-end gap-3 py-8 pr-4 ${i % 2 ? 'border-l border-rule pl-4 md:pl-8' : ''} ${
                  i > 1 ? 'border-t border-rule lg:border-t-0' : ''
                } ${i === 2 ? 'lg:border-l lg:pl-8' : ''}`}
              >
                <dt className="text-[15px] leading-snug text-ink-2">{d.luogo}</dt>
                <dd className="figure font-serif text-[length:var(--text-display-s)] leading-none text-accent">{d.valore}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
            <p className="corsivo max-w-[40ch]">La comodità di una posizione centrale, con la montagna sempre a portata di mano.</p>
            <p className="text-ink-2">
              <span className="mr-6">Via Valtellina 74, 23031 Aprica (SO)</span>
              <a href={INDICAZIONI_URL} target="_blank" rel="noopener noreferrer" className="link whitespace-nowrap">
                Indicazioni stradali
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* 5. Aprica in ogni stagione: la terrazza di Natale accanto alle due stagioni */}
      <section className="fascia-paper-2" aria-labelledby="stagioni">
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="cornice h-[70vh] min-h-[420px] lg:h-auto">
            <img
              src="/images/foto-2026/notte-albero-natale.webp"
              alt="La terrazza addobbata per Natale, con l’albero illuminato, le lanterne e il braciere acceso"
              loading="lazy"
              className="foto"
            />
          </div>
          <div className="sezione px-[var(--gutter)] lg:pl-20 lg:pr-[max(var(--gutter),calc((100vw-var(--container))/2+var(--gutter)))]">
            <h2 id="stagioni">Aprica, in ogni stagione</h2>
            <p className="lead mt-5">D’inverno, la magia della neve. D’estate, la libertà della montagna.</p>
            <p className="testo mt-6">
              Aprica è una destinazione da vivere dodici mesi l’anno. Ogni stagione ha il suo ritmo, i suoi colori e le sue emozioni.
            </p>
            <div className="mt-12 grid gap-10 md:grid-cols-2">
              {stagioni.map((st) => (
                <div key={st.titolo} className="border-t border-rule pt-6">
                  <h3>{st.titolo}</h3>
                  <div className="testo mt-4 !text-[15px]">
                    {st.testo.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <a href="/aprica/" className="link mt-10 inline-block">Cosa fare ad Aprica</a>
          </div>
        </div>
      </section>

      {/* La casa in foto: la presentazione animata richiesta dal proprietario */}
      <HomeSlideshow />

      {/* 6. Comfort e dotazioni: righe */}
      <section className="sezione" aria-labelledby="dotazioni">
        <div className="container griglia gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="dotazioni">Comfort e dotazioni</h2>
            <p className="lead mt-5">Tutto quello che serve. Niente di cui preoccuparsi.</p>
            <p className="testo mt-6">
              Una vacanza piacevole comincia anche dalle piccole comodità. Per questo ogni appartamento è attrezzato per offrirvi
              autonomia, praticità e libertà durante tutto il soggiorno.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <ul className="grid border-t border-rule sm:grid-cols-2 sm:gap-x-[var(--gap-columns)]">
              {dotazioni.map((d) => (
                <li key={d} className="border-b border-rule py-5 text-[length:var(--text-lead)] leading-snug sm:last:col-span-2">
                  {d}
                </li>
              ))}
            </ul>
            <p className="corsivo mt-8">Arrivate, sistematevi e cominciate a godervi la vacanza.</p>
          </div>
        </div>
      </section>

      {/* 7. Vacanze in famiglia e con gli amici: fascia verde */}
      <section className="sezione fascia-accent su-scuro" aria-labelledby="gruppo">
        <div className="container griglia gap-y-10">
          <div className="col-span-12 lg:col-span-6">
            <h2 id="gruppo">Vacanze in famiglia e con gli amici</h2>
            <p className="statement mt-10 !text-[length:var(--text-display)] !leading-[1.02]">Il piacere di condividere momenti speciali.</p>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:self-end">
            <div className="testo">
              <p>Le vacanze più belle sono spesso quelle trascorse insieme.</p>
              <p>
                Chalet Holly-Wood mette a disposizione quattro appartamenti indipendenti, con la possibilità di ospitare
                complessivamente fino a 20 persone.
              </p>
              <p>
                Una soluzione ideale per famiglie numerose, gruppi di amici e più nuclei familiari che desiderano trascorrere le
                vacanze insieme, mantenendo ciascuno i propri spazi e la propria autonomia.
              </p>
              <p className="!text-ondark">Tutto il piacere della compagnia, con la libertà di sentirsi a casa.</p>
            </div>
            <a href="/contatti/?appartamento=Intero%20chalet" className="btn btn-chiaro mt-8">Proposta per gruppi</a>
          </div>
        </div>
      </section>

      {/* 8. Prenotazioni: la chiusura è la richiesta */}
      <section id="contatti" className="sezione fascia-ink su-scuro scroll-mt-20" aria-labelledby="prenotazioni">
        <div className="container griglia gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h2 id="prenotazioni">Prenotazioni</h2>
            <p className="lead mt-5">La vostra prossima vacanza comincia da qui.</p>
            <div className="testo mt-6">
              <p>Un weekend sulla neve, una settimana in famiglia o qualche giorno per ritrovare il piacere di stare all’aria aperta.</p>
              <p>Qualunque sia l’occasione, Chalet Holly-Wood è pronto ad accogliervi.</p>
              <p>
                Raccontateci quando vorreste partire e quante persone sarete: vi aiuteremo a individuare l’appartamento più adatto e
                vi invieremo una proposta personalizzata.
              </p>
              <p>Prenotando direttamente con noi, avrete un contatto semplice e senza commissioni di intermediazione.</p>
              <p>Scegliete le vostre date, preparate le valigie e lasciatevi conquistare dalla montagna.</p>
            </div>
            <p className="corsivo mt-8">Vi aspettiamo ad Aprica!</p>
            <p className="mt-8 text-ondark-muted">
              Via Valtellina 74, 23031 Aprica (SO)
              <br />
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link">
                WhatsApp {TELEFONO}
              </a>
            </p>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
