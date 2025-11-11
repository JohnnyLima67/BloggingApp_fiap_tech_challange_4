/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: 'class', // ou 'media' se preferir detectar automaticamente
  theme: {
    extend: {
      colors: {
        light: {
          primary: "#0C2B4E",
          secondary: "#1A3D64",
          accent: "#F4F4F4",
          text: "#1F2937",
          background: "#FFFFFF",
        },
        dark: {
          primary: "#F4F4F4",
          secondary: "#AAB8C2",
          accent: "#0C2B4E",
          text: "#F4F4F4",
          background: "#0C2B4E",
        },
      },
    },
  },
  plugins: [],
}