import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        navy: {
          50: "#E8EAF0",
          100: "#C5CAD6",
          200: "#8B95AD",
          300: "#516084",
          400: "#1E3456",
          500: "#0B1437",
          600: "#09102D",
          700: "#070C23",
          800: "#050819",
          900: "#03040F",
        },
        whatsapp: {
          light: "#25D366",
          DEFAULT: "#25D366",
          dark: "#128C7E",
          darker: "#075E54",
        },
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
        "gradient-navy": "linear-gradient(135deg, #0B1437 0%, #1E3456 100%)",
        "gradient-hero": "linear-gradient(135deg, #0B1437 0%, #1E3456 50%, #128C7E 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
