import type { Config } from 'tailwindcss'

// Chalet Holly-Wood: casa di montagna contemporanea.
// Avorio e bianco caldo come fondo, verde bosco per CTA e dettagli, legno e pietra come accenti.
// I nomi storici dei token (notte, crema, oro…) restano per non toccare ogni pagina:
// cambia solo il valore.
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Ogni colore è un token di app/tokens.css: nessun valore letterale qui.
      colors: {
        paper: { DEFAULT: 'var(--color-paper)', 2: 'var(--color-paper-2)', 3: 'var(--color-paper-3)' },
        ink: { DEFAULT: 'var(--color-ink)', 2: 'var(--color-ink-2)' },
        muted: 'var(--color-muted)',
        rule: 'var(--color-rule)',
        accent: { DEFAULT: 'var(--color-accent)', 2: 'var(--color-accent-2)', ink: 'var(--color-accent-ink)' },
        ondark: { DEFAULT: 'var(--color-on-dark)', muted: 'var(--color-on-dark-muted)', rule: 'var(--color-on-dark-rule)' },
        // nomi storici, ora alias dei token
        avorio: 'var(--color-paper)',
        bosco: { DEFAULT: 'var(--color-accent)', scuro: 'var(--color-accent-2)' },
        antracite: 'var(--color-ink)',
        notte: { DEFAULT: 'var(--color-paper)', profonda: 'var(--color-paper-2)' },
        legno: 'var(--color-paper-2)',
        crema: 'var(--color-ink)',
        cenere: 'var(--color-muted)',
        oro: { DEFAULT: 'var(--color-accent)', chiaro: 'var(--color-accent-2)' },
        larice: 'var(--color-muted)',
        linea: 'var(--color-rule)',
        inchiostro: 'var(--color-ink)',
        mountain: { pine: 'var(--color-accent)', wood: 'var(--color-muted)', stone: 'var(--color-muted)', sunset: 'var(--color-accent)', snow: 'var(--color-paper)', fog: 'var(--color-paper-2)' },
      },
      fontFamily: {
        serif: ['var(--font-display)'],
        sans: ['var(--font-body)'],
      },

    },
  },
  corePlugins: { container: false }, // .container viene da app/base.css (Hallmark)
  plugins: [],
}
export default config
