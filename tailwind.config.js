/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.html"],
  theme: {
    extend: {
       colors: {
        darkOrange: '#fd4820',
        lightOrange: '#fd872b',
        darkPurple: '#501e84',
        lightPurple: '#7e3485',
    },
    fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'sans': ['Poppins', 'sans-serif'], // Remplace la police par défaut
      },
    },
  },
  plugins: [],
}
