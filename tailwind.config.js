/** @type {import('tailwindcss').Config} */
module.exports = {
    // ATTENTION au chemin : le template SDK 58 range le code dans src/
    content: ["./src/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: { 
        extend: {
            colors: {
                background: "#beefef",
                lines: "#a8acb3",
                borders: '#6c6f73',
                diskId: '#7a7d82',
                chosen: "#0cabf0",
                btnRest: "#272829",
                btnClick: "#515457"
            },
            fontFamily: {
                anton: ["anton"],
                amstrad: ["amstrad"],
            }
        } 
    },
    plugins: [],
};