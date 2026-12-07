/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        carbon: '#101114', graphite: { DEFAULT: '#292D32', 2: '#1A1C20', 3: '#3A3F46' },
        orange: { DEFAULT: '#FF5C00', deep: '#D94E00', soft: '#FF5C0022' },
        silver: '#C3C8CE', steel: '#8A9099', snow: '#F7F7F7', ok: '#3DDC84', focus: '#59B7FF',
      },
      fontFamily: {
        display: ['"Saira Condensed"', '"Barlow Condensed"', 'Impact', 'sans-serif'],
        sans: ['Barlow', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 0 rgba(255,255,255,.04) inset, 0 12px 30px -14px rgba(0,0,0,.8)',
        glow: '0 10px 30px -8px rgba(255,92,0,.55)',
      },
    },
  },
  plugins: [],
};
