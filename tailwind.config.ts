import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.25rem",
        lg: "2rem",
        xl: "2.5rem"
      },
      screens: {
        "2xl": "1280px"
      }
    },
    extend: {
      colors: {
        background: "#FAFBFC",
        surface: "#F4F8FB",
        border: "#E5E7EB",
        primary: "#111827",
        secondary: "#64748B",
        accent: "#6EC1FF",
        success: "#22C55E"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(110, 193, 255, 0.34), rgba(250, 251, 252, 0) 46%)",
        "surface-grid":
          "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)"
      },
      boxShadow: {
        soft: "0 24px 60px rgba(17, 24, 39, 0.08)",
        glass: "0 18px 40px rgba(17, 24, 39, 0.09)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        shine: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shine: "shine 4s linear infinite"
      }
    }
  },
  plugins: [animate]
};

export default config;
