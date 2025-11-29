/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        'xs': '300px',    // juda kichik telefonlar
        'sm': '480px',    // kichik telefonlar
        'md': '640px',    // katta telefonlar / kichik tabletlar
        'lg': '768px',    // tabletlar
        'xl': '1024px',   // kichik laptoplar
        '2xl': '1280px',  // desktop
        '3xl': '1536px',  // katta desktop ekranlar
      },
    },
    extend: {},
  },
  plugins: [],
}