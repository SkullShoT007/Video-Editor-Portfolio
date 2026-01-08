/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        offwhite: "#E6E6E6",
        carbonBlack: "#0C0F14",
      },
      fontFamily: {
        Poiret: ['Poiret One', 'sans-serif'],
        Monts: ['Montserrat', 'sans-serif'],
      },

    },
  },
  plugins: [],
}