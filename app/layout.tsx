import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import MobileActionBar from '@/components/MobileActionBar';
import RichDataGenerator, {
  generateOrganizationSchema,
  generateLodgingBusinessSchema,
} from '@/components/RichDataGenerator';
import { Analytics } from '@vercel/analytics/next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aprica-website.vercel.app';


export const viewport: Viewport = {
  themeColor: '#211D19',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

// Metadata ottimizzati per AI e SEO
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Appartamenti Indipendenti Aprica | Aprica Mountain Lodge - 20 Posti Letto',
    template: '%s | Aprica Mountain Lodge',
  },
  description:
    'Appartamenti indipendenti ad Aprica: 4 alloggi autonomi, ingresso proprio, senza reception né aree condivise, per 20 posti letto totali. A 800m dagli impianti sciistici. Box auto privato, cucina a induzione, lavastoviglie.',
  keywords: [
    'appartamenti indipendenti Aprica',
    'casa vacanza indipendente Aprica',
    'affitto indipendente Aprica',
    'case vacanze Aprica',
    'appartamenti Aprica',
    'affitto Aprica',
    'vacanze montagna Lombardia',
    'sci Aprica',
    'Valtellina',
    '20 posti letto',
    'box auto',
    'vicino impianti',
  ],
  authors: [{ name: 'Aprica Mountain Lodge' }],
  creator: 'Aprica Mountain Lodge',
  publisher: 'Aprica Mountain Lodge',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Aprica Mountain Lodge',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Appartamenti Indipendenti Aprica | Aprica Mountain Lodge',
    description:
      '4 appartamenti indipendenti ad Aprica a 800m dagli impianti, ingresso autonomo e senza reception. Box privato, cucina completa, Wi-Fi.',
    url: '/',
    siteName: 'Aprica Mountain Lodge',
    locale: 'it_IT',
    type: 'website',
    images: [
      {
        url: '/images/panorama-passo-mortirolo-aprica-hd.jpg',
        width: 1200,
        height: 630,
        alt: 'Case Vacanze Aprica Mountain Lodge',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Case Vacanze Aprica Mountain Lodge',
    description: '4 appartamenti per 20 posti ad Aprica. A 800m dagli impianti sciistici.',
    images: ['/images/panorama-passo-mortirolo-aprica-hd.jpg'],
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
        {/* Structured Data for AI and Search Engines */}
        <RichDataGenerator data={organizationSchema} data-testid="organization-schema" />
        <RichDataGenerator data={lodgingSchema} data-testid="lodging-schema" />
      </head>
      <body className="font-sans text-crema bg-notte antialiased">
        {/* Semantic HTML5 Structure */}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-mountain-pine text-white px-4 py-2 z-50">
          Vai al contenuto principale
        </a>
        
        <Header />

        <main id="main-content" role="main">
          {children}
        </main>

        <MobileActionBar />

        <footer role="contentinfo" className="bg-notte-profonda text-crema border-t border-oro/40 pb-20 md:pb-0">
          <div className="container mx-auto px-6 py-16">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              <section aria-labelledby="footer-about" className="md:col-span-1">
                <div className="text-white mb-4">
                  <img src="/images/brand/insegna-hollywood.webp" alt="Hollywood, case vacanza ad Aprica" width={1200} height={506} loading="lazy" className="w-64 md:w-72 h-auto drop-shadow-[0_8px_18px_rgba(0,0,0,0.55)]" />
                </div>
                <p className="text-crema/80 text-sm leading-relaxed">
                  Case vacanze nel cuore di Aprica. 4 appartamenti accoglienti per 20 posti letto totali, a 800m dagli impianti sciistici.
                </p>
              </section>

              <section aria-labelledby="footer-address">
                <h3 id="footer-address" className="font-serif font-semibold mb-4 text-2xl text-oro">
                  Dove Siamo
                </h3>
                <address className="not-italic text-crema/80 text-sm leading-relaxed">
                  Via Roma 123<br />
                  23031 Aprica (SO)<br />
                  Lombardia, Italia
                </address>
              </section>

              <section aria-labelledby="footer-contacts">
                <h3 id="footer-contacts" className="font-serif font-semibold mb-4 text-2xl text-oro">
                  Contatti
                </h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <a
                      href="tel:+390342123456"
                      className="text-crema/80 hover:text-oro transition flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-oro/60 rounded px-1"
                    >
                      +39 0342 123456
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:info@apricamountainlodge.it"
                      className="text-crema/80 hover:text-oro transition flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-oro/60 rounded px-1"
                    >
                      info@apricamountainlodge.it
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://wa.me/393331234567"
                      className="text-crema/80 hover:text-oro transition flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-oro/60 rounded px-1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://t.me/+393331234567"
                      className="text-crema/80 hover:text-oro transition flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-oro/60 rounded px-1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Telegram
                    </a>
                  </li>
                </ul>
              </section>

              <section aria-labelledby="footer-links">
                <h3 id="footer-links" className="font-serif font-semibold mb-4 text-2xl text-oro">
                  Esplora
                </h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <a href="/" className="text-crema/80 hover:text-oro transition focus:outline-none focus:ring-2 focus:ring-oro/60 rounded px-1">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="/appartamenti" className="text-crema/80 hover:text-oro transition focus:outline-none focus:ring-2 focus:ring-oro/60 rounded px-1">
                      Appartamenti
                    </a>
                  </li>
                  <li>
                    <a href="/faq" className="text-crema/80 hover:text-oro transition focus:outline-none focus:ring-2 focus:ring-oro/60 rounded px-1">
                      FAQ
                    </a>
                  </li>
                </ul>
              </section>
            </div>

            <div className="border-t border-oro/25 pt-8 text-center">
              <p className="text-cenere text-sm">
                &copy; {new Date().getFullYear()} Aprica Mountain Lodge. Tutti i diritti riservati.
              </p>
            </div>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
