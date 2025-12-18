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
        swiss: {
          red: '#FF0000',
          blue: '#0066CC',
          gray: '#F5F5F7',
          dark: '#1A1A1A',
        },
      },
    },
  },
  plugins: [],
};
export default config;
