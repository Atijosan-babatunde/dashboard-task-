/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#031d1d",
        mint: "#eef9f7",
        pink: "#ef46db",
        blue: "#2f75ff",
        panel: "#ffffff",
        line: "#edf0f2",
        soft: "#f4f5f7",
        text: "#31343f",
        muted: "#7f848d"
      },
      boxShadow: {
        card: "0 10px 24px rgba(5, 25, 25, 0.06)"
      },
      borderRadius: {
        panel: "1.75rem"
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
