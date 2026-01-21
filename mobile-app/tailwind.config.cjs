/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        dark: "#1A0D0A",
        primary: "#3AC9FA",
        secondary: "#DC8E47",
        tertiary: "#6352CA",
        card: "#2A1D1A", // Slightly lighter for cards
      },
    },
  },
  plugins: [],
}