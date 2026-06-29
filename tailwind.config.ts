import type { Config } from 'tailwindcss'
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FEFDF8',
          100: '#FDF9EE',
          200: '#FAF3DC',
          300: '#F5E9C2',
        },
        gold: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#E8C97A',
          400: '#D4A843',
          500: '#B8892A',
          600: '#9A6E1A',
        },
        charcoal: {
          700: '#3A3530',
          800: '#2A2520',
          900: '#1A1510',
        },
      },
    },
  },
  plugins: [],
}
export default config
