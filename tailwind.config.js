const plugin = require('tailwindcss/plugin');

module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // Add perspective utility for 3D effects
      perspective: {
        '1000': '1000px',
      },
      // Add transform style utility
      transformStyle: {
        'preserve-3d': 'preserve-3d',
      },
      // Animations from previous configuration
      animation: {
        'pulse-border': 'pulse-border 2s ease-in-out infinite'
      },
      keyframes: {
        'pulse-border': {
          '0%, 100%': { 
            boxShadow: '0 0 0 0 rgba(255, 255, 255, 0.4)',
            transform: 'scale(1)'
          },
          '50%': { 
            boxShadow: '0 0 0 10px rgba(255, 255, 255, 0)',
            transform: 'scale(1.05)'
          }
        }
      }
    }
  },
  plugins: []
};