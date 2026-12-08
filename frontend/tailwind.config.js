/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Charcoal, Grey & Warm Yellow 4-Color Theme
        primary: {
          dark: '#222831',
        },
        secondary: {
          dark: '#393E46',
        },
        accent: {
          yellow: '#FFD369',
          hover: '#F5C44B',
          light: '#FFF0C2',
          main: '#FFD369',
          secondary: '#393E46',
        },
        light: {
          bg: '#EEEEEE',
          card: '#FFFFFF',
          border: '#DFDFDF',
        },
        charcoal: {
          950: '#171B21',
          900: '#222831', // Primary Dark
          800: '#2D323A',
          700: '#393E46', // Secondary Dark
          600: '#4E5561',
          500: '#687282',
          400: '#949CA9',
          100: '#EEEEEE', // Light Background
        },
        portfolio: {
          dark: '#222831',              // Primary Dark
          'dark-card': '#393E46',       // Secondary Dark Card
          'dark-border': '#4E5561',     // Dark Border
          yellow: '#FFD369',            // Accent Warm Yellow
          'yellow-hover': '#F5C44B',
          accent: '#FFD369',            // Accent Warm Yellow
          mocha: '#FFD369',             // Accent Warm Yellow (Compat)
          sage: '#FFD369',              // Accent (Compat)
          mint: '#FFD369',              // Accent (Compat)
          bg: '#EEEEEE',                // Light Background
          'bg-secondary': '#E5E5E5',
          card: '#FFFFFF',              // Light Surface
          border: '#DFDFDF',            // Light Border
          beige: '#DFDFDF',             // Border (Compat)
          espresso: '#222831',          // Primary Text (Compat)
          primary: '#222831',           // Primary Text on Light
          secondary: '#393E46',         // Secondary Text on Light
          taupe: '#687282',             // Muted Text (Compat)
          muted: '#687282',
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        code: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 4px 20px -2px rgba(34, 40, 49, 0.05)',
        'card': '0 10px 30px -4px rgba(34, 40, 49, 0.08), 0 4px 8px -2px rgba(34, 40, 49, 0.03)',
        'card-hover': '0 20px 40px -4px rgba(255, 211, 105, 0.20), 0 8px 16px -4px rgba(34, 40, 49, 0.12)',
        'elevated': '0 25px 60px -12px rgba(34, 40, 49, 0.35)',
        'yellow-glow': '0 0 35px rgba(255, 211, 105, 0.35)',
        'dark-glow': '0 0 35px rgba(34, 40, 49, 0.45)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      }
    },
  },
  plugins: [],
}
