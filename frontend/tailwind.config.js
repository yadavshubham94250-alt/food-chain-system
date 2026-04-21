/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        navy: {
          950: "#020818",
          900: "#040d1c",
          800: "#071428",
          700: "#0d1f3c",
          600: "#122847",
        },
        electric: {
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
        },
        neon: {
          green:  "#00ff88",
          blue:   "#00d4ff",
          purple: "#a855f7",
        }
      },
      animation: {
        "pulse-slow":   "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float":        "float 6s ease-in-out infinite",
        "glow":         "glow 2s ease-in-out infinite alternate",
        "slide-up":     "slideUp 0.5s ease-out",
        "fade-in":      "fadeIn 0.6s ease-out",
        "shimmer":      "shimmer 2.5s linear infinite",
        "spin-slow":    "spin 8s linear infinite",
        "bounce-slow":  "bounce 3s ease-in-out infinite",
      },
      keyframes: {
        float:    { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        glow:     { "from": { boxShadow: "0 0 10px #0ea5e9" }, "to": { boxShadow: "0 0 30px #0ea5e9, 0 0 60px #0ea5e9" } },
        slideUp:  { "from": { opacity: 0, transform: "translateY(20px)" }, "to": { opacity: 1, transform: "translateY(0)" } },
        fadeIn:   { "from": { opacity: 0 }, "to": { opacity: 1 } },
        shimmer:  { "0%": { backgroundPosition: "-1000px 0" }, "100%": { backgroundPosition: "1000px 0" } },
      },
      backgroundImage: {
        "gradient-radial":  "radial-gradient(var(--tw-gradient-stops))",
        "grid-pattern":     "linear-gradient(rgba(14,165,233,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid": "40px 40px",
      },
    },
  },
  plugins: [],
};
