import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", //this is theme mode for toggling between light and dark themes
  theme: {
    extend: {},
  },
  plugins: [react(), tailwindcss()],
};
