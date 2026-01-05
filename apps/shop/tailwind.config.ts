import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/shared/src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#4A7C59",
          light: "#5A9C6A",
          dark: "#3A6C49",
        },
        secondary: {
          DEFAULT: "#F4D35E",
          light: "#F7E08E",
          dark: "#E4C34E",
        },
        accent: {
          DEFAULT: "#C1292E",
          light: "#D1494E",
          dark: "#A1191E",
        },
        background: "#FAF8F5",
        surface: "#FFFFFF",
        text: {
          DEFAULT: "#3D3229",
          light: "#6B5E52",
        },
        border: "#E8DFD0",
        success: "#8CC43C",
        warning: "#F4D35E",
        error: "#C1292E",
      },
      fontFamily: {
        sans: ["Pretendard", "Noto Sans KR", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "12px",
      },
    },
  },
  plugins: [],
};

export default config;
