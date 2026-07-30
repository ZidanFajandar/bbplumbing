import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B3B75",
        bright: "#1E88E5",
        accent: "#D32F2F",
      },
      boxShadow: {
        soft: "0 20px 50px rgba(11, 59, 117, 0.08)",
        card: "0 14px 40px rgba(11, 59, 117, 0.10)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at 20% 20%, rgba(30,136,229,0.10), transparent 26%), radial-gradient(circle at 80% 10%, rgba(211,47,47,0.08), transparent 18%), linear-gradient(180deg, rgba(11,59,117,0.04), rgba(11,59,117,0))",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
