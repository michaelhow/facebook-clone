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
        "fb-blue": "#1877f2",
        "fb-blue-hover": "#166fe5",
        "fb-green": "#42b72a",
        "fb-green-hover": "#36a420",
        "fb-gray": "#f0f2f5",
        "fb-dark-gray": "#65676b",
        "fb-border": "#ced0d4",
        "fb-card": "#ffffff",
        "fb-hover": "#e4e6eb",
      },
    },
  },
  plugins: [],
};
export default config;
