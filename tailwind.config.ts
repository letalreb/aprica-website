import type { Config } from 'tailwindcss'

// Stile "Baita di sera": ardesia calda, crema, oro e larice.
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Stile "Quiet luxury": crema, inchiostro caldo, accento larice
        notte: { DEFAULT: '#F6F2EB', profonda: '#EDE5D8' },
        legno: '#EFE7DA',
        crema: '#2A2420',
        cenere: '#7A6F64',
        oro: { DEFAULT: '#9C5B2E', chiaro: '#B26B3A' },
        larice: '#9C5B2E',
        linea: '#DDD3C5',
        inchiostro: '#2A2420',
        mountain: {
          pine: '#2A2420',
          wood: '#9C5B2E',
          stone: '#7A6F64',
          sunset: '#9C5B2E',
          snow: '#F6F2EB',
          fog: '#EDE5D8',
        },
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        elegant: '0 18px 40px -18px rgba(42,36,32,0.35)',
        'elegant-lg': '0 28px 60px -20px rgba(42,36,32,0.4)',
      },
    },
  },
  plugins: [],
}
export default config
