/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark':     '#0F0B0A',
        'dark-2':   '#1A1410',
        'dark-3':   '#261E18',
        'gold':     '#D4A373',
        'gold-light': '#E8C99A',
        'gold-dark':  '#B8854A',
        'cream':    '#F5E6D3',
        'cream-dim':'#C8B09A',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        poppins:  ['Poppins', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulse_glow: {
          '0%, 100%': { boxShadow: '0 0 20px 4px rgba(212,163,115,0.3)' },
          '50%':       { boxShadow: '0 0 40px 12px rgba(212,163,115,0.6)' },
        },
      },
      animation: {
        float:       'float 4s ease-in-out infinite',
        shimmer:     'shimmer 3s linear infinite',
        pulse_glow:  'pulse_glow 2s ease-in-out infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
