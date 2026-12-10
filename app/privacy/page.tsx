import type { Metadata } from 'next';
import PaginaLegale from '@/components/PaginaLegale';
import { TELEFONO } from '@/lib/contatti';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Informativa sul trattamento dei dati personali del sito di Chalet Holly-Wood, Aprica.',
  alternates: { canonical: '/privacy/' },
  robots: { index: false, follow: true },
};

// I campi segnati "da completare" richiedono i dati del titolare: vanno inseriti prima della pubblicazione definitiva.
const DC = ({ children }: { children: React.ReactNode }) => <span className="dacompletare">{children}</span>;

export default function PrivacyPage() {
  return (
    <PaginaLegale titolo="Privacy Policy" aggiornata="dicembre 2026">
      <p>
        Questa informativa descrive come vengono trattati i dati personali di chi visita il sito e invia una richiesta di
        disponibilità, ai sensi del Regolamento (UE) 2016/679 (GDPR).
      </p>

      <h2>Titolare del trattamento</h2>
      <p>
        <DC>[Nome e cognome o ragione sociale del titolare – da completare]</DC>, <DC>[indirizzo – da completare]</DC>,{' '}
        <DC>[codice fiscale o partita IVA – da completare]</DC>. Contatti: telefono {TELEFONO}, email{' '}
        <DC>[indirizzo email per le richieste privacy – da completare]</DC>.
      </p>

      <h2>Quali dati trattiamo</h2>
      <ul>
        <li>
          <strong>Dati inviati con il modulo di richiesta</strong>: nome e cognome, email, telefono (facoltativo), date del
          soggiorno, numero di ospiti, appartamento desiderato e messaggio.
        </li>
        <li>
          <strong>Dati inviati via WhatsApp o telefono</strong>, se scegliete di contattarci in questo modo.
        </li>
        <li>
          <strong>Dati tecnici di navigazione</strong> (ad esempio indirizzo IP e tipo di browser) raccolti automaticamente
          dai sistemi che ospitano il sito, per il suo funzionamento e la sua sicurezza.
        </li>
      </ul>

      <h2>Perché li trattiamo e su quale base</h2>
      <ul>
        <li>
          Per rispondere alla vostra richiesta e inviarvi una proposta di soggiorno: misure precontrattuali richieste
          dall’interessato (art. 6, par. 1, lett. b GDPR).
        </li>
        <li>
          Per il funzionamento e la sicurezza del sito: legittimo interesse del titolare (art. 6, par. 1, lett. f GDPR).
        </li>
      </ul>
      <p>Non usiamo i vostri dati per invii promozionali né li cediamo a terzi per finalità di marketing.</p>

      <h2>A chi vengono comunicati</h2>
      <p>I dati possono essere trattati, per conto del titolare, dai fornitori dei servizi tecnici usati dal sito:</p>
      <ul>
        <li>Vercel Inc., che ospita il sito e ne misura le visite in forma aggregata, senza cookie;</li>
        <li>il servizio di inoltro dei moduli che recapita la vostra richiesta via email (FormSubmit o Web3Forms);</li>
        <li>Google, solo se scegliete di aprire la mappa incorporata;</li>
        <li>WhatsApp (Meta), solo se scegliete di scriverci su WhatsApp.</li>
      </ul>
      <p>
        Alcuni di questi fornitori hanno sede negli Stati Uniti: il trasferimento avviene sulla base delle garanzie previste dal
        GDPR (decisione di adeguatezza UE-USA o clausole contrattuali standard).
      </p>

      <h2>Per quanto tempo li conserviamo</h2>
      <p>
        Per il tempo necessario a gestire la richiesta. Se la richiesta si trasforma in una prenotazione, i dati sono conservati
        per il tempo previsto dagli obblighi di legge, ad esempio fiscali e di comunicazione degli alloggiati.
      </p>

      <h2>I vostri diritti</h2>
      <p>
        Potete chiedere in qualsiasi momento l’accesso ai vostri dati, la rettifica, la cancellazione, la limitazione del
        trattamento, la portabilità e opporvi al trattamento (artt. 15–22 GDPR), scrivendo ai contatti indicati sopra. Avete
        inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (
        <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">garanteprivacy.it</a>).
      </p>

      <h2>Cookie</h2>
      <p>
        Per l’uso dei cookie consultate la <a href="/cookie/">Cookie Policy</a>.
      </p>
    </PaginaLegale>
  );
}
