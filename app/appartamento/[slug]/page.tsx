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


export default function AppartamentoPage({ params }: { params: { slug: string } }) {
  const apt = trova(params.slug);
  if (!apt) notFound();

  const nome = nomeBreve(apt.nome);
  const camere = Number(apt.composizione.match(/(\d+)\s*camer/i)?.[1] ?? 0);
  const bagni = Number(apt.composizione.match(/(\d+)\s*bagn/i)?.[1] ?? 0);
  const foto = apt.immagini.map((src) => ({ src, alt: `${altFoto(src, 'Interni')}, ${apt.nome}` }));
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

      {/* Ledge: la foto dell'appartamento, il nome appoggiato in basso */}
      <section className="su-foto relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink" aria-labelledby="nome-apt">
        <img src={apt.image} alt={`${altFoto(apt.image, 'Interni')}, ${apt.nome}`} fetchPriority="high" className="foto absolute inset-0" />
        <div className="velo absolute inset-0" aria-hidden="true" />
        <div className="container relative pb-12 pt-40 md:pb-16">
          <nav aria-label="Percorso" className="mb-8 text-[length:var(--text-sm)] text-ondark-muted">
            <ol className="flex flex-wrap gap-2">
              <li><a href="/" className="hover:text-ondark hover:underline">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/appartamenti/" className="hover:text-ondark hover:underline">Appartamenti</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ondark">{nome}</li>
            </ol>
          </nav>
          <h1 id="nome-apt">{nome}</h1>
          <p className="lead mt-4 !text-ondark">
            {apt.sottotitolo}. {apt.tipo} di {apt.superficieMq} m², fino a {apt.postiLetto} ospiti.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#richiesta" className="btn btn-chiaro">Richiedi disponibilità</a>
            <a href="#foto" className="btn btn-secondario">Guarda le foto</a>
          </div>
        </div>
      </section>

      {/* Descrizione e scheda */}
      <section className="sezione" aria-labelledby="descrizione">
        <div className="container griglia gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <h2 id="descrizione">{apt.sottotitolo}</h2>
            <p className="testo mt-8 !text-[length:var(--text-lead)] !leading-[1.6]">{apt.descrizione}</p>
            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              <div className="border-t border-rule pt-6">
                <h3>D’inverno</h3>
                <p className="testo mt-3">{apt.inverno}</p>
              </div>
              <div className="border-t border-rule pt-6">
                <h3>D’estate</h3>
                <p className="testo mt-3">{apt.estate}</p>
              </div>
            </div>
          </div>
          <aside className="col-span-12 self-start border-t border-ink pt-6 lg:col-span-4 lg:col-start-9" aria-labelledby="dati-heading">
            <h2 id="dati-heading" className="!text-[length:var(--text-2xl)]">In breve</h2>
            <dl className="mt-5 border-t border-rule">
              {dati.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-b border-rule py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-10 !text-[length:var(--text-xl)]">Gli ambienti</h3>
            <ul className="mt-3 border-t border-rule">
              {apt.ambienti.map((a) => (
                <li key={a} className="border-b border-rule py-3 text-ink">{a}</li>
              ))}
            </ul>
            <a href="#richiesta" className="btn btn-primario mt-8 w-full">Richiedi disponibilità</a>
          </aside>
        </div>
      </section>

      {/* Le foto */}
      <section id="foto" className="sezione fascia-paper-2 scroll-mt-20" aria-labelledby="foto-heading">
        <div className="container">
          <h2 id="foto-heading">Le foto</h2>
          <div className="mt-12">
            <ImageGallery images={foto} max={12} />
          </div>
        </div>
      </section>

      {/* Dotazioni e posizione */}
      <section className="sezione" aria-labelledby="dotazioni-heading">
        <div className="container griglia gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <h2 id="dotazioni-heading">Dotazioni</h2>
            <ul className="mt-10 grid border-t border-rule sm:grid-cols-2 sm:gap-x-[var(--gap-columns)]">
              {COMFORT.map((c) => (
                <li key={c.nome} className="flex items-center gap-4 border-b border-rule py-4 sm:last:col-span-2">
                  <span className="text-accent"><IconaComfort nome={c.nome} /></span>
                  <span className="text-[length:var(--text-lead)] text-ink">{c.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <h2 className="!text-[length:var(--text-2xl)]">Dove si trova</h2>
            <address className="mt-5 not-italic text-ink">Via Valtellina 74, 23031 Aprica (SO)</address>
            <p className="testo mt-3">A pochi passi dal centro di Aprica, con gli impianti di risalita comodamente raggiungibili.</p>
            <dl className="mt-6 border-t border-rule">
              {[
                ['800 m', 'Impianti di risalita'],
                ['200 m', 'Centro del paese'],
                ['150 m', 'Supermercato'],
              ].map(([v, l]) => (
                <div key={l} className="flex items-baseline justify-between gap-6 border-b border-rule py-3">
                  <dt className="text-ink-2">{l}</dt>
                  <dd className="figure font-serif text-[length:var(--text-2xl)] leading-none text-accent">{v}</dd>
                </div>
              ))}
            </dl>
            <a href={INDICAZIONI_URL} target="_blank" rel="noopener noreferrer" className="link mt-6 inline-block">
              Indicazioni stradali
            </a>
          </div>
        </div>
      </section>

      {/* Richiesta */}
      <section id="richiesta" className="sezione fascia-ink su-scuro scroll-mt-20" aria-labelledby="richiesta-heading">
        <div className="container griglia gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h2 id="richiesta-heading">Il vostro soggiorno in {nome}</h2>
            <p className="lead mt-5">
              Indicateci le date e quante persone sarete: verifichiamo la disponibilità e vi inviamo una proposta personalizzata.
            </p>
            <p className="testo mt-8">
              Preferite parlarne?{' '}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link">WhatsApp</a> o{' '}
              <a href={TELEFONO_HREF} className="link whitespace-nowrap">{TELEFONO}</a>.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <ContactForm appartamento={nome} />
          </div>
        </div>
      </section>

      {/* Gli altri appartamenti */}
      <section className="sezione" aria-labelledby="altri-heading">
        <div className="container">
          <h2 id="altri-heading">Gli altri appartamenti</h2>
          <ul className="mt-12 grid gap-x-[var(--gap-columns)] gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {altri.map((a) => (
              <li key={a.slug}>
                <CardAppartamento apt={a} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
