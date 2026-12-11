import { generateFAQSchema } from '@/components/RichDataGenerator';
import RichDataGenerator from '@/components/RichDataGenerator';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQItem[];
  lang?: string;
}

export default function FAQSection({ faqs, lang = 'it' }: FAQSectionProps) {
  // Generate FAQ Schema for AI/Search Engines
  const faqSchema = generateFAQSchema(faqs);

  return (
    <>
      {/* JSON-LD Structured Data for FAQs */}
      <RichDataGenerator data={faqSchema} data-testid="faq-schema" />

      <section aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="sr-only">
          {lang === 'en' ? 'Frequently Asked Questions' : 'Domande frequenti'}
        </h2>
        <div className="border-t border-ink">
          {faqs.map((faq, index) => (
            <details key={index} className="group border-b border-rule" open={index < 2}>
              <summary className="flex min-h-[44px] cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <h3>{faq.question}</h3>
                <span aria-hidden="true" className="mt-1 text-2xl leading-none text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="testo max-w-[64ch] pb-7">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
