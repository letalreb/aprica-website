import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RichDataGenerator, { generateAccommodationSchema, generateBreadcrumbSchema } from '@/components/RichDataGenerator';
import appartamentiData from '@/data/appartamenti.json';
import ContactForm from '@/components/ContactForm';
import ImageGallery from '@/components/ImageGallery';
import CardAppartamento from '@/components/CardAppartamento';
import IconaComfort, { COMFORT } from '@/components/IconeComfort';
import { INDICAZIONI_URL } from '@/components/Mappa';
import { altFoto } from '@/lib/foto';
import { WHATSAPP_URL, TELEFONO, TELEFONO_HREF } from '@/lib/contatti';

const trova = (slug: string) => appartamentiData.appartamenti.find((a) => a.slug === slug);
const nomeBreve = (n: string) => n.replace(/^Appartamento\s+/i, '');

export async function generateStaticParams() {
  return appartamentiData.appartamenti.map((apt) => ({ slug: apt.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const apt = trova(params.slug);
  if (!apt) return { title: 'Appartamento non trovato' };
  const nome = nomeBreve(apt.nome);
  const titolo = `${nome}, ${apt.tipo.toLowerCase()} per ${apt.postiLetto} ospiti ad Aprica`;
  const descrizione = `${apt.breve} ${apt.tipo} di ${apt.superficieMq} m² per ${apt.postiLetto} ospiti allo Chalet Holly-Wood di Aprica, con box auto coperto e deposito sci.`;
  return {
    title: titolo,
    description: descrizione,
    alternates: { canonical: `/appartamento/${apt.slug}/` },
    openGraph: {
      title: `${titolo} | Chalet Holly-Wood`,
      description: descrizione,
      url: `/appartamento/${apt.slug}/`,
      type: 'website',
      images: [{ url: apt.image, alt: `${apt.nome}, Chalet Holly-Wood ad Aprica` }],
    },
    twitter: { card: 'summary_large_image', title: titolo, description: descrizione, images: [apt.image] },
  };
}

const sezione = 'mx-auto max-w-[1400px] px-5 md:px-[5vw]';
const h2 = 'font-serif text-[2.1rem] md:text-[2.8rem] leading-[1.08] text-inchiostro';

export default function AppartamentoPage({ params }: { params: { slug: string } }) {
  const apt = trova(params.slug);
  if (!apt) notFound();

  const nome = nomeBreve(apt.nome);
  const camere = Number(apt.composizione.match(/(\d+)\s*camer/i)?.[1] ?? 0);
  const bagni = Number(apt.composizione.match(/(\d+)\s*bagn/i)?.[1] ?? 0);
  const foto = apt.immagini.map((src) => ({ src, alt: `${altFoto(src, 'Interni')} – ${apt.nome}` }));
  const altri = appartamentiData.appartamenti.filter((a) => a.slug !== apt.slug);

  const accommodationSchema = generateAccommodationSchema(apt, 'it');
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Appartamenti', url: '/appartamenti/' },
    { name: apt.nome },
  ]);

  const dati = [
    ['Tipologia', apt.tipo],
    ['Superficie', `circa ${apt.superficieMq} m²`],
    ['Ospiti', `fino a ${apt.postiLetto}`],
    ['Camere', String(camere)],
    ['Bagni', String(bagni)],
    ['Piano', apt.piano === 2 ? '2° (mansarda)' : `${apt.piano}°`],
  ];

  return (
    <>
      <RichDataGenerator data={accommodationSchema} />
      <RichDataGenerator data={breadcrumbSchema} />

      {/* 1-2. Hero fotografico, nome e sottotitolo */}
      <section className="relative h-[78svh] min-h-[520px] overflow-hidden bg-antracite">
        <img src={apt.image} alt={`${altFoto(apt.image, 'Interni')} – ${apt.nome}`} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/70" aria-hidden="true" />
        <div className={`${sezione} relative flex h-full flex-col justify-end pb-14 text-white`}>
          <nav aria-label="Percorso" className="mb-6 text-[13px] text-white/80">
            <ol className="flex flex-wrap gap-2">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/appartamenti/" className="hover:text-white">Appartamenti</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{nome}</li>
            </ol>
          </nav>
          <p className="etichetta !text-white/85">{apt.tipo} · {apt.superficieMq} m² · {apt.postiLetto} ospiti</p>
          <h1 className="mt-3 font-serif text-[3.4rem] md:text-[6rem] leading-[0.95]">{nome}</h1>
          <p className="mt-3 font-serif italic text-[1.7rem] md:text-[2.2rem] text-white/90">{apt.sottotitolo}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#richiesta" className="btn btn-chiaro">Richiedi disponibilità</a>
            <a href="#foto" className="btn btn-secondario text-white">Guarda le foto</a>
          </div>
        </div>
      </section>

      {/* 3-5. Descrizione, dati, distribuzione */}
      <section className={`${sezione} py-20 md:py-28 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20`}>
        <div className="rivela">
          <p className="etichetta">L’appartamento</p>
          <h2 className={`${h2} mt-4`}>{apt.sottotitolo}</h2>
          <p className="mt-6 text-[17px] leading-[1.8] text-cenere max-w-[62ch]">{apt.descrizione}</p>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div className="border-t border-linea pt-5">
              <h3 className="font-serif text-[1.7rem] text-inchiostro">D’inverno</h3>
              <p className="mt-2 leading-relaxed text-cenere">{apt.inverno}</p>
            </div>
            <div className="border-t border-linea pt-5">
              <h3 className="font-serif text-[1.7rem] text-inchiostro">D’estate</h3>
              <p className="mt-2 leading-relaxed text-cenere">{apt.estate}</p>
            </div>
          </div>
        </div>
        <aside className="rivela bg-white border border-linea p-7 md:p-9 self-start" aria-labelledby="dati-heading">
          <h2 id="dati-heading" className="font-serif text-[1.9rem] text-inchiostro">In breve</h2>
          <dl className="mt-5 divide-y divide-linea border-y border-linea">
            {dati.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 py-3 text-[15px]">
                <dt className="text-cenere">{k}</dt>
                <dd className="text-right text-inchiostro">{v}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-8 etichetta">Gli ambienti</h3>
          <ul className="mt-3 space-y-2 text-[15px] text-inchiostro">
            {apt.ambienti.map((a) => (
              <li key={a} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-larice" />
                {a}
              </li>
            ))}
          </ul>
          <a href="#richiesta" className="btn btn-primario mt-9 w-full">Richiedi disponibilità</a>
        </aside>
      </section>

      {/* 6. Galleria */}
      <section id="foto" aria-labelledby="foto-heading" className="bg-notte-profonda scroll-mt-20">
        <div className={`${sezione} py-20 md:py-24`}>
          <h2 id="foto-heading" className={h2}>Le foto</h2>
          <div className="mt-10">
            <ImageGallery images={foto} max={12} />
          </div>
        </div>
      </section>

      {/* 7. Dotazioni */}
      <section aria-labelledby="dotazioni-heading" className={`${sezione} py-20 md:py-24`}>
        <h2 id="dotazioni-heading" className={`${h2} rivela`}>Dotazioni</h2>
        <ul className="mt-10 grid grid-cols-2 gap-px border border-linea bg-linea sm:grid-cols-3">
          {COMFORT.map((c) => (
            <li key={c.nome} className="flex flex-col items-start gap-3 bg-white p-5 last:col-span-2 sm:last:col-span-1 md:flex-row md:items-center md:p-6">
              <span className="text-bosco"><IconaComfort nome={c.nome} /></span>
              <span className="text-[15px] text-inchiostro">{c.label}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-cenere">
          {apt.caratteristiche.map((c) => (
            <li key={c}>· {c}</li>
          ))}
        </ul>
      </section>

      {/* 8. Posizione */}
      <section aria-labelledby="posizione-heading" className="bg-white border-y border-linea">
        <div className={`${sezione} py-20 md:py-24 grid gap-10 md:grid-cols-[1fr_1.2fr] items-center`}>
          <div className="rivela">
            <h2 id="posizione-heading" className={h2}>Dove si trova</h2>
            <address className="mt-5 not-italic text-[17px] text-inchiostro">Via Valtellina 74, 23031 Aprica (SO)</address>
            <p className="mt-3 text-cenere max-w-[46ch]">
              A pochi passi dal centro di Aprica, con gli impianti di risalita comodamente raggiungibili.
            </p>
            <a href={INDICAZIONI_URL} target="_blank" rel="noopener noreferrer" className="link-freccia mt-6">
              Indicazioni stradali <span aria-hidden="true">→</span>
            </a>
          </div>
          <dl className="rivela grid grid-cols-3 border-y border-linea text-center">
            {[
              ['800 m', 'Impianti di risalita'],
              ['200 m', 'Centro del paese'],
              ['150 m', 'Supermercato'],
            ].map(([v, l], i) => (
              <div key={l} className={`py-6 ${i ? 'border-l border-linea' : ''}`}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-serif text-[2rem] text-bosco leading-none">{v}</dd>
                <dd className="mt-2 text-[12px] uppercase tracking-[0.12em] text-cenere">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 9. Richiesta */}
      <section id="richiesta" aria-labelledby="richiesta-heading" className="su-scuro bg-antracite text-avorio scroll-mt-20">
        <div className={`${sezione} py-20 md:py-24 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16 items-start`}>
          <div>
            <p className="etichetta !text-avorio/60">Richiedi disponibilità</p>
            <h2 id="richiesta-heading" className="mt-4 font-serif text-[2.3rem] md:text-[3.2rem] leading-[1.05] !text-avorio">
              Il vostro soggiorno in {nome}
            </h2>
            <p className="mt-5 text-[17px] leading-[1.75] text-avorio/80 max-w-[46ch]">
              Indicateci le date e quante persone sarete: verifichiamo la disponibilità e vi inviamo una proposta
              personalizzata.
            </p>
            <p className="mt-6 text-[15px] text-avorio/70">
              Preferite parlarne?{' '}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-avorio">WhatsApp</a>{' '}
              o <a href={TELEFONO_HREF} className="underline underline-offset-4 text-avorio">{TELEFONO}</a>.
            </p>
          </div>
          <ContactForm appartamento={nome} />
        </div>
      </section>

      {/* 10. Altri appartamenti */}
      <section aria-labelledby="altri-heading" className={`${sezione} py-20 md:py-28`}>
        <h2 id="altri-heading" className={h2}>Gli altri appartamenti</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {altri.map((a) => (
            <CardAppartamento key={a.slug} apt={a} />
          ))}
        </div>
      </section>
    </>
  );
}
