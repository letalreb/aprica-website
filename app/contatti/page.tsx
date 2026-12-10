import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { WHATSAPP_URL, TELEFONO, TELEFONO_HREF } from '@/lib/contatti';

export const metadata: Metadata = {
  title: 'Contatti e richiesta informazioni – Chalet Holly-Wood, Aprica',
  description:
    'Chiedete disponibilità e prezzi per gli appartamenti dello Chalet Holly-Wood ad Aprica: modulo di richiesta o WhatsApp. Via Valtellina 74, Aprica (SO).',
  alternates: { canonical: '/contatti/' },
};

export default function ContattiPage() {
  return (
    <div className="bg-notte pt-28 md:pt-36 pb-24">
      <div className="px-5 md:px-[5vw] grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">
        <div>
          <span className="etichetta">Contatti</span>
          <h1 className="font-serif text-[2.6rem] md:text-[4rem] leading-[1.05] mt-4 text-inchiostro">
            Prenotate la vostra vacanza
          </h1>
          <p className="mt-5 text-[17px] text-cenere max-w-[44ch]">
            Indicateci date, numero di ospiti ed eventuali preferenze sull’appartamento: vi mandiamo disponibilità e
            preventivo. Prenotando direttamente non pagate commissioni.
          </p>
          <div className="mt-10 space-y-5 text-[15px]">
            <div>
              <p className="etichetta">WhatsApp</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-inchiostro text-lg hover:text-oro">
                {TELEFONO}
              </a>
            </div>
            <div>
              <p className="etichetta">Telefono</p>
              <a href={TELEFONO_HREF} className="mt-1 inline-block text-inchiostro text-lg hover:text-oro">
                {TELEFONO}
              </a>
            </div>
            <div>
              <p className="etichetta">Indirizzo</p>
              <p className="mt-1 text-inchiostro text-lg">Via Valtellina 74, 23031 Aprica (SO)</p>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
