import type { Metadata } from 'next';
import PaginaLegale from '@/components/PaginaLegale';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Informazioni sui cookie usati dal sito di Chalet Holly-Wood, Aprica.',
  alternates: { canonical: '/cookie/' },
  robots: { index: false, follow: true },
};

export default function CookiePage() {
  return (
    <PaginaLegale titolo="Cookie Policy" aggiornata="dicembre 2026">
      <p>
        I cookie sono piccoli file che un sito salva nel browser. Questo sito ne fa un uso minimo e non utilizza cookie di
        profilazione o pubblicitari.
      </p>

      <h2>Cookie e strumenti usati</h2>
      <ul>
        <li>
          <strong>Statistiche di visita</strong>: usiamo Vercel Web Analytics, che conta le visite in forma aggregata e anonima
          senza installare cookie nel vostro browser.
        </li>
        <li>
          <strong>Mappa di Google</strong>: la mappa non viene caricata finché non premete “Mostra la mappa”. Solo da quel
          momento Google può installare cookie propri, secondo la{' '}
          <a href="https://policies.google.com/technologies/cookies?hl=it" target="_blank" rel="noopener noreferrer">
            sua informativa
          </a>
          .
        </li>
        <li>
          <strong>Preferenze tecniche</strong>: il sito può salvare nel browser informazioni strettamente necessarie al suo
          funzionamento, che non richiedono consenso.
        </li>
      </ul>

      <h2>Come gestire i cookie</h2>
      <p>
        Potete cancellare o bloccare i cookie dalle impostazioni del vostro browser. Bloccandoli il sito continuerà a
        funzionare; la mappa di Google potrebbe non essere visualizzata.
      </p>

      <h2>Titolare</h2>
      <p>
        Per il titolare del trattamento e i vostri diritti consultate la <a href="/privacy/">Privacy Policy</a>.
      </p>
    </PaginaLegale>
  );
}
