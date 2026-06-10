/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#100c12',
          50: '#1c1620',
          100: '#241c29',
          200: '#2e2434',
        },
        gold: {
          DEFAULT: '#c9a14a',
          light: '#e3c887',
          dark: '#a07c2e',
        },
        parchment: '#efe7d6',
        mauve: '#7a6275',
        sage: '#8a9183',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'celestial': 'radial-gradient(circle at 50% 0%, rgba(201,161,74,0.12), transparent 60%)',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        shimmer: 'shimmer 4s ease-in-out infinite',
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}