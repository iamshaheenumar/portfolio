import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        paper: "#F7F7F5",
        ink: "#0E0F12",
        body: "#3E424B",
        muted: "#4A4E57",
        line: "#D9DAD4",
        chip: "#C9CAC4",
        card: "#E2E3DD",
        accent: "#2F5BFF",
        night: "#2C2F36",
        dim: "#A9ADB6",
      },
    },
  },
  plugins: [],
};
export default config;
