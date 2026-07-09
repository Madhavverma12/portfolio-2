import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#0B1613",
        surface: "#101F1B",
        elevated: "#16302A",
        elevated2: "#1B3A32",
        border: "#22403A",
        borderSoft: "#1A2E28",
        primary: "#EAF2EF",
        muted: "#8FA79E",
        dim: "#5C7A72",
        teal: "#33D6A6",
        amber: "#F5A65B",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      boxShadow: {
        glow: "0 0 30px rgba(51,214,166,0.18)",
      },
      keyframes: {
        blink: {
          "50%": { opacity: "0" },
        },
      },
      animation: {
        blink: "blink 1s step-start infinite",
      },
    },
  },
  plugins: [],
};
export default config;
