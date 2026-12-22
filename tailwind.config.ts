import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050914",
          900: "#0A1020",
          800: "#111A30",
        },
        accent: {
          blue: "#3B82F6",
          cyan: "#38BDF8",
        },
      },
      fontFamily: {
        sans: ['"Product Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
