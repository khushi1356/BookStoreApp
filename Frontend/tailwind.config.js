export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // <- Only class based dark mode
  theme: {
    extend: {},
  },
  plugins: [
    require("daisyui"),
  ],
  
  daisyui: {
    themes: false, // ❌ disable DaisyUI themes
  },
};
