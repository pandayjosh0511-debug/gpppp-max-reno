/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#101715',
        sage: '#237044',
        forest: '#397a43',
        limestone: '#f3f7f3',
        porcelain: '#FFFFFF',
        copper: '#397a43',
        champagne: '#e5f2e5',
        walnut: '#684C38',
        ink: '#101715',
        emerald: '#15994D',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        serif: ['Manrope', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-wide': '0.25em',
        'wider-2': '0.15em',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
};
