import type { Metadata } from 'next';
import ImageGallery from '@/components/ImageGallery';
import Intestazione from '@/components/Intestazione';

export const metadata: Metadata = {
  title: 'Foto degli appartamenti vacanze ad Aprica',
  description: 'Le foto degli appartamenti dello Chalet Holly-Wood ad Aprica: interni, terrazze e panorama, d’inverno e d’estate.',
  alternates: {
    canonical: '/galleria/',
  },
  openGraph: {
    title: 'Foto degli appartamenti vacanze ad Aprica | Chalet Holly-Wood',
    description: 'Interni, terrazze e panorama degli appartamenti dello Chalet Holly-Wood ad Aprica.',
    url: '/galleria/',
    type: 'website',
    images: [
      {
        url: '/images/intro/IMG_20251220_163427.jpg',
        width: 1200,
        height: 630,
        alt: 'Galleria foto Chalet Holly-Wood',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Foto degli appartamenti vacanze ad Aprica | Chalet Holly-Wood',
    description: 'Foto degli appartamenti dello Chalet Holly-Wood ad Aprica.',
    images: ['/images/intro/IMG_20251220_163427.jpg'],
  },
};

// Tutte le immagini disponibili organizzate per appartamento
const allImages = [
  // Foto di dicembre 2026
  { src: '/images/foto-2026/soggiorno-trilocale-scala.webp', alt: 'Soggiorno sotto le travi con la scala in legno e il muro in pietra - Chalet Holly-Wood' },
  { src: '/images/foto-2026/cucina-trilocale.webp', alt: 'Cucina sotto le travi in legno, con pensili cannettati e muro in pietra - Chalet Holly-Wood' },
  { src: '/images/foto-2026/mansarda-camera-matrimoniale.webp', alt: 'Camera matrimoniale in mansarda con travi in legno a vista - Chalet Holly-Wood' },
  { src: '/images/foto-2026/mansarda-camera-dalla-porta.webp', alt: 'Camera in mansarda con lucernario - Chalet Holly-Wood' },
  { src: '/images/foto-2026/mansarda-cameretta.webp', alt: 'Cameretta in mansarda con scrivania e letto singolo - Chalet Holly-Wood' },
  { src: '/images/foto-2026/muro-pietra-dettaglio.webp', alt: 'Dettaglio del muro in pietra antica - Chalet Holly-Wood' },
  { src: '/images/foto-2026/cucina-trilocale-muro-pietra.webp', alt: 'Cucina sotto le travi con il muro in pietra illuminato - Chalet Holly-Wood' },
  { src: '/images/foto-2026/casa-luci-fiocchi-neve.webp', alt: 'La casa in larice con la recinzione della terrazza decorata di luci a fiocco di neve - Chalet Holly-Wood' },
  { src: '/images/foto-2026/notte-albero-natale.webp', alt: 'La casa di sera, con l’albero di Natale e il braciere acceso sulla terrazza - Chalet Holly-Wood' },
  { src: '/images/foto-2026/facciata-strada-sole.webp', alt: 'La casa vista dalla strada, con i box auto in legno - Chalet Holly-Wood' },
  { src: '/images/foto-2026/camera-matrimoniale-larice.webp', alt: 'Camera matrimoniale con piumone alpino e armadio a specchio - Chalet Holly-Wood' },
  { src: '/images/foto-2026/cucina-corridoio.webp', alt: 'Cucina con frigorifero e dispensa - Chalet Holly-Wood' },
  { src: '/images/foto-2026/cucina-isola-porte.webp', alt: 'Cucina con penisola e mobile contenitore - Chalet Holly-Wood' },
  { src: '/images/foto-2026/terrazza-fuoco-campanile.webp', alt: 'Braciere acceso sulla terrazza con vista sul paese e sul campanile - Chalet Holly-Wood' },
  { src: '/images/foto-2026/terrazza-fuoco-tramonto.webp', alt: 'La terrazza al tramonto con le montagne innevate - Chalet Holly-Wood' },
  { src: '/images/foto-2026/terrazza-luci-notte.webp', alt: 'La terrazza illuminata la sera - Chalet Holly-Wood' },
  { src: '/images/foto-2026/soggiorno-divano-balcone.webp', alt: 'Soggiorno con divano e porta finestra sul balcone - Chalet Holly-Wood' },
  { src: '/images/foto-2026/vista-dal-balcone.webp', alt: 'Vista sul paese e sulle montagne dal balcone - Chalet Holly-Wood' },
  { src: '/images/foto-2026/cucina-soggiorno.webp', alt: 'Cucina e soggiorno con parquet in rovere - Chalet Holly-Wood' },
  { src: '/images/foto-2026/tavolo-tv-muro-pietra.webp', alt: 'Zona pranzo con TV e muro in pietra a vista - Chalet Holly-Wood' },
  { src: '/images/foto-2026/cucina-pensili-legno.webp', alt: 'Cucina con pensili in legno e piano a induzione - Chalet Holly-Wood' },
  { src: '/images/foto-2026/cucina-muro-pietra.webp', alt: 'Cucina e muro in pietra a vista - Chalet Holly-Wood' },
  // Esterni (foto reali, novembre 2026 e estate)
  { src: '/images/foto-2026/casa-autunno-balconi.webp', alt: 'La casa in larice con i balconi in legno, tra i boschi d’autunno - Chalet Holly-Wood' },
  { src: '/images/esterni/terrazza-estate-relax.webp', alt: 'Terrazza con salotto esterno e vista sulla valle - Chalet Holly-Wood' },
  { src: '/images/esterni/esterno-terrazza-autunno.webp', alt: 'La terrazza dello chalet in autunno - Chalet Holly-Wood' },
  // Immagini intro / panoramiche
  {
    src: '/images/intro/IMG_20251220_144315.jpg',
    alt: 'Vista panoramica degli appartamenti - Chalet Holly-Wood',
  },
  {
    src: '/images/intro/IMG_20251220_163424.jpg',
    alt: 'Esterno e vista montagna - Chalet Holly-Wood',
  },
  {
    src: '/images/intro/IMG_20251220_163427.jpg',
    alt: 'Vista appartamenti con terrazzo - Chalet Holly-Wood',
  },
  {
    src: '/images/intro/IMG_20251220_163607.jpg',
    alt: 'Vista esterna struttura - Chalet Holly-Wood',
  },
  {
    src: '/images/intro/WhatsApp Image 2026-01-12 at 22.33.59 (4).jpeg',
    alt: 'Interni moderni degli appartamenti - Chalet Holly-Wood',
  },
  {
    src: '/images/intro/WhatsApp Image 2026-01-12 at 22.33.59 (5).jpeg',
    alt: 'Zona living con vista - Chalet Holly-Wood',
  },
  {
    src: '/images/intro/WhatsApp Image 2026-01-12 at 22.33.59.jpeg',
    alt: 'Cucina moderna attrezzata - Chalet Holly-Wood',
  },
  {
    src: '/images/intro/WhatsApp Image 2026-01-12 at 22.34.00 (1).jpeg',
    alt: 'Camera da letto accogliente - Chalet Holly-Wood',
  },
  {
    src: '/images/intro/WhatsApp Image 2026-01-12 at 22.34.00 (10).jpeg',
    alt: 'Spazi luminosi e confortevoli - Chalet Holly-Wood',
  },
  {
    src: '/images/intro/WhatsApp Image 2026-01-12 at 22.34.00 (2).jpeg',
    alt: 'Dettagli degli interni - Chalet Holly-Wood',
  },
  
  // Appartamento Larice (app1)
  {
    src: '/images/app1/IMG_20251128_095112.jpg',
    alt: 'Appartamento Larice - Vista esterna',
  },
  {
    src: '/images/app1/IMG_20251220_120620.jpg',
    alt: 'Appartamento Larice - Soggiorno',
  },
  {
    src: '/images/app1/IMG_20251220_120627.jpg',
    alt: 'Appartamento Larice - Cucina',
  },
  {
    src: '/images/app1/WhatsApp Image 2026-01-12 at 22.33.58 (1).jpeg',
    alt: 'Appartamento Larice - Dettaglio interni',
  },
  {
    src: '/images/app1/WhatsApp Image 2026-01-12 at 22.33.59 (2).jpeg',
    alt: 'Appartamento Larice - Camera da letto',
  },
  {
    src: '/images/app1/WhatsApp Image 2026-01-12 at 22.34.00 (1).jpeg',
    alt: 'Appartamento Larice - Bagno moderno',
  },
  {
    src: '/images/app1/WhatsApp Image 2026-01-12 at 22.34.00 (10).jpeg',
    alt: 'Appartamento Larice - Zona relax',
  },
  
  // Appartamento Cembro (app2)
  {
    src: '/images/app2/IMG_20250831_120852.jpg',
    alt: 'Appartamento Cembro - Vista panoramica',
  },
  {
    src: '/images/app2/IMG_20251220_115211.jpg',
    alt: 'Appartamento Cembro - Living',
  },
  {
    src: '/images/app2/IMG_20251220_144302.jpg',
    alt: 'Appartamento Cembro - Cucina attrezzata',
  },
  {
    src: '/images/app2/IMG_20251220_144315.jpg',
    alt: 'Appartamento Cembro - Zona giorno',
  },
  {
    src: '/images/app2/IMG_20251220_151911.jpg',
    alt: 'Appartamento Cembro - Camera matrimoniale',
  },
  {
    src: '/images/app2/IMG_20251220_152054.jpg',
    alt: 'Appartamento Cembro - Dettagli',
  },
  {
    src: '/images/app2/IMG_20251220_163313.jpg',
    alt: 'Appartamento Cembro - Balcone con vista',
  },
  {
    src: '/images/app2/IMG_20251220_163424.jpg',
    alt: 'Appartamento Cembro - Esterno',
  },
  
  // Appartamento Betulla (app3)
  {
    src: '/images/app3/WhatsApp Image 2026-01-12 at 22.33.58 (1).jpeg',
    alt: 'Appartamento Betulla - Interni moderni',
  },
  {
    src: '/images/app3/WhatsApp Image 2026-01-12 at 22.33.59 (2).jpeg',
    alt: 'Appartamento Betulla - Soggiorno',
  },
  {
    src: '/images/app3/WhatsApp Image 2026-01-12 at 22.33.59 (3).jpeg',
    alt: 'Appartamento Betulla - Cucina',
  },
  {
    src: '/images/app3/WhatsApp Image 2026-01-12 at 22.33.59 (4).jpeg',
    alt: 'Appartamento Betulla - Camera',
  },
  {
    src: '/images/app3/WhatsApp Image 2026-01-12 at 22.33.59 (5).jpeg',
    alt: 'Appartamento Betulla - Zona living',
  },
  {
    src: '/images/app3/WhatsApp Image 2026-01-12 at 22.34.00 (1).jpeg',
    alt: 'Appartamento Betulla - Bagno',
  },
  
  // Appartamento Abete (app4)
  {
    src: '/images/app4/IMG_20250831_120821.jpg',
    alt: 'Appartamento Abete - Vista esterna',
  },
  {
    src: '/images/app4/IMG_20250831_120852.jpg',
    alt: 'Appartamento Abete - Panorama montagne',
  },
  {
    src: '/images/app4/IMG_20251220_115211.jpg',
    alt: 'Appartamento Abete - Soggiorno',
  },
  {
    src: '/images/app4/IMG_20251220_144302.jpg',
    alt: 'Appartamento Abete - Cucina moderna',
  },
  {
    src: '/images/app4/IMG_20251220_144315.jpg',
    alt: 'Appartamento Abete - Living',
  },
  {
    src: '/images/app4/IMG_20251220_151911.jpg',
    alt: 'Appartamento Abete - Camera matrimoniale',
  },
  {
    src: '/images/app4/IMG_20251220_152054.jpg',
    alt: 'Appartamento Abete - Dettagli interni',
  },
  {
    src: '/images/app4/IMG_20251220_163313.jpg',
    alt: 'Appartamento Abete - Balcone',
  },
];

export default function GalleriaPage() {
  return (
    <>
      <Intestazione
        percorso="Galleria"
        titolo="Il piacere di svegliarsi in montagna"
        riga="Interni, terrazze e il panorama dalle finestre, d’inverno e d’estate: le foto reali di Chalet Holly-Wood."
      />
      <section className="pb-[var(--section-gap)] pt-[var(--section-gap-s)]" aria-label="Foto">
        <div className="container">
          <ImageGallery images={allImages} />
        </div>
      </section>
      <section className="sezione-s fascia-paper-2" aria-labelledby="dopo-foto">
        <div className="container flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 id="dopo-foto">Scegliete il vostro appartamento</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="/appartamenti/" className="btn btn-secondario text-ink">Scopri gli appartamenti</a>
            <a href="/contatti/" className="btn btn-primario">Richiedi disponibilità</a>
          </div>
        </div>
      </section>
    </>
  );
}
