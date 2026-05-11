/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'bg-primary': '#0a0a0f',
                'bg-secondary': '#12121a',
                'bg-tertiary': '#1a1a2e',
                'cyan': '#06b6d4',
                'cyan-light': '#22d3ee',
                'amber': '#f59e0b',
                'amber-light': '#fbbf24',
            },
            fontFamily: {
                'primary': ['Inter', 'sans-serif'],
                'display': ['Space Grotesk', 'sans-serif'],
            },
        },
    },
    plugins: [],
}