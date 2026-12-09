import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: '#0A0D18',
        'surface-container-lowest': '#060810',
        'surface-container-low': '#101424',
        'surface-container': '#14192C',
        'surface-container-high': '#1C223B',
        'on-surface': '#E8ECFF',
        'on-surface-variant': '#9CA6C9',
        primary: '#7C3AED',
        'on-primary': '#FFFFFF',
        'primary-container': '#5B21B6',
        'on-primary-container': '#EDE9FE',
        accent: '#00E599',
        'on-accent': '#041F12',
        'accent-container': '#003822',
        'on-accent-container': '#70FFBA',
        outline: '#3E4970',
        'outline-variant': '#242C4A',
        success: '#00E599',
        'on-success': '#041F12',
        error: '#FF5449',
        'on-error': '#000000',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        headline: ['"Space Grotesk"', 'sans-serif'],
        title: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        label: ['"Geist Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': [
          '3.5rem',
          { lineHeight: '1.08', letterSpacing: '-0.025em', fontWeight: '500' },
        ],
        'display-lg-mobile': [
          '2.375rem',
          { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '500' },
        ],
        'headline-lg': [
          '2rem',
          { lineHeight: '1.18', letterSpacing: '-0.015em', fontWeight: '500' },
        ],
        'headline-lg-mobile': [
          '1.625rem',
          { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '500' },
        ],
        'headline-md': [
          '1.5rem',
          { lineHeight: '1.25', letterSpacing: '-0.0125em', fontWeight: '500' },
        ],
        'title-md': ['1.0625rem', { lineHeight: '1.35', fontWeight: '500' }],
        'body-md': ['0.9375rem', { lineHeight: '1.6', fontWeight: '400' }],
        'label-lg': [
          '0.75rem',
          { lineHeight: '1.2', letterSpacing: '0.08em', fontWeight: '500' },
        ],
        'label-sm': [
          '0.6875rem',
          { lineHeight: '1.2', letterSpacing: '0.09em', fontWeight: '500' },
        ],
      },
      spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2.5rem',
        '2xl': '4rem',
        '3xl': '4rem',
        'page-margin': '2.5rem',
        'page-margin-mobile': '1.25rem',
      },
      borderRadius: {
        none: '0px',
        DEFAULT: '0px',
        sm: '2px',
        md: '2px',
        lg: '2px',
        full: '9999px',
      },
      transitionDuration: {
        'state-change': '160ms',
        'focus-ring': '120ms',
      },
      transitionTimingFunction: {
        'state-change': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        'focus-ring': 'ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
