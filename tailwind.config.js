/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ref-dark': '#031E00',
        'ref-green': '#053600',
        'ref-green-mid': '#063C00',
        'ref-green-hover': '#053200',
        'ref-gold': '#FFBE00',
        'ref-gold-soft': '#E0CB95',
        'ref-callout': '#FBC50B',
        'ref-orange': '#F47B18',
        'ref-olive': '#677019',
        'ref-body': '#1A1A1A',
      },
      fontFamily: {
        'serif-display': ['"Playfair Display"', 'Georgia', 'serif'],
        'body': ['"Poppins"', 'sans-serif'],
        'urdu': ['"Noto Nastaliq Urdu"', 'serif'],
        'kannada': ['"Noto Sans Kannada"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
