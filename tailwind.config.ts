import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  safelist: [
    "bg-violet-50",
    "bg-violet-100",
    "bg-violet-500",
    "bg-violet-600",
    "text-violet-200",
    "text-violet-600",
    "text-violet-700",
    "text-violet-800",
    "border-violet-100",
    "border-violet-200",
    "from-violet-50",
    "bg-blue-100",
    "text-blue-800",
    "border-blue-200",
    "bg-amber-100",
    "text-amber-800",
    "border-amber-200",
    "bg-emerald-100",
    "text-emerald-800",
    "border-emerald-200",
    "bg-red-100",
    "text-red-800",
    "border-red-200",
  ],
  theme: {
    extend: {
      colors: {
        steel: {
          50: "#f4f6f8",
          100: "#e8ecf0",
          200: "#d1d9e2",
          300: "#a8b5c4",
          400: "#7a8da3",
          500: "#5a6d82",
          600: "#475668",
          700: "#3a4654",
          800: "#323c48",
          900: "#2c343f",
          950: "#1a2028",
        },
        accent: {
          DEFAULT: "#ea580c",
          hover: "#c2410c",
          light: "#ffedd5",
        },
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
