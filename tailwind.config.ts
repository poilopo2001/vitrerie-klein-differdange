import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./lib/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.5rem",
        md: "2rem",
        lg: "3rem",
      },
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // ─── Brand palette (hex — utility classes that don't need alpha) ───
        neutral: {
          50: "#FAFAF7",
          100: "#F4F4F0",
          200: "#E8E8E2",
          300: "#D4D4CC",
          400: "#A8A8A0",
          500: "#76766E",
          600: "#54544D",
          700: "#383834",
          800: "#1F1F1C",
          900: "#131311",
          950: "#0A0A09",
        },
        accent: {
          50: "#FBF8F1",
          100: "#F4ECD9",
          200: "#E8D8B0",
          300: "#D6BC82",
          400: "#BFA05C",
          500: "#9D8143",
          600: "#7E6734",
          700: "#5E4C26",
          800: "#3F3319",
          900: "#221C0E",
          950: "#110E07",
        },
        success: {
          50: "#EDF4EE",
          500: "#3F7A52",
        },
        warning: {
          50: "#F7EEE5",
          500: "#A85F1F",
        },
        danger: {
          50: "#F4E7E7",
          500: "#8C2E2E",
        },
        // ─── shadcn semantic tokens — OKLCH with alpha placeholder (Tailwind v3 compatible) ───
        // primary/secondary carry the brand palette (50-950) AND the semantic DEFAULT/foreground.
        // The semantic DEFAULT/foreground use OKLCH CSS variables so utilities like
        // bg-primary, bg-primary/80, ring-ring/50 resolve through <alpha-value>.
        primary: {
          50: "#F1F4F7",
          100: "#D7DFE7",
          200: "#B0BFD0",
          300: "#7E94AA",
          400: "#4F6680",
          500: "#2E4661",
          600: "#1C2B3A",
          700: "#162233",
          800: "#111A26",
          900: "#0C141D",
          950: "#070B11",
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          50: "#FAFAF8",
          100: "#F5F5F2",
          200: "#F0F0EC",
          300: "#ECECE9",
          400: "#E0E0DC",
          500: "#D8D8D3",
          600: "#C4C4BE",
          700: "#A8A8A2",
          800: "#84847E",
          900: "#5C5C57",
          950: "#383834",
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground) / <alpha-value>)",
        },
        border: "oklch(var(--border) / <alpha-value>)",
        input: "oklch(var(--input) / <alpha-value>)",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background) / <alpha-value>)",
        foreground: "oklch(var(--foreground) / <alpha-value>)",
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "oklch(var(--popover) / <alpha-value>)",
          foreground: "oklch(var(--popover-foreground) / <alpha-value>)",
        },
        card: {
          DEFAULT: "oklch(var(--card) / <alpha-value>)",
          foreground: "oklch(var(--card-foreground) / <alpha-value>)",
        },
      },
      borderRadius: {
        none: "0",
        sm: "2px",
        md: "4px",
        lg: "6px",
        xl: "10px",
        "2xl": "16px",
        full: "9999px",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Source Serif Pro", "Georgia", "serif"],
        body: ["var(--font-body)", "Geist", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        accent: ["var(--font-accent)", "Geist Mono", "JetBrains Mono", "monospace"],
        sans: ["var(--font-body)", "Geist", "system-ui", "sans-serif"],
        serif: ["var(--font-heading)", "Source Serif 4", "Georgia", "serif"],
        mono: ["var(--font-accent)", "Geist Mono", "monospace"],
      },
      fontSize: {
        "display-2xl": ["clamp(3.75rem, 6vw + 1rem, 6rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-xl": ["clamp(3rem, 4.5vw + 0.75rem, 4.75rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.5rem, 3.5vw + 0.5rem, 3.75rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        h1: ["clamp(2.25rem, 2.8vw + 0.5rem, 3.25rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        h2: ["clamp(1.75rem, 1.8vw + 0.5rem, 2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        h3: ["clamp(1.375rem, 1.2vw + 0.5rem, 1.75rem)", { lineHeight: "1.2", letterSpacing: "-0.005em" }],
        h4: ["1.25rem", { lineHeight: "1.3" }],
        h5: ["1.125rem", { lineHeight: "1.3" }],
        h6: ["1rem", { lineHeight: "1.3" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6" }],
        body: ["1rem", { lineHeight: "1.6" }],
        "body-sm": ["0.9375rem", { lineHeight: "1.55" }],
        caption: ["0.8125rem", { lineHeight: "1.5" }],
        overline: ["0.6875rem", { lineHeight: "1.3", letterSpacing: "0.12em" }],
      },
      boxShadow: {
        xs: "0 1px 2px rgba(28, 43, 58, 0.04)",
        sm: "0 1px 3px rgba(28, 43, 58, 0.06), 0 1px 2px rgba(28, 43, 58, 0.04)",
        md: "0 4px 12px rgba(28, 43, 58, 0.06), 0 2px 4px rgba(28, 43, 58, 0.04)",
        lg: "0 8px 24px rgba(28, 43, 58, 0.08), 0 4px 8px rgba(28, 43, 58, 0.04)",
        xl: "0 16px 40px rgba(28, 43, 58, 0.10), 0 8px 16px rgba(28, 43, 58, 0.06)",
        "2xl": "0 24px 60px rgba(28, 43, 58, 0.14), 0 12px 24px rgba(28, 43, 58, 0.08)",
        focus: "0 0 0 3px rgba(28, 43, 58, 0.18)",
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(0.22, 0.61, 0.36, 1)",
        "in-out-soft": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      transitionDuration: {
        "100": "100ms",
        "200": "200ms",
        "320": "320ms",
        "480": "480ms",
        "640": "640ms",
      },
      spacing: {
        "4.5": "1.125rem",
        "18": "4.5rem",
        "88": "22rem",
        "120": "30rem",
        "160": "40rem",
        "200": "50rem",
      },
      maxWidth: {
        prose: "720px",
        container: "1400px",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        "drawer-slide": {
          from: { opacity: "0", transform: "translateX(100%)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        scroll: {
          to: { transform: "translate(calc(-50% - 0.5rem))" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 480ms cubic-bezier(0.22, 0.61, 0.36, 1)",
        "fade-in-up": "fade-in-up 480ms cubic-bezier(0.22, 0.61, 0.36, 1)",
        "drawer-slide": "drawer-slide 320ms cubic-bezier(0.65, 0, 0.35, 1)",
        marquee: "marquee 40s linear infinite",
        scroll: "scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite",
        "pulse-soft": "pulse-soft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
