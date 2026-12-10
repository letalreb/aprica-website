import type {
  LodgingBusiness,
  Accommodation,
  BreadcrumbList,
  FAQPage,
  PostalAddress,
  GeoCoordinates,
  PropertyValue,
  QuantitativeValue,
} from '@/types/schema';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aprica-website.vercel.app';

// Generate Organization Schema
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Chalet Holly-Wood',
    url: BASE_URL,
    logo: `${BASE_URL}/images/brand/insegna-hollywood.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+39-328-438-4332',
      contactType: 'Customer Service',
      availableLanguage: ['Italian', 'English'],
    },
    sameAs: [
      // Aggiungere social media se disponibili
      // 'https://www.facebook.com/...',
      // 'https://www.instagram.com/...',
    ],
  };
}

// Generate LodgingBusiness Schema
export function generateLodgingBusinessSchema(): LodgingBusiness {
  const address: PostalAddress = {
    '@type': 'PostalAddress',
    streetAddress: 'Via Valtellina 74',
    addressLocality: 'Aprica',
    addressRegion: 'SO',
    postalCode: '23031',
    addressCountry: 'IT',
  };

  const amenities: PropertyValue[] = [
    { '@type': 'LocationFeatureSpecification', name: 'Private parking', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Ski storage', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Free WiFi', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Self check-in', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Heating', value: true },
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: 'Chalet Holly-Wood',
    description:
      'Appartamenti in affitto ad Aprica: due bilocali da 4 e due trilocali da 6 posti, 20 posti letto in tutto. A 800 metri dalla funivia Aprica-Magnolta e 200 metri dal centro, con box auto privato, cucina completa, lavatrice e Wi-Fi.',
    url: BASE_URL,
    slogan: 'La montagna, con il piacere di sentirsi a casa.',
    image: [
      `${BASE_URL}/images/foto-2026/casa-autunno-balconi.webp`,
      `${BASE_URL}/images/esterni/terrazza-estate-relax.webp`,
      `${BASE_URL}/images/og-chalet-holly-wood.jpg`,
    ],
    address,
    hasMap: 'https://www.google.com/maps/search/?api=1&query=Via%20Valtellina%2074%2C%2023031%20Aprica%20SO',
    telephone: '+39-328-438-4332',
    amenityFeature: amenities,
    numberOfRooms: 4,
  };
}

// Generate Accommodation Schema for individual apartments
interface ApartmentData {
  slug: string;
  nome: string;
  postiLetto: number;
  descrizione: string;
  caratteristiche: string[];
  composizione: string;
  superficieMq: number;
  piano: number;
  image?: string;
}

export function generateAccommodationSchema(
  apartment: ApartmentData,
  _lang: string = 'it'
): Accommodation {
  const amenities: PropertyValue[] = apartment.caratteristiche.map((feature) => ({
    '@type': 'LocationFeatureSpecification',
    name: feature,
    value: true,
  }));

  const floorSize: QuantitativeValue = {
    '@type': 'QuantitativeValue',
    value: apartment.superficieMq,
    unitCode: 'MTK',
    unitText: 'square meters',
  };

  const occupancy: QuantitativeValue = {
    '@type': 'QuantitativeValue',
    value: apartment.postiLetto,
    unitText: 'persons',
  };

  // Extract bedroom and bathroom count from composition
  const bedroomMatch = apartment.composizione.match(/(\d+)\s*camer/i);
  const bathroomMatch = apartment.composizione.match(/(\d+)\s*bagn/i);

  const imageUrl = apartment.image
    ? `${BASE_URL}${apartment.image.startsWith('/') ? apartment.image : `/${apartment.image}`}`
    : `${BASE_URL}/images/og-chalet-holly-wood.jpg`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Apartment',
    name: apartment.nome,
    description: apartment.descrizione,
    url: `${BASE_URL}/appartamento/${apartment.slug}/`,
    image: [imageUrl],
    numberOfBedrooms: bedroomMatch ? parseInt(bedroomMatch[1]) : undefined,
    numberOfBathroomsTotal: bathroomMatch ? parseInt(bathroomMatch[1]) : undefined,
    floorSize,
    occupancy,
    amenityFeature: amenities,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Via Valtellina 74',
      addressLocality: 'Aprica',
      addressRegion: 'SO',
      postalCode: '23031',
      addressCountry: 'IT',
    },
  };
}

// Generate BreadcrumbList Schema
interface BreadcrumbItem {
  name: string;
  url?: string;
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]): BreadcrumbList {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url ? `${BASE_URL}${item.url}` : undefined,
    })),
  };
}

// Generate FAQ Schema
interface FAQItem {
  question: string;
  answer: string;
}

export function generateFAQSchema(faqs: FAQItem[]): FAQPage {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

// Component to render JSON-LD
interface RichDataGeneratorProps {
  data: any;
  'data-testid'?: string;
}

export default function RichDataGenerator({ data, ...props }: RichDataGeneratorProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      {...props}
    />
  );
}
