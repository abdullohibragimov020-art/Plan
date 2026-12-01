import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        quran: {
          dark: "#062319",
          emerald: "#0d4734",
          green: "#136348",
          lightGreen: "#1b8461",
          gold: "#c59b27",
          goldLight: "#e9c864",
          goldDark: "#946e12",
          parchment: "#fcf8ea",
          cream: "#f5eed7",
          paperDark: "#1a2520",
          borderGold: "#d4af37",
        },
      },
      fontFamily: {
        arabic: ["'Amiri Quran'", "'Scheherazade New'", "'Me Quran'", "'Traditional Arabic'", "serif"],
        quran: ["'KFGQPC HAFS Uthmanic Script'", "'Amiri'", "serif"],
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        'book': '0 20px 50px rgba(0,0,0,0.5), 0 5px 15px rgba(0,0,0,0.3)',
        'page-left': 'inset -15px 0 25px -10px rgba(0,0,0,0.18)',
        'page-right': 'inset 15px 0 25px -10px rgba(0,0,0,0.18)',
        'spine': '0 0 30px rgba(0,0,0,0.4)',
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.45)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #FFE259 0%, #D4AF37 50%, #B8860B 100%)',
        'emerald-gradient': 'linear-gradient(135deg, #073b2b 0%, #0d4734 50%, #05261c 100%)',
        'cover-gradient': 'linear-gradient(145deg, #093c2c 0%, #041c14 100%)',
      },
    },
  },
  plugins: [],
};
export default config;
