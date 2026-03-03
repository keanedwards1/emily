import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        coal: "#1d1d1f",
        charcoal: "#2f3137",
        porcelain: "#f5f5f7",
        ember: "#a87b52",
        copper: "#8f6540",
        fog: "#6e6e73",
        mist: "#edf0f4",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slowZoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.06)" },
        },
        drift: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(12px)" },
          "100%": { transform: "translateY(0px)" },
        },
      },
      animation: {
        rise: "rise 900ms ease forwards",
        slowZoom: "slowZoom 16s ease-in-out infinite alternate",
        drift: "drift 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
