import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Plugin que permite a Vite entender JSX (el HTML dentro de los archivos de React).
  plugins: [react()],
  server: {
    // Puerto 5174 para poder tener abierto a la vez el proyecto de pacientes (5173).
    port: 5174,
    // Toda petición que empiece con /api se reenvía al backend de Express.
    proxy: { '/api': 'http://localhost:3002' },
  },
})
