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
        // Strict 50% Forest Green / 35% Beige / 15% Electric Purple System
        forest: {
          DEFAULT: "#1F3D2B",
          deep: "#172E20",
        },
        beige: {
          DEFAULT: "#E8DCC4",
          soft: "#EFE5D1",
        },
        electric: {
          DEFAULT: "#885CF6",
          hover: "#7747F0",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
