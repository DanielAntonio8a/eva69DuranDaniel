import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { controlador } from './server/controllers/pedidos.js'
import { abrirRepositorio } from './server/repositories/pedidos.js'

function conectarPedidos(server) {
  const repo = abrirRepositorio()
  server.middlewares.use(controlador(repo))
  server.httpServer.once('close', repo.cerrar)
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'api-pedidos',
      configureServer: conectarPedidos,
      configurePreviewServer: conectarPedidos,
    },
  ],
})
