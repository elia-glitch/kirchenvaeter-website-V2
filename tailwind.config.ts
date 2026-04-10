import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50:  "#f5f0eb",
          100: "#e8ddd1",
          200: "#d0b99f",
          300: "#b5906b",
          400: "#9a6d42",
          500: "#7d5230",
          600: "#5e3c22",
          700: "#3d2710",
          800: "#241608",
          900: "#120b03",
          950: "#0a0602",
        },
        ember: {
          300: "#f4a55a",
          400: "#e8882a",
          500: "#c96c12",
          600: "#a35408",
          700: "#7a3d04",
        },
        gold: {
          300: "#f7d98a",
          400: "#f2c24a",
          500: "#d4a017",
          600: "#a87c0d",
        },
        stone: {
          300: "#b0a898",
          400: "#8c8277",
          500: "#685f55",
          600: "#443d35",
          700: "#2a2520",
          800: "#1a1712",
          900: "#0f0d0a",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans:  ["'DM Sans'", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "noise": "url('/noise.svg')",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "line-grow": "lineGrow 1.2s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        lineGrow: {
          "0%": { height: "0%" },
          "100%": { height: "100%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
