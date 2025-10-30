// lms-mern-app/frontend/tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
  // CRITICAL: Must include all paths where Tailwind classes are used
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}