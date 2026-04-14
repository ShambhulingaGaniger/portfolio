/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#02040A",
        surface: "#07111E",
        primary: "#46FAE4",
        accent: "#8FEFFF",
        muted: "#8AA0B4",
        text: "#E6FBFF",
        warmWhite: "#0B1524",
        border: "#164E63",
        coffeeDark: "#031014",
        caramel: "#123B4A",
      },
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        sans: ['"DM Sans"', "sans-serif"],
      },
      boxShadow: {
        card: "0 24px 70px rgba(70, 250, 228, 0.18)",
        soft: "0 20px 60px rgba(0, 0, 0, 0.38)",
        glow: "0 0 42px rgba(70, 250, 228, 0.22)",
      },
      backgroundImage: {
        "paper-radial":
          "radial-gradient(circle at top left, rgba(70, 250, 228, 0.18), transparent 32rem), radial-gradient(circle at bottom right, rgba(14, 116, 144, 0.2), transparent 28rem)",
        "aurora-dark":
          "linear-gradient(135deg, #02040A 0%, #04131C 44%, #02040A 100%)",
      },
    },
  },
  plugins: [],
};
