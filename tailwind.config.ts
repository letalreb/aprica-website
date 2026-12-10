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
      colors: {
        avorio: '#F7F5F0',
        bosco: { DEFAULT: '#34483D', scuro: '#283830' },
        salvia: '#89978A',
        legnoscuro: '#79634F',
        pietra: { DEFAULT: '#77746E', testo: '#5E5B55' },
        antracite: '#30332F',

        notte: { DEFAULT: '#F7F5F0', profonda: '#EFECE5' }, // fondi
        legno: '#EFECE5', // pannelli
        crema: '#30332F', // testo
        cenere: '#5E5B55', // testo secondario (contrasto AA su avorio)
        oro: { DEFAULT: '#34483D', chiaro: '#283830' }, // CTA verde bosco
        larice: '#79634F',
        linea: '#E2DED5',
        inchiostro: '#30332F',
        mountain: {
          pine: '#34483D',
          wood: '#79634F',
          stone: '#77746E',
          sunset: '#79634F',
          snow: '#F7F5F0',
          fog: '#EFECE5',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        elegant: '0 18px 40px -22px rgba(48,51,47,0.35)',
        'elegant-lg': '0 28px 60px -24px rgba(48,51,47,0.4)',
      },
    },
  },
  plugins: [],
}
export default config
