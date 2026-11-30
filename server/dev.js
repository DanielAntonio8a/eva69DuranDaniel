import { createServer } from 'vite';
import { controlador } from './controllers/pedidos.js';
import { abrirRepositorio } from './repositories/pedidos.js';

const repo = abrirRepositorio();
const server = await createServer({
  plugins: [{
    name: 'api-pedidos',
    configureServer(vite) {
      vite.middlewares.use(controlador(repo));
      vite.httpServer.once('close', repo.cerrar);
    }
  }]
});
await server.listen();
server.printUrls();
