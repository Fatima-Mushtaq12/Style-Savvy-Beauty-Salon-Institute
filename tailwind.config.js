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
        // ---- Rose & Gold Glam theme ----
        // Primary
        bone: "#FFF7F3", // warm cream (primary background)
        espresso: "#3A2230", // deep plum-brown (primary text)
        noir: "#2A1622", // rich plum (dark sections / footer / video)
        // Secondary
        oat: "#F8E6E6",
        clay: "#E6CDCF", // soft rose-taupe (borders, muted UI)
        blush: "#F4DADF",
        // Accent
        champagne: "#D9B463", // bright gold (accents on dark, hairlines)
        gold: "#B5832F", // rich gold (links, eyebrows on light)
        rose: "#B85C7A", // rose highlight
        // Surfaces / text aliases
        card: "#FFFBF9",
        "bg-alt": "#FBEDEC", // blush alt section background
        muted: "#A1858F",
        ink: "#6E5560",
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
        soft: "0 4px 24px rgba(58,34,48,0.08)",
        lift: "0 18px 50px rgba(58,34,48,0.16)",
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
