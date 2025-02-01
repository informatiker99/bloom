import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bl: {
          "card-heading": "#565656",
          "card-p": "#112E45",
          "card-bg": "#FFFFFC",
          slogan: "#333333",
          warning: "#FB8F37",
          "special-red": "E60022",
          creme: "F2E8CE",
          jade: "02272C",
          "porcelain-White": "#FAFAFA",
          "light-blue": "#99D2EB",
          "light-blue-hover": "#A9D9EF",
          border: "#E0E0E0",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      screens: {
        xs: "300px",
        sm: "480px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontSize: {
        h1: "4rem", // 64px
        h2: "3rem", // 48px
        h3: "2.25rem", // 36px
        h4: "1.75rem", // 28px
        h5: "1.5rem", // 24px
        h6: "1.25rem", // 20px

        // Body Text
        body: "1.125rem", // 18px (Standard body text)
        small: "0.875rem", // 14px (For small text, captions)
        tiny: "0.75rem", // 12px (For fine print or legal text)

        // Custom text sizes for specific cases
        lead: "1.25rem", // 20px (For lead paragraphs)
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
