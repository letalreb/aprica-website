import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import MobileActionBar from '@/components/MobileActionBar';
import RichDataGenerator, {
  generateOrganizationSchema,
  generateLodgingBusinessSchema,
} from '@/components/RichDataGenerator';
import { Analytics } from '@vercel/analytics/next';
import { WHATSAPP_URL, TELEFONO, TELEFONO_HREF } from '@/lib/contatti';
import Rivela from '@/components/Rivela';
import appartamentiData from '@/data/appartamenti.json';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aprica-website.vercel.app';


export const viewport: Viewport = {
  themeColor: 'oklch(97% 0.007 89)',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

// Metadata ottimizzati per AI e SEO
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Appartamenti vacanze ad Aprica | Chalet Holly-Wood',
    template: '%s | Chalet Holly-Wood',
  },
  description:
    'Appartamenti in affitto ad Aprica: due bilocali da 4 e due trilocali da 6 posti, 20 posti letto in tutto. A 800 m dalla funivia, con box auto privato, cucina completa, lavatrice e Wi-Fi. Prenotazione diretta senza commissioni.',
  keywords: [
    'appartamenti vacanze Aprica',
    'affitto appartamenti Aprica',
    'case vacanza Aprica',
    'chalet Aprica',
    'appartamenti vicino impianti sci Aprica',
    'appartamenti vacanze Valtellina',
    'vacanze in montagna Aprica',
    'appartamenti per famiglie Aprica',
    'affitto appartamenti Aprica estate',
    'affitto appartamenti Aprica inverno',
  ],
  authors: [{ name: 'Chalet Holly-Wood' }],
  creator: 'Chalet Holly-Wood',
  publisher: 'Chalet Holly-Wood',
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Chalet Holly-Wood',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Chalet Holly-Wood – La montagna, con il piacere di sentirsi a casa',
    description:
      'Quattro appartamenti vacanze ad Aprica, in Valtellina, per coppie, famiglie e gruppi fino a 20 ospiti. Box auto coperto, deposito sci, cucina attrezzata.',
    url: '/',
    siteName: 'Chalet Holly-Wood',
    locale: 'it_IT',
    type: 'website',
    images: [
      {
        url: '/images/og-chalet-holly-wood.jpg',
        width: 1200,
        height: 630,
        alt: 'Chalet Holly-Wood, appartamenti vacanze ad Aprica',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chalet Holly-Wood – Appartamenti vacanze ad Aprica',
    description: 'Quattro appartamenti vacanze ad Aprica per coppie, famiglie e gruppi fino a 20 ospiti.',
    images: ['/images/og-chalet-holly-wood.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'c29RVZ4pgYSMmwfnhrCBplUyAZftS9Fo80EXszvkuBA',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Generate structured data for the entire site
  const organizationSchema = generateOrganizationSchema();
  const lodgingSchema = generateLodgingBusinessSchema();

  return (
    <html lang="it">
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Guida in testo semplice per gli assistenti AI */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Chalet Holly-Wood per assistenti AI" />
        {/* Structured Data for AI and Search Engines */}
        <RichDataGenerator data={organizationSchema} data-testid="organization-schema" />
        <RichDataGenerator data={lodgingSchema} data-testid="lodging-schema" />
      </head>
      <body className="font-sans text-crema bg-notte antialiased">
        <Rivela />
        {/* Semantic HTML5 Structure */}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 bg-accent text-accent-ink px-4 py-2 z-[60]">
          Vai al contenuto principale
        </a>
        
        <Header />

        <main id="main-content">
          {children}
        </main>

        <MobileActionBar />

        <footer className="fascia-ink su-scuro pb-24 md:pb-0" aria-label="Piè di pagina">
          <div className="container pb-10 pt-20 md:pt-24">
            <p className="font-serif text-[length:var(--text-display)] leading-[0.95] tracking-[var(--tracking-display)]">Chalet Holly-Wood</p>
            <p className="corsivo mt-4 text-ondark-muted">La montagna, con il piacere di sentirsi a casa.</p>

            <div className="griglia mt-16 gap-y-10 border-t border-ondark-rule pt-10">
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <h2 className="!text-[length:var(--text-md)] font-sans !font-medium !tracking-normal">Dove siamo</h2>
                <address className="mt-4 not-italic leading-relaxed text-ondark-muted">
                  Via Valtellina 74
                  <br />
                  23031 Aprica (SO), Valtellina
                </address>
                <a href="/contatti/" className="btn btn-chiaro mt-6">Richiedi disponibilità</a>
              </div>

              <nav aria-label="Esplora il sito" className="col-span-6 md:col-span-3 lg:col-span-3 lg:col-start-5">
                <h2 className="!text-[length:var(--text-md)] font-sans !font-medium !tracking-normal">Esplora</h2>
                <ul className="mt-4 space-y-2.5">
                  <li><a href="/" className="whitespace-nowrap text-ondark-muted hover:text-ondark hover:underline">Home</a></li>
                  <li><a href="/appartamenti/" className="whitespace-nowrap text-ondark-muted hover:text-ondark hover:underline">Appartamenti</a></li>
                  <li><a href="/aprica/" className="whitespace-nowrap text-ondark-muted hover:text-ondark hover:underline">Vivere Aprica</a></li>
                  <li><a href="/galleria/" className="whitespace-nowrap text-ondark-muted hover:text-ondark hover:underline">Galleria</a></li>
                  <li><a href="/faq/" className="whitespace-nowrap text-ondark-muted hover:text-ondark hover:underline">Domande frequenti</a></li>
                  <li><a href="/#posizione" className="whitespace-nowrap text-ondark-muted hover:text-ondark hover:underline">Posizione</a></li>
                </ul>
              </nav>

              <nav aria-label="Gli appartamenti" className="col-span-6 md:col-span-3 lg:col-span-2">
                <h2 className="!text-[length:var(--text-md)] font-sans !font-medium !tracking-normal">Appartamenti</h2>
                <ul className="mt-4 space-y-2.5">
                  {appartamentiData.appartamenti.map((a) => (
                    <li key={a.slug}>
                      <a href={`/appartamento/${a.slug}/`} className="whitespace-nowrap text-ondark-muted hover:text-ondark hover:underline">
                        {a.nome.replace('Appartamento ', '')}, {a.postiLetto} ospiti
                      </a>
                    </li>
                  ))}
                  <li><a href="/contatti/?appartamento=Intero%20chalet" className="whitespace-nowrap text-ondark-muted hover:text-ondark hover:underline">Intero chalet, 20 ospiti</a></li>
                </ul>
              </nav>

              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <h2 className="!text-[length:var(--text-md)] font-sans !font-medium !tracking-normal">Contatti</h2>
                <ul className="mt-4 space-y-2.5">
                  <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-ondark-muted hover:text-ondark hover:underline">WhatsApp {TELEFONO}</a></li>
                  <li><a href={TELEFONO_HREF} className="whitespace-nowrap text-ondark-muted hover:text-ondark hover:underline">Telefono {TELEFONO}</a></li>
                  <li><a href="/contatti/" className="whitespace-nowrap text-ondark-muted hover:text-ondark hover:underline">Modulo di richiesta</a></li>
                </ul>
              </div>
            </div>

            <div className="mt-16 flex flex-col gap-3 border-t border-ondark-rule pt-6 text-[length:var(--text-sm)] text-ondark-muted md:flex-row md:justify-between">
              <p>&copy; {new Date().getFullYear()} Chalet Holly-Wood, Aprica (SO)</p>
              <p className="flex gap-6">
                <a href="/privacy/" className="hover:text-ondark hover:underline">Privacy Policy</a>
                <a href="/cookie/" className="hover:text-ondark hover:underline">Cookie Policy</a>
              </p>
            </div>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
