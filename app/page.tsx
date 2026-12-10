import type { Metadata } from 'next';
import appartamentiData from '@/data/appartamenti.json';
import BookingBar from '@/components/BookingBar';
import HomeSlideshow from '@/components/HomeSlideshow';
import ContactForm from '@/components/ContactForm';
import { WHATSAPP_URL } from '@/lib/contatti';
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
    nome: 'Inverno',
    titolo: 'Lasciatevi conquistare dalla neve',
    testo: [
      'Oltre 50 km di piste, impianti di risalita, scuole sci e percorsi per tutti i livelli.',
      'Dalle prime discese dei più piccoli alle piste più impegnative, Aprica offre tante occasioni per vivere la montagna sulla neve.',
      'E dopo una giornata sugli sci? Il piacere di rientrare in un ambiente caldo e accogliente, concedersi una cena in tranquillità e godersi il meritato riposo.',
    ],
  },
  {
    nome: 'Estate',
    titolo: 'Respirate la libertà',
    testo: [
      'Sentieri immersi nei boschi, passeggiate panoramiche, escursioni in bicicletta e giornate all’aria aperta.',
      'Dai paesaggi di Pian di Gembro al lago Palabione, fino agli itinerari della Magnolta, il territorio offre esperienze per grandi e piccoli.',
      'Una montagna da scoprire con calma, lasciandosi sorprendere dalla natura e dalla bellezza dei suoi paesaggi.',
    ],
  },
];

const sezione = 'px-5 md:px-[5vw]';
const titolo = 'font-serif text-[2.3rem] md:text-[3.6rem] leading-[1.08] text-inchiostro';
const testo = 'text-[17px] leading-[1.7] text-cenere';

export default function HomePage() {
  const { appartamenti } = appartamentiData;

  return (
    <>
      {/* Benvenuti */}
      <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-inchiostro">
        <img
          src="/images/foto-2026/casa-autunno-balconi.webp"
          alt="La casa Chalet Holly-Wood in larice, con i balconi in legno, tra i boschi d’autunno di Aprica"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent via-30% to-black/60" aria-hidden="true" />
        <div className={`absolute inset-x-0 bottom-[11vh] md:bottom-[10vh] ${sezione} text-white`}>
          <p className="etichetta !text-white/85">Benvenuti a Chalet Holly-Wood</p>
          <h1 className="mt-4 font-serif text-[2.6rem] sm:text-6xl md:text-[5.6rem] leading-[0.98] max-w-5xl">
            La montagna, con il piacere
            <br />
            <i>di sentirsi a casa.</i>
          </h1>
          <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-white/90">
            Nel cuore di Aprica, un luogo accogliente dove ritrovare il piacere delle cose semplici: il profumo del legno, il
            silenzio della montagna, il calore di una casa curata e il tempo da dedicare a ciò che conta.
          </p>
          <p className="mt-2 max-w-[56ch] text-[15px] text-white/80">
            Quattro appartamenti indipendenti, pensati per accogliere coppie, famiglie e gruppi di amici, a pochi minuti a piedi
            dagli impianti di risalita e dal centro del paese.
          </p>
          <p className="mt-4 font-serif italic text-[1.5rem] text-white">La vostra vacanza in montagna comincia qui.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#appartamenti" className="btn btn-chiaro">Scopri gli appartamenti</a>
            <a href="/contatti/" className="btn btn-secondario text-white">Richiedi disponibilità</a>
          </div>
        </div>
      </section>

      <BookingBar />

      {/* Una casa, tante occasioni */}
      <section className={`${sezione} py-20 md:py-28 grid md:grid-cols-2 gap-8 md:gap-[6vw] items-start`}>
        <div>
          <span className="etichetta">Lo chalet</span>
          <h2 className={`${titolo} mt-4`}>Una casa, tante occasioni per sentirsi bene.</h2>
          <p className="mt-8 font-serif text-[1.5rem] text-inchiostro">4 appartamenti | Fino a 20 ospiti | Aprica, Valtellina</p>
        </div>
        <div className={`space-y-4 ${testo} max-w-[54ch]`}>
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
          <p>
            Che sia una settimana sulla neve, qualche giorno d’estate o una fuga dalla routine, qui troverete il vostro spazio per
            rallentare e godervi la montagna.
          </p>
          <p>
            E per chi viaggia in compagnia, i quattro appartamenti possono accogliere fino a 20 ospiti, rendendo l’intero chalet la
            soluzione ideale per vacanze in famiglia o con gli amici.
          </p>
        </div>
      </section>

      {/* I nostri appartamenti */}
      <section id="appartamenti" className={`${sezione} pb-20 md:pb-28 scroll-mt-24`} aria-labelledby="titolo-appartamenti">
        <span className="etichetta">I nostri appartamenti</span>
        <h2 id="titolo-appartamenti" className={`${titolo} mt-4 max-w-4xl`}>Quattro appartamenti. Un’unica idea di ospitalità.</h2>
        <p className={`mt-5 max-w-[62ch] ${testo}`}>
          Spazi indipendenti, atmosfere di montagna e il comfort di sentirsi a casa. Ogni appartamento ha una propria personalità,
          per rispondere a esigenze diverse senza rinunciare alla stessa cura e attenzione ai dettagli.
        </p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {appartamenti.map((apt) => {
            const nome = apt.nome.replace(/^Appartamento\s+/i, '');
            return (
              <a key={apt.slug} href={`/appartamento/${apt.slug}/`} className="group flex flex-col">
                <div className="overflow-hidden">
                  <img
                    src={apt.image}
                    alt={`${apt.nome}: interni`}
                    loading="lazy"
                    className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="font-serif text-[2rem] md:text-[2.2rem] mt-4 leading-none group-hover:text-oro transition-colors">{nome}</h3>
                <p className="mt-1 font-serif italic text-[1.3rem] text-larice">{apt.sottotitolo}</p>
                <p className="mt-2 text-sm text-inchiostro">
                  {apt.tipo} di {apt.superficieMq} m², fino a {apt.postiLetto} ospiti.
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-cenere">{apt.breve}</p>
                <p className="mt-4 text-[12px] uppercase tracking-[0.12em] text-oro">Scopri l’appartamento →</p>
              </a>
            );
          })}
        </div>
      </section>

      {/* Aprica, in ogni stagione */}
      <section className="grid md:grid-cols-[1fr_1.15fr] md:min-h-[85vh] bg-notte-profonda" aria-labelledby="stagioni">
        <img
          src="/images/foto-2026/notte-albero-natale.webp"
          alt="La terrazza addobbata per Natale, con l’albero illuminato, le lanterne e il braciere acceso"
          loading="lazy"
          className="w-full h-[62vh] md:h-full object-cover"
        />
        <div className={`${sezione} md:px-[5vw] py-16 md:py-24 flex flex-col justify-center`}>
          <span className="etichetta">Aprica, in ogni stagione</span>
          <h2 id="stagioni" className="font-serif text-[2.1rem] md:text-[3rem] leading-[1.1] text-inchiostro mt-4">
            D’inverno, la magia della neve. <i>D’estate, la libertà della montagna.</i>
          </h2>
          <p className={`mt-5 ${testo} max-w-[56ch]`}>
            Aprica è una destinazione da vivere dodici mesi l’anno. Ogni stagione ha il suo ritmo, i suoi colori e le sue emozioni.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 gap-8">
            {stagioni.map((st) => (
              <div key={st.nome}>
                <p className="etichetta border-t border-linea pt-3">{st.nome}</p>
                <h3 className="font-serif text-[1.75rem] mt-2 leading-tight">{st.titolo}</h3>
                {st.testo.map((t) => (
                  <p key={t} className="mt-3 text-[15px] leading-relaxed text-cenere">{t}</p>
                ))}
              </div>
            ))}
          </div>
          <a href="/aprica/" className="link-freccia mt-10 self-start">
            Cosa fare ad Aprica <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* Foto */}
      <HomeSlideshow />

      {/* La posizione */}
      <section className="grid md:grid-cols-2 bg-notte-profonda" aria-labelledby="posizione">
        <div className={`${sezione} py-16 md:py-24 flex flex-col justify-center order-2 md:order-1`}>
          <span className="etichetta">La posizione</span>
          <h2 id="posizione" className={`${titolo} mt-4`}>Tutto vicino. Il tempo per godersi tutto.</h2>
          <div className={`mt-5 space-y-4 ${testo} max-w-[54ch]`}>
            <p>
              Chalet Holly-Wood si trova in una posizione strategica, a pochi passi dal centro di Aprica e comodamente raggiungibile
              dagli impianti di risalita.
            </p>
            <p>
              Dimenticate gli spostamenti complicati: qui potete lasciare l’auto nel vostro box privato e godervi la vacanza con
              maggiore libertà.
            </p>
          </div>
          <ul className="mt-8 border-t border-linea">
            {distanze.map((d) => (
              <li key={d.luogo} className="flex items-baseline gap-6 py-4 border-b border-linea">
                <span className="font-serif text-3xl text-oro whitespace-nowrap w-[4.5ch] shrink-0">{d.valore}</span>
                <span className="text-[16px] text-inchiostro">{d.luogo}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-serif italic text-[1.4rem] text-inchiostro">
            La comodità di una posizione centrale, con la montagna sempre a portata di mano.
          </p>
          <address className="mt-4 not-italic text-cenere">Via Valtellina 74, 23031 Aprica (SO)</address>
          <a href={INDICAZIONI_URL} target="_blank" rel="noopener noreferrer" className="link-freccia mt-4 self-start">
            Indicazioni stradali <span aria-hidden="true">→</span>
          </a>
        </div>
        <img
          src="/images/esterni/esterno-terrazza-autunno.webp"
          alt="La terrazza dello chalet in autunno"
          loading="lazy"
          className="w-full h-[60vh] md:h-full object-cover order-1 md:order-2"
        />
      </section>

      {/* Comfort e dotazioni */}
      <section className={`${sezione} py-20 md:py-24 grid md:grid-cols-2 gap-8 md:gap-[6vw]`} aria-labelledby="dotazioni">
        <div>
          <span className="etichetta">Comfort e dotazioni</span>
          <h2 id="dotazioni" className={`${titolo} mt-4`}>Tutto quello che serve. Niente di cui preoccuparsi.</h2>
          <p className={`mt-5 ${testo} max-w-[50ch]`}>
            Una vacanza piacevole comincia anche dalle piccole comodità. Per questo ogni appartamento è attrezzato per offrirvi
            autonomia, praticità e libertà durante tutto il soggiorno.
          </p>
        </div>
        <div>
          <ul className="border-t border-linea">
            {dotazioni.map((d) => (
              <li key={d} className="py-4 border-b border-linea text-[17px]">
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-serif italic text-[1.4rem] text-inchiostro">Arrivate, sistematevi e cominciate a godervi la vacanza.</p>
        </div>
      </section>

      {/* Vacanze in famiglia e con gli amici */}
      <section className="bg-bosco text-avorio" aria-labelledby="gruppo">
        <div className={`${sezione} py-20 md:py-24 grid md:grid-cols-2 gap-8 md:gap-[6vw] items-end`}>
          <div>
            <span className="etichetta !text-avorio/70">Vacanze in famiglia e con gli amici</span>
            <h2 id="gruppo" className="font-serif text-[2.3rem] md:text-[3.6rem] leading-[1.08] mt-4 !text-avorio">
              Il piacere di condividere momenti speciali.
            </h2>
            <p className="mt-5 font-serif italic text-2xl text-avorio/90">Le vacanze più belle sono spesso quelle trascorse insieme.</p>
          </div>
          <div>
            <div className="space-y-4 text-[17px] leading-[1.7] text-avorio/80 max-w-[52ch]">
              <p>
                Chalet Holly-Wood mette a disposizione quattro appartamenti indipendenti, con la possibilità di ospitare
                complessivamente fino a 20 persone.
              </p>
              <p>
                Una soluzione ideale per famiglie numerose, gruppi di amici e più nuclei familiari che desiderano trascorrere le
                vacanze insieme, mantenendo ciascuno i propri spazi e la propria autonomia.
              </p>
              <p className="text-avorio">Tutto il piacere della compagnia, con la libertà di sentirsi a casa.</p>
            </div>
            <a href="/contatti/?appartamento=Intero%20chalet" className="btn btn-chiaro mt-8">Richiedi una proposta per il gruppo</a>
          </div>
        </div>
      </section>

      {/* Prenotazioni */}
      <section id="contatti" className="bg-inchiostro text-[#F6F2EB] scroll-mt-20" aria-labelledby="prenotazioni">
        <div className={`${sezione} py-20 md:py-24 grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-start`}>
          <div>
            <span className="etichetta !text-avorio/60">Prenotazioni</span>
            <h2 id="prenotazioni" className="font-serif text-[2.3rem] md:text-[3.6rem] leading-[1.08] mt-4 !text-[#F6F2EB]">
              La vostra prossima vacanza comincia da qui.
            </h2>
            <div className="mt-5 space-y-3 text-[17px] leading-[1.7] text-[#F6F2EB]/75 max-w-[46ch]">
              <p>Un weekend sulla neve, una settimana in famiglia o qualche giorno per ritrovare il piacere di stare all’aria aperta.</p>
              <p>Qualunque sia l’occasione, Chalet Holly-Wood è pronto ad accogliervi.</p>
              <p>
                Raccontateci quando vorreste partire e quante persone sarete: vi aiuteremo a individuare l’appartamento più adatto e
                vi invieremo una proposta personalizzata.
              </p>
              <p>Prenotando direttamente con noi, avrete un contatto semplice e senza commissioni di intermediazione.</p>
              <p>Scegliete le vostre date, preparate le valigie e lasciatevi conquistare dalla montagna.</p>
            </div>
            <p className="mt-6 font-serif italic text-[1.7rem] text-[#F6F2EB]">Vi aspettiamo ad Aprica!</p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex justify-center border border-[#F6F2EB]/60 hover:border-white px-8 py-4 text-[13px] tracking-[0.14em] uppercase"
            >
              Scriveteci su WhatsApp
            </a>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
