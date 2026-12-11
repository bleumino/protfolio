import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/protfolio/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        robotics: 'robotics.html',
      },
    },
  },
})