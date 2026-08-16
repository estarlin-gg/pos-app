/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        "mima-light": {
          primary: "#004fff",
          "primary-content": "#ffffff",

          secondary: "#4900ff",
          "secondary-content": "#ffffff",

          accent: "#00a3ff",
          "accent-content": "#ffffff",

          neutral: "#1d1422",
          "neutral-content": "#ffffff",

          "base-100": "#f6fefa",
          "base-200": "#e9f2ee",
          "base-300": "#d9e5e0",
          "base-content": "#1d1422",

          info: "#00a3ff",
          "info-content": "#ffffff",

          success: "#08874c",
          "success-content": "#ffffff",

          warning: "#ff8700",
          "warning-content": "#ffffff",

          error: "#d60000",
          "error-content": "#ffffff",
        },
      },
      {
        "mima-dark": {
          primary: "#4d82ff",
          "primary-content": "#ffffff",

          secondary: "#8b5cf6",
          "secondary-content": "#ffffff",

          accent: "#00a3ff",
          "accent-content": "#ffffff",

          neutral: "#17141f",
          "neutral-content": "#e5e7eb",

          "base-100": "#0f1420",
          "base-200": "#1a2233",
          "base-300": "#232e48",
          "base-content": "#e2e8f0",

          info: "#38bdf8",
          "info-content": "#0f1420",

          success: "#22c55e",
          "success-content": "#0f1420",

          warning: "#fb923c",
          "warning-content": "#0f1420",

          error: "#ef4444",
          "error-content": "#ffffff",
        },
      },
    ],
    extend: {
      scrollbar: ["hidden"],
    },
  },
};
