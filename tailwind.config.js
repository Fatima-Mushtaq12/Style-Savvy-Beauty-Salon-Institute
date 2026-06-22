/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx,mdx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary
        bone: "#F4EFE9",
        espresso: "#2B2320",
        noir: "#1A1512",
        // Secondary
        oat: "#E7DDD1",
        clay: "#C9B7A6",
        blush: "#E9D4CC",
        // Accent
        champagne: "#C2A878",
        gold: "#A8895C",
        rose: "#B98A7E",
        // Surfaces / text aliases
        card: "#FBF8F4",
        "bg-alt": "#EDE5DB",
        muted: "#9A8A7C",
        ink: "#6B5E54",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Jost", "system-ui", "sans-serif"],
      },
      fontSize: {
        eyebrow: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.18em" }],
        hero: ["clamp(3rem, 8vw, 7.5rem)", { lineHeight: "1.02", letterSpacing: "-0.01em" }],
      },
      letterSpacing: {
        eyebrow: "0.18em",
        button: "0.14em",
      },
      maxWidth: {
        content: "1280px",
        prose: "560px",
      },
      spacing: {
        gutter: "7vw",
        section: "clamp(4.5rem, 12vw, 12.5rem)",
      },
      borderRadius: {
        sharp: "2px",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(43,35,32,0.06)",
        lift: "0 18px 50px rgba(43,35,32,0.12)",
      },
      transitionTimingFunction: {
        lux: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        kenburns: {
          "0%": { transform: "scale(1) translate(0,0)" },
          "100%": { transform: "scale(1.08) translate(-1.5%, -1%)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        pulseRing: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.55" },
          "50%": { transform: "scale(1.12)", opacity: "0" },
        },
      },
      animation: {
        kenburns: "kenburns 16s ease-out alternate infinite",
        shimmer: "shimmer 1.6s infinite",
        pulseRing: "pulseRing 2.6s var(--ease-lux, ease) infinite",
      },
    },
  },
  plugins: [],
};
