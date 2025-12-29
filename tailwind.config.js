/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class",
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                "primary": "#3b82f6",
                "background-light": "#f6f8f7",
                "background-dark": "#112117",
            },
            fontFamily: {
                "display": ["Spline Sans", "sans-serif"]
            },
            borderRadius: {
                "lg": "2rem",
                "xl": "3rem"
            },
        },
    },
    plugins: [],
}
