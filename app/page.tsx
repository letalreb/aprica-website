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
    'Chalet Holly-Wood: quattro appartamenti vacanze ad Aprica, in Valtellina, per coppie, famiglie e gruppi fino a 20 ospiti. Legno, pietra, box auto coperto e deposito sci, in inverno e in estate.',
  alternates: { canonical: '/' },
};

const dotazioni = [
  'Cucina attrezzata',
  'Lavastoviglie',
  'Lavatrice',
  'Wi-Fi',
  'Smart TV',
  'Riscaldamento autonomo',
  'Box auto coperto',
  'Deposito sci',
  'Check-in autonomo',
];

const distanze = [
  { luogo: 'Impianti di risalita', valore: '800 m', nota: 'Funivia Aprica-Magnolta' },
  { luogo: 'Centro del paese', valore: '200 m', nota: 'Negozi, ristoranti e servizi' },
  { luogo: 'Supermercato', valore: '150 m', nota: 'Per la spesa di tutti i giorni' },
];

const stagioni = [
  {
    nome: 'Inverno',
    titolo: 'D’inverno, la magia della neve.',
    testo: [
      'Aprica è la destinazione ideale per chi ama vivere la montagna nella sua veste più suggestiva.',
      'Oltre 50 km di piste, impianti di risalita, scuole sci e percorsi per tutti i livelli. Dalle prime discese dei più piccoli alle piste più impegnative, Aprica offre tante occasioni per vivere la montagna sulla neve.',
      'Sci, snowboard, ciaspolate e passeggiate tra paesaggi innevati: ogni giornata può trasformarsi in un’esperienza da ricordare.',
      'E dopo una giornata sugli sci? Il piacere di rientrare in un ambiente caldo e accogliente, concedersi una cena in tranquillità e godersi il meritato riposo.',
    ],
    chiusura: 'La neve fuori, il calore di casa.',
  },
  {
    nome: 'Estate',
    titolo: 'La libertà di respirare.',
    testo: [
      'Sentieri immersi nei boschi, passeggiate panoramiche, escursioni in bicicletta e giornate nella natura. L’estate ad Aprica è un invito a rallentare, esplorare e ritrovare il piacere di stare all’aria aperta.',
    ],
  },
];

const sezione = 'px-5 md:px-[5vw]';
const titolo = 'font-serif text-[2.3rem] md:text-[3.6rem] leading-[1.08] text-inchiostro';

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
        <div className={`absolute inset-x-0 bottom-[11vh] md:bottom-[10vh] ${sezione} text-white`}>
          <h1 className="font-serif text-[2.6rem] sm:text-6xl md:text-[5.6rem] leading-[0.98] max-w-5xl">
            Il piacere di vivere la montagna,
            <br />
            <i>in ogni stagione.</i>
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

      {/* Introduzione */}
      <section className={`${sezione} py-20 md:py-28 grid md:grid-cols-2 gap-8 md:gap-[6vw] items-end`}>
        <div>
          <span className="etichetta">Chalet Holly-Wood · Aprica</span>
          <h2 className={`${titolo} mt-4`}>Una casa, tante occasioni per sentirsi bene.</h2>
          <p className="mt-8 font-serif text-[1.5rem] text-inchiostro">4 appartamenti | Fino a 20 ospiti | Aprica, Valtellina</p>
        </div>
        <div className="space-y-4 text-[17px] leading-[1.7] text-cenere max-w-[52ch]">
          <p>Ci sono luoghi che diventano subito familiari. Chalet Holly-Wood è uno di questi.</p>
          <p>
            Un ambiente raccolto, dove il fascino della montagna incontra il comfort di una casa moderna. Gli interni,
            ristrutturati e curati nei dettagli, accostano materiali naturali, legno e pietra, creando un’atmosfera calda e
            piacevole.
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

      {/* Appartamenti */}
      <section id="appartamenti" className={`${sezione} pb-20 md:pb-28 scroll-mt-24`}>
        <span className="etichetta">Gli appartamenti</span>
        <h2 className={`${titolo} mt-4 max-w-4xl`}>Quattro appartamenti. Un’unica idea di ospitalità.</h2>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.7] text-cenere">
          Spazi indipendenti, atmosfere di montagna e il comfort di sentirsi a casa. Ogni appartamento ha una propria personalità,
          per rispondere a esigenze diverse senza rinunciare alla stessa cura.
        </p>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">
          {appartamenti.map((apt) => {
            const nome = apt.nome.replace(/^Appartamento\s+/i, '');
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
                <p className="etichetta mt-4">{apt.sottotitolo}</p>
                <h3 className="font-serif text-[1.9rem] md:text-[2.1rem] mt-1 leading-none group-hover:text-oro transition-colors">{nome}</h3>
                <p className="mt-2 text-sm text-inchiostro">
                  {apt.tipo} di {apt.superficieMq} m², fino a {apt.postiLetto} ospiti.
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-cenere">{apt.breve}</p>
                <p className="mt-3 text-[12px] uppercase tracking-[0.12em] text-oro">Scopri l’appartamento →</p>
              </a>
            );
          })}
        </div>
      </section>

      {/* Intero chalet */}
      <section className="bg-bosco text-avorio" aria-labelledby="gruppo">
        <div className={`${sezione} py-20 md:py-24 grid md:grid-cols-2 gap-8 md:gap-[6vw] items-end`}>
          <div>
            <span className="etichetta !text-avorio/70">Intero chalet</span>
            <h2 id="gruppo" className="font-serif text-[2.3rem] md:text-[3.6rem] leading-[1.08] mt-4 !text-avorio">Una vacanza da condividere.</h2>
            <p className="mt-4 font-serif italic text-2xl text-avorio/90">Viaggiare insieme, mantenendo i propri spazi.</p>
          </div>
          <div>
            <p className="text-[17px] leading-[1.7] text-avorio/80 max-w-[52ch]">
              Grazie ai quattro appartamenti indipendenti, Chalet Holly-Wood può accogliere fino a 20 ospiti. Una soluzione ideale
              per famiglie numerose, gruppi di amici e occasioni speciali, con la libertà di vivere ciascuno il proprio
              appartamento e ritrovarsi quando si desidera.
            </p>
            <a href="/contatti/?appartamento=Intero%20chalet" className="btn btn-chiaro mt-8">Richiedi una proposta per il gruppo</a>
          </div>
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
          <h2 id="stagioni" className={`${titolo} mt-4`}>La montagna in ogni stagione.</h2>
          <div className="mt-10 grid sm:grid-cols-2 gap-8">
            {stagioni.map((st) => (
              <div key={st.nome}>
                <p className="etichetta border-t border-linea pt-3">{st.nome}</p>
                <h3 className="font-serif text-[1.75rem] mt-2">{st.titolo}</h3>
                {st.testo.map((t) => (
                  <p key={t} className="mt-3 text-[15px] leading-relaxed text-cenere">{t}</p>
                ))}
                {'chiusura' in st && st.chiusura && (
                  <p className="mt-4 font-serif italic text-[1.4rem] text-inchiostro">{st.chiusura}</p>
                )}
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

      {/* Dotazioni */}
      <section className={`${sezione} py-20 md:py-24 grid md:grid-cols-2 gap-8 md:gap-[6vw]`}>
        <div>
          <span className="etichetta">Dotazioni</span>
          <h2 className={`${titolo} mt-4`}>Tutto quello che serve. Niente di cui preoccuparsi.</h2>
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
          <h2 id="posizione" className={`${titolo} mt-4`}>Tutto vicino. Il tempo per godersi tutto.</h2>
          <p className="mt-5 text-[17px] leading-[1.7] text-cenere max-w-[52ch]">
            Chalet Holly-Wood si trova in una posizione strategica, a pochi passi dal centro di Aprica e comodamente raggiungibile
            dagli impianti di risalita. La comodità di una posizione centrale, con la montagna sempre a portata di mano.
          </p>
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

      {/* Contatti */}
      <section id="contatti" className="bg-inchiostro text-[#F6F2EB] scroll-mt-20">
        <div className={`${sezione} py-20 md:py-24 grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-start`}>
          <div>
            <span className="etichetta !text-avorio/60">Richiedi disponibilità</span>
            <h2 className="font-serif text-[2.3rem] md:text-[3.6rem] leading-[1.08] mt-4 !text-[#F6F2EB]">La vostra prossima vacanza comincia da qui.</h2>
            <div className="mt-4 space-y-3 text-[17px] leading-[1.7] text-[#F6F2EB]/75 max-w-[46ch]">
              <p>Un weekend sulla neve, una settimana in famiglia o qualche giorno per ritrovare il piacere di stare all’aria aperta.</p>
              <p>Qualunque sia l’occasione, Chalet Holly-Wood è pronto ad accogliervi.</p>
              <p>
                Raccontateci quando vorreste partire e quante persone sarete: vi aiuteremo a individuare l’appartamento più adatto e
                vi invieremo una proposta personalizzata.
              </p>
            </div>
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
