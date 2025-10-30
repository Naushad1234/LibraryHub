// lms-mern-app/frontend/postcss.config.js (FIXED)

export default {
  plugins: {
    // CHANGE THIS LINE: Now using the dedicated PostCSS package
    '@tailwindcss/postcss': {}, 
    autoprefixer: {},
  },
}