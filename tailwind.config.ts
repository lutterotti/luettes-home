import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      keyframes: {
        typing: {
          from: {
            width: "0",
          },
          to: {
            width: "9ch",
          },
        },
        blink: {
          "50%": {
            borderColor: "transparent",
          },
        },
      },
      animation: {
        typing: "typing 3s steps(8) forwards",
        blink: "blink .7s step-end infinite",
      },
    },
  },
  plugins: [],
};

export default config;
