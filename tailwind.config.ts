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
        branco: "#FFFFFF",
        gelo: "#F8F9FA",
        preto: "#0A0A0A",
        grafite: "#1F1F1F",
        borda: "#E5E7EB",
        glacial: "#0066CC",
        glacialClaro: "#0EA5E9",
        zap: "#25D366",
        zapHover: "#1EBE5D",
        alerta: "#DC2626",
        muted: "#6B7280",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
