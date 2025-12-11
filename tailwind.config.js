/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        'sm': '480px',
        'md': '640px',
        'lg': '768px',
        'xl': '1000px',
      },
    },

    extend: {
      screens: {
        xss: '365px',
        xs: '380px',
        xxs: "400px",
        ll: "450px",
        xxl: "480px",
        ms: "500px",
        mmd: '680px',
        mml: '780px',
        lxx: '850px',
        lx: '950px',
        xcc: "1100px",
        xc: "1198px",
        xmm: '1280px',
        llx: '1536px',
      },
    },
  },

  plugins: [],
};
