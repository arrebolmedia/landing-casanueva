import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      colors: {
        olive: {
          50: '#f6f7f4',
          100: '#e8ebdf',
          200: '#d1d8c0',
          300: '#b4bf99',
          400: '#99a976',
          500: '#7d8d5b',
          600: '#647145',
          700: '#4f5838',
          800: '#424730',
          900: '#383d2a',
        },
      },
    },
  },
  plugins: [],
}
export default config
