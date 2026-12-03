/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1A4FE0',
          hover: '#1544C4',
        },
        navy: '#0B1B3F',
        paper: {
          1: '#FFFFFF',
          2: '#F5F7FB',
          3: '#EDF2FF',
          4: '#E4E8F0',
          5: '#D5DCE8',
          6: '#5C6B82',
          7: '#3D4A5C',
          8: '#1C2740',
          9: '#0B1B3F',
          10: '#0B1B3F',
        },
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'system-ui', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '20px',
        '3xl': '28px',
      },
    },
  },
  plugins: [],
};
