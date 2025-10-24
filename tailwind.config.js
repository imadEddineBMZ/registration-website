module.exports = {
  theme: {
    extend: {
      textShadow: {
        'glow': '0 0 15px rgba(255,255,255,0.5)',
      },
    },
  },
  plugins: [
    require('tailwindcss-textshadow')
  ],
}