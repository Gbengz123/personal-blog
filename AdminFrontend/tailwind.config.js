/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],

  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background))",
        surface: "rgb(var(--surface))",
        sidebar: "rgb(var(--sidebar))",
        border: "rgb(var(--border-default))",

        text: {
          primary: "rgb(var(--text-primary))",
          secondary: "rgb(var(--text-secondary))",
          muted: "rgb(var(--text-muted))",
        },

        primary: {
          DEFAULT: "rgb(var(--primary))",
          hover: "rgb(var(--primary-hover))",
          subtle: "rgb(var(--primary-subtle))",
        },

        success: {
          DEFAULT: "rgb(var(--success))",
          subtle: "rgb(var(--success-subtle))",
          dark: "rgb(var(--success-dark))",
        },

        danger: {
          DEFAULT: "rgb(var(--danger))",
          subtle: "rgb(var(--danger-subtle))",
        },

        tag: "rgb(var(--tag))",
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },

      boxShadow: {
        soft: "0 2px 10px rgba(0,0,0,0.04)",
        card: "0 4px 24px rgba(0,0,0,0.06)",
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },

  plugins: [],
};