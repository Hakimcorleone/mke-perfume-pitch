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
        taupe: { DEFAULT: "#6f6354", light: "#b4a898" }, // #6f6354 passes 4.5:1 on cream 50/100/200 (old #8a7d6d was 3.9:1),
        line: "#e5dccf",
      },
      letterSpacing: { luxe: ".28em" },
    },
  },
};
