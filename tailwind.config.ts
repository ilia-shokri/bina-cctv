import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a1f44",
        brand: { 50: "#eff6ff", 100: "#dbeafe", 500: "#2563eb", 600: "#1d5fd8", 700: "#1a4cb0" },
        navy: { 800: "#0f2a5c", 900: "#0a1f44" },
      },
      fontFamily: { sans: ['"Vazirmatn Variable"', "Tahoma", "sans-serif"] },
      boxShadow: { card: "0 1px 2px rgba(10,31,68,.05), 0 8px 24px -12px rgba(10,31,68,.12)" },
    },
  },
  plugins: [],
};
export default config;
