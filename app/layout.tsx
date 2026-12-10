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
  themeColor: '#F7F5F0',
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
        {/* Structured Data for AI and Search Engines */}
        <RichDataGenerator data={organizationSchema} data-testid="organization-schema" />
        <RichDataGenerator data={lodgingSchema} data-testid="lodging-schema" />
      </head>
      <body className="font-sans text-crema bg-notte antialiased">
        <Rivela />
        {/* Semantic HTML5 Structure */}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 bg-bosco text-white px-4 py-2 z-[60]">
          Vai al contenuto principale
        </a>
        
        <Header />

        <main id="main-content">
          {children}
        </main>

        <MobileActionBar />

        <footer className="su-scuro bg-antracite text-avorio pb-24 md:pb-0">
          <div className="mx-auto max-w-[1400px] px-5 md:px-[5vw] py-16 md:py-20">
            <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
              <div>
                <p className="font-serif text-[2.2rem] leading-none">Chalet Holly-Wood</p>
                <p className="mt-3 font-serif italic text-xl text-avorio/80">La montagna, con il piacere di sentirsi a casa.</p>
                <address className="mt-6 not-italic text-sm leading-relaxed text-avorio/70">
                  Via Valtellina 74<br />23031 Aprica (SO), Valtellina
                </address>
                <a href="/contatti/" className="btn btn-chiaro mt-8">Richiedi disponibilità</a>
              </div>

              <nav aria-label="Esplora il sito">
                <h2 className="etichetta !text-avorio/60">Esplora</h2>
                <ul className="mt-4 space-y-2.5 text-[15px]">
                  <li><a href="/" className="text-avorio/85 hover:text-white">Home</a></li>
                  <li><a href="/appartamenti/" className="text-avorio/85 hover:text-white">Appartamenti</a></li>
                  <li><a href="/aprica/" className="text-avorio/85 hover:text-white">Vivere Aprica</a></li>
                  <li><a href="/galleria/" className="text-avorio/85 hover:text-white">Galleria</a></li>
                  <li><a href="/faq/" className="text-avorio/85 hover:text-white">Domande frequenti</a></li>
                  <li><a href="/#posizione" className="text-avorio/85 hover:text-white">Posizione</a></li>
                </ul>
              </nav>

              <nav aria-label="Gli appartamenti">
                <h2 className="etichetta !text-avorio/60">Appartamenti</h2>
                <ul className="mt-4 space-y-2.5 text-[15px]">
                  {appartamentiData.appartamenti.map((a) => (
                    <li key={a.slug}>
                      <a href={`/appartamento/${a.slug}/`} className="text-avorio/85 hover:text-white">
                        {a.nome.replace('Appartamento ', '')} <span className="text-avorio/50">· {a.postiLetto} ospiti</span>
                      </a>
                    </li>
                  ))}
                  <li><a href="/contatti/?appartamento=Intero%20chalet" className="text-avorio/85 hover:text-white">Intero chalet <span className="text-avorio/50">· 20 ospiti</span></a></li>
                </ul>
              </nav>

              <div>
                <h2 className="etichetta !text-avorio/60">Contatti</h2>
                <ul className="mt-4 space-y-2.5 text-[15px]">
                  <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-avorio/85 hover:text-white">WhatsApp {TELEFONO}</a></li>
                  <li><a href={TELEFONO_HREF} className="text-avorio/85 hover:text-white">Telefono {TELEFONO}</a></li>
                  <li><a href="/contatti/" className="text-avorio/85 hover:text-white">Modulo di richiesta</a></li>
                </ul>
              </div>
            </div>

            <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-6 text-[13px] text-avorio/60 md:flex-row md:justify-between">
              <p>&copy; {new Date().getFullYear()} Chalet Holly-Wood · Aprica (SO)</p>
              <p className="flex gap-5">
                <a href="/privacy/" className="hover:text-white">Privacy Policy</a>
                <a href="/cookie/" className="hover:text-white">Cookie Policy</a>
              </p>
            </div>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
