/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette: Midnight + Royal + Saffron
        ink: '#0B1B3A',      // midnight: text and dark sections
        night: '#07122A',    // deepest dark
        paper: '#F5F7FB',    // page background
        mist: '#E4EAF6',     // soft panels and hovers
        usk: '#2343D6',      // royal blue: links, accents
        pin: '#E5383B',      // map-pin red: used sparingly
        bridge: '#FFB82E',   // saffron: buttons on dark, stars
        sky: '#8FB0FF',      // light blue on dark backgrounds
        mint: '#12B886',     // positive / success
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
