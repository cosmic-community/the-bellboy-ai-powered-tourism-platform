/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00B8FF',
          dark: '#002B4F',
          cyan: '#0096D6',
          aqua: '#00FFD1',
        },
        glow: {
          DEFAULT: '#E6FFFF',
          shadow: 'rgba(0, 184, 255, 0.3)',
        },
        neon: {
          blue: '#00B8FF',
          cyan: '#0096D6',
          aqua: '#00FFD1',
          navy: '#002B4F',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-neon': 'linear-gradient(135deg, #002B4F 0%, #0096D6 50%, #00FFD1 100%)',
        'gradient-neon-reverse': 'linear-gradient(135deg, #00FFD1 0%, #0096D6 50%, #002B4F 100%)',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 184, 255, 0.3)',
        'neon-lg': '0 0 40px rgba(0, 184, 255, 0.4)',
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 184, 255, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 184, 255, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}