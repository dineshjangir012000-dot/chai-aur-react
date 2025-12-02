import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

import react from '@vitejs/plugin-react'



// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), 
    tailwindcss({
      config: {
        darkMode: 'class', // 👈 manually enable dark mode here
        content: [
          './index.html',
          './src/**/*.{js,jsx,ts,tsx}',
        ],
        theme: {
          extend: {},
        },
        plugins: [],
      },
    }),
  ],
})


// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,jsx,ts,tsx}",
//   ],


  
//   darkMode: "class",   This is important for darkTheme class start in tailwind.config.js file



//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }
