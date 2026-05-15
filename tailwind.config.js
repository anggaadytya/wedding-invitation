/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/module/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#fdf8f0",
          100: "#faebd7",
          200: "#f5d49a",
          300: "#f0bc5e",
          400: "#eba832",
          500: "#d4941a",
          600: "#b07a12",
          700: "#8a5f0e",
          800: "#6b4a0e",
          900: "#563c0d",
        },
        rose: {
          champagne: "#f7e7ce",
          blush: "#e8c4b8",
          dusty: "#c9a092",
        },
        cream: "#fdf6ec",
        ivory: "#fffff0",
        chocolate: "#3d1c02",
        espresso: "#2c1303",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        script: ["Great Vibes", "cursive"],
        body: ["EB Garamond", "serif"],
        sans: ["Jost", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delay": "float 6s ease-in-out 2s infinite",
        "petal-fall": "petalFall 8s linear infinite",
        shimmer: "shimmer 2s infinite",
        heartbeat: "heartbeat 1.5s ease-in-out infinite",
        "fade-up": "fadeUp 1s ease forwards",
        reveal: "reveal 1.2s cubic-bezier(0.77,0,0.175,1) forwards",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        petalFall: {
          "0%": { transform: "translateY(-20px) rotate(0deg)", opacity: "1" },
          "100%": {
            transform: "translateY(100vh) rotate(720deg)",
            opacity: "0",
          },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "14%": { transform: "scale(1.15)" },
          "28%": { transform: "scale(1)" },
          "42%": { transform: "scale(1.15)" },
          "70%": { transform: "scale(1)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        reveal: {
          "0%": { clipPath: "inset(0 100% 0 0)" },
          "100%": { clipPath: "inset(0 0% 0 0)" },
        },
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #f0bc5e 0%, #d4941a 50%, #f0bc5e 100%)",
        "shimmer-gold":
          "linear-gradient(90deg, transparent 0%, rgba(240,188,94,0.4) 50%, transparent 100%)",
      },
    },
  },
  plugins: [],
};
