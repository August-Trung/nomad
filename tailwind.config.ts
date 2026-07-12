import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0F1115",
        surface: "#171B22",
        card: "#1F2630",
        primary: "#00CFFF",
        secondary: "#7C4DFF",
        text: "#FFFFFF",
        muted: "#AEB7C5",
        border: "rgba(255, 255, 255, 0.08)",
      },
      fontFamily: {
        heading: ["var(--font-orbitron)", "Orbitron", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 20px rgba(0, 207, 255, 0.2)",
        "glow-purple": "0 0 20px rgba(124, 77, 255, 0.2)",
      },
    },
  },
  plugins: [],
};
export default config;
