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
        notte: { DEFAULT: '#211D19', profonda: '#18150F' },
        legno: '#2C2621',
        crema: '#EDE6DA',
        cenere: '#A99F91',
        oro: { DEFAULT: '#D4A04A', chiaro: '#E3B867' },
        larice: '#B8692E',
        // alias storici: le pagine interne ereditano la palette scura
        mountain: {
          pine: '#2C2621',
          wood: '#3A3029',
          stone: '#A99F91',
          sunset: '#D4A04A',
          snow: '#211D19',
          fog: '#3A3029',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Libre Franklin"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        elegant: '0 18px 40px -18px rgba(0,0,0,0.7)',
        'elegant-lg': '0 28px 60px -20px rgba(0,0,0,0.75)',
      },
    },
  },
  plugins: [],
}
export default config
