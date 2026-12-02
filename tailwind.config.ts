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
        tiktok: {
          black: "#000000",
          white: "#FFFFFF",
          gray: {
            100: "#F2F2F2",
            200: "#E0E0E0",
            300: "#CCCCCC",
            400: "#999999",
            500: "#666666",
            600: "#4D4D4D",
            700: "#333333",
            800: "#1A1A1A",
            900: "#0D0D0D",
          },
          red: "#FE2C55",
          blue: "#25F4EE",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "bounce-subtle": "bounceSubtle 0.3s ease-out",
        "spin-slow": "spin 2s linear infinite",
      },
      keyframes: {
        bounceSubtle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
    },
  },
  plugins: [],
  darkMode: "class",
};

export default config;