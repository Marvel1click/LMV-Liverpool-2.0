/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./{app,components,libs,pages,hooks}/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Tailwind only generates opacity in steps of five. Without these, classes such as text-white/72 do nothing.
      opacity: {
        8: '0.08',
        12: '0.12',
        14: '0.14',
        16: '0.16',
        18: '0.18',
        24: '0.24',
        46: '0.46',
        52: '0.52',
        56: '0.56',
        58: '0.58',
        62: '0.62',
        64: '0.64',
        68: '0.68',
        72: '0.72',
        78: '0.78',
        82: '0.82',
        92: '0.92',
      },
    },
  },
  plugins: [],
}

