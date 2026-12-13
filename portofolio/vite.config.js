import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Base path conditional:
// - Dev (npm run dev, command='serve'): base '/' -> http://localhost:5173/
// - Production (npm run build, command='build'): base '/Portofolio-EL-Project/'
//   -> https://elcloud67.github.io/Portofolio-EL-Project/
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  base: command === 'serve' ? '/' : '/Portofolio-EL-Project/',
}))
