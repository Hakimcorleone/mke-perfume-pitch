/* Shared Tailwind theme: cream & white luxury. Edit colours here. */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Jost"', "system-ui", "sans-serif"],
      },
      colors: {
        cream: { 50: "#fdfbf7", 100: "#f8f3ec", 200: "#f1e9de", 300: "#e6dacb" },
        ink: { DEFAULT: "#1c1915", soft: "#3a342d" },
        taupe: { DEFAULT: "#8a7d6d", light: "#b4a898" },
        line: "#e5dccf",
      },
      letterSpacing: { luxe: ".28em" },
    },
  },
};
