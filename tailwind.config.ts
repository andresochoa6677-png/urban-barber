import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury barbershop palette — charcoal, warm ivory, muted gold.
        background: "#0F0F0F",
        foreground: "#F3ECDE",
        card: "#161513",
        "card-2": "#1C1A17",
        accent: {
          DEFAULT: "#C2A165",
          foreground: "#0F0F0F",
          muted: "#8B7544",
        },
        muted: {
          DEFAULT: "#1B1A18",
          foreground: "#A39B8A",
        },
        border: "#2B2823",
        ivory: "#F3ECDE",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "serif"],
      },
      fontSize: {
        // Editorial display scale tuned for Fraunces optical sizing.
        "display-sm": ["clamp(2.5rem, 1.6rem + 3.5vw, 4rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(3rem, 1.8rem + 5vw, 5.5rem)", { lineHeight: "1", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(3.5rem, 2rem + 7vw, 7.5rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
      },
      spacing: {
        "13": "3.25rem",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      maxWidth: {
        "8xl": "88rem",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.5rem",
          sm: "2rem",
          lg: "2.5rem",
          xl: "3.5rem",
        },
        screens: {
          "2xl": "1320px",
        },
      },
      boxShadow: {
        // Soft, layered, warm shadows for depth without harshness.
        "soft": "0 1px 2px rgba(0,0,0,0.4), 0 8px 24px -8px rgba(0,0,0,0.6)",
        "lift": "0 2px 4px rgba(0,0,0,0.4), 0 24px 48px -16px rgba(0,0,0,0.7)",
        "glow": "0 0 0 1px rgba(194,161,101,0.25), 0 20px 60px -20px rgba(194,161,101,0.35)",
        "card": "0 1px 0 0 rgba(243,236,222,0.04) inset, 0 24px 48px -24px rgba(0,0,0,0.8)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
        "gold-radial": "radial-gradient(ellipse at center, rgba(194,161,101,0.18), transparent 65%)",
        "hairline": "linear-gradient(to right, transparent, rgba(194,161,101,0.4), transparent)",
      },
      keyframes: {
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "float-y": {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "scroll-cue": {
          "0%": { transform: "translateY(0)", opacity: "0.2" },
          "50%": { opacity: "0.9" },
          "100%": { transform: "translateY(8px)", opacity: "0.2" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out forwards",
        "float-y": "float-y 6s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
        "scroll-cue": "scroll-cue 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
