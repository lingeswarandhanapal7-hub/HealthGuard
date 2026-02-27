/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#EBF5FF',
                    100: '#D6EBFF',
                    200: '#ADD6FF',
                    300: '#85C2FF',
                    400: '#5CADFF',
                    500: '#3399FF',
                    600: '#0A7AFF',
                    700: '#005CC8',
                    800: '#004A99',
                    900: '#003366',
                },
                medical: {
                    light: '#F0F7FF',
                    DEFAULT: '#1E6BB8',
                    dark: '#0D3F6E',
                    accent: '#00BFA6',
                },
                risk: {
                    low: '#22C55E',
                    moderate: '#F59E0B',
                    high: '#EF4444',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
