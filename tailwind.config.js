/** @type {import('tailwindcss').Config} */
export default {
  dark: 'class',   // 🔥 Dark mode shu joyga qo‘shiladi
  
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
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
        '2xl': '1280px',
      },
    },

    extend: {
      screens: {
        xss: '340px',
        xs: '380px',
        xxs: "400px",
        ll: "450px",
        xxl: "480px",
        ms: "500px",
        xmm: '1280px',
        mmd: '680px',
        mml: '780px',
        lxx: '850px',
        lx: '950px',
        xcc: "1100px",
        llx: '1536px',
      },
    },
  },

  plugins: [],
};
