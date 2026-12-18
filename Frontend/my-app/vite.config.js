import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
<<<<<<< HEAD
    proxy: { '/api': 'http://127.0.0.1:3003' },
=======
    proxy: { '/api': 'http://localhost:3003' },
>>>>>>> 5e238cddc921d19e2bc2e6fd1ca99256ceb785cb
  },
})
