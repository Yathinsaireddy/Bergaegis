/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#0B0B0D',
          secondary: '#27272C',
          muted: '#52525B',
          subtle: '#71717A',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#F7F7F9',
          muted: '#EFEFF3',
          dark: '#111114',
        },
        hairline: {
          DEFAULT: 'rgba(11, 11, 13, 0.12)',
          strong: 'rgba(11, 11, 13, 0.22)',
          light: 'rgba(255, 255, 255, 0.14)',
        },
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
};
