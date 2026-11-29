import type { Config } from 'tailwindcss'

// Palette presa dalla facciata della casa: zoccolo in intonaco, larice, davanzali in pietra, tetto in ardesia.
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        intonaco: '#EFEEEA',
        larice: { DEFAULT: '#A85A24', chiaro: '#C77A3A', scuro: '#7A3F17' },
        oro: '#D9A23B',
        abete: { DEFAULT: '#22382C', chiaro: '#355543' },
        pietra: '#8A877F',
        ardesia: '#2A2826',
        // alias storici: le pagine esistenti ereditano la nuova palette
        mountain: {
          pine: '#22382C',
          wood: '#A85A24',
          stone: '#6E6B64',
          sunset: '#A85A24',
          snow: '#EFEEEA',
          fog: '#E2DFD8',
        },
      },
      fontFamily: {
        serif: ['Alegreya', 'Georgia', 'serif'],
        sans: ['"Alegreya Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        elegant: '0 12px 32px -12px rgba(42, 40, 38, 0.35)',
        'elegant-lg': '0 24px 48px -16px rgba(42, 40, 38, 0.4)',
      },
    },
  },
  plugins: [],
}
export default config
