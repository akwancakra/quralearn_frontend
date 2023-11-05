/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    fontFamily: {
      sans: ['Inter', 'sans-serif'],
      'poppins': ['Poppins', 'sans-serif'],
      'uthman': ['Uthman', 'sans-serif'],
      'surahnames': ['Surahnames', 'sans-serif'],
      // 'noorehidayat': ['Noorehidayat', 'sans-serif'],
    },
    extend: {
      colors: {
        "primary-dgreen": "#4B7246",
        "primary-green": "#70A769",
        "primary-lgreen": "#BDEBB8",
        "primary-ulgreen": "#E9FFE7",
      },
    },
  },
  plugins: [
    require("daisyui"),
  ],
  daisyui: {
    themes: [
      {
        light: {
          "primary": "#16a34a",
          "base-100": "#ffffff",
        },
      },
      {
        dark: {
          "primary": "#1dad78",
          "base-100": "#1d232a",
        },
      },
      'light', 
      'dark'
    ], // true: all themes | false: only light + dark | array: specific themes like this ["light", "dark", "cupcake"]
    darkTheme: "dark", // name of one of the included themes for dark mode
    base: true, // applies background color and foreground color for root element by default
    styled: true, // include daisyUI colors and design decisions for all components
    utils: true, // adds responsive and modifier utility classes
    rtl: false, // rotate style direction from left-to-right to right-to-left. You also need to add dir="rtl" to your html tag and install `tailwindcss-flip` plugin for Tailwind CSS.
    prefix: "", // prefix for daisyUI classnames (components, modifiers and responsive class names. Not colors)
    logs: true, // Shows info about daisyUI version and used config in the console when building your CSS
  }
}

