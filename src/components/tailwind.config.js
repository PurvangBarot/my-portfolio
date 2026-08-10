export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontSize: {
        '6xl': '2.75rem',   // 👈 custom size override
      },
    },
  },
  plugins: [],
}