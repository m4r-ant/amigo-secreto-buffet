import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { pine: "#123d2f", forest: "#0b241d", berry: "#a8273f", cream: "#fff9ec", gold: "#e8ba67" }, fontFamily: { sans: ["Arial", "Helvetica", "sans-serif"] } } },
  plugins: [],
};
export default config;
