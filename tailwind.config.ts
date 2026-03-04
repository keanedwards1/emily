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
        void: "#07060a",
        char: "#0f0e12",
        film: "#c4912a",
        ember: "#9a3c16",
        blood: "#6e1212",
        silver: "#cec6b4",
        chalk: "#e8e0d0",
        fog: "#7a7268",
        mist: "#16151e",
        coal: "#e0d8ca",
        porcelain: "#07060a",
        copper: "#9a3c16",
        neon: "#2be7ff",
        charcoal: "#7a7268",
        steel: "#16151e",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slowZoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.1)" },
        },
        flicker: {
          "0%, 90%, 100%": { opacity: "0.9" },
          "91%": { opacity: "0.5" },
          "92%": { opacity: "1.0" },
          "93%": { opacity: "0.3" },
          "94%": { opacity: "0.95" },
        },
        recPulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.05" },
        },
        filmSlide: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        drift: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(10px)" },
          "100%": { transform: "translateY(0px)" },
        },
        pulseSweep: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        rise: "rise 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        slowZoom: "slowZoom 24s ease-in-out infinite alternate",
        flicker: "flicker 10s steps(1, end) infinite",
        recPulse: "recPulse 1.5s ease-in-out infinite",
        filmSlide: "filmSlide 24s linear infinite",
        drift: "drift 7s ease-in-out infinite",
        pulseSweep: "pulseSweep 6s ease-in-out infinite",
        fadeIn: "fadeIn 0.6s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
