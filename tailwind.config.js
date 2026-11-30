/** @type {import('tailwindcss').Config} */
module.exports = {
    // ATTENTION au chemin : le template SDK 58 range le code dans src/
    content: ["./src/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: { 
        extend: {
            colors: {
                background: "#beefef",
            },
            fontFamily: {
                anton: ["anton"],
                amstrad: ["amstrad"],
            }
        } 
    },
    plugins: [],
};