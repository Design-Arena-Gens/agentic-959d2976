import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-orange': '#FF8A00',
        'primary-green': '#3FAF3D',
        'warm-white': '#FFF9F3',
        'light-grey': '#F2F2F2',
        'text-dark': '#333333',
        'error-red': '#FF3B30',
        'success-green': '#3FAF3D',
      },
      spacing: {
        '8': '8px',
        '16': '16px',
        '24': '24px',
        '32': '32px',
      },
      fontSize: {
        'h1': ['24px', { fontWeight: '600' }],
        'h2': ['20px', { fontWeight: '500' }],
        'body': ['16px', { fontWeight: '400' }],
        'small': ['13px', { fontWeight: '400' }],
      },
    },
  },
  plugins: [],
};

export default config;
