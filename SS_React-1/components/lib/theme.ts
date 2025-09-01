// Theme configuration for the Biography application
export const theme = {
  colors: {
    primary: {
      red: '#ee3524',
      black: '#333333',
      white: '#ffffff',
      gray: {
        50: '#f9fafb',
        100: '#f3f4f6',
        200: '#e5e7eb',
        300: '#d1d5db',
        400: '#9ca3af',
        500: '#6b7280',
        600: '#4b5563',
        700: '#374151',
        800: '#1f2937',
        900: '#111827',
      },
      neutral: {
        50: '#fafafa',
        100: '#f5f5f5',
        200: '#e5e5e5',
        300: '#d4d4d4',
        400: '#a3a3a3',
        500: '#737373',
        600: '#525252',
        700: '#404040',
        800: '#262626',
        900: '#171717',
        950: '#0a0a0a',
      }
    }
  },
  fonts: {
    neue: {
      regular: '"Neue Montreal", "Inter", Helvetica, sans-serif',
      medium: '"Neue Montreal", "Inter", Helvetica, sans-serif',
      bold: '"Neue Montreal", "Inter", Helvetica, sans-serif',
      light: '"Neue Montreal", "Inter", Helvetica, sans-serif',
    },
    fallback: '"Inter", system-ui, -apple-system, sans-serif'
  },
  spacing: {
    section: '5rem', // 80px
    container: '1280px',
    content: '1248px'
  },
  animations: {
    fadeIn: 'fade-in 1s ease forwards',
    fadeUp: 'fade-up 1s ease forwards',
  }
} as const;

export type Theme = typeof theme;