/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          'custom-blue': '#29426D',
          'custom-yellow': '#F9CF36',
          'custom-gray': '#F9F9FD',
        },
      },
    },
    plugins: [],
  };


