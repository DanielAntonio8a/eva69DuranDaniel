import express from 'express';
import { listarPedidos, registrar } from '../services/pedidos.js';

export function controlador(repo) {
  const api = express();

  api.get('/pedidos', (req, res) => {
    res.json(listarPedidos(repo));
  });

  api.post('/pedidos', express.json({ limit: '64kb' }), (req, res) => {
    const pedido = registrar(req.body, repo);
    res.status(201).json(pedido);
  });

  api.all('/pedidos', (req, res) => {
    res.set('Allow', 'GET, POST').status(405).json({ error: 'Método no permitido.' });
  });


  api.use((error, req, res, next) => {
    const estado = error.estado || error.status || 500;
    let mensaje = 'No se pudo completar la operación.';
    if (error.estado) mensaje = error.message;
    if (error.type === 'entity.parse.failed') mensaje = 'El cuerpo debe contener JSON válido.';
    if (estado === 413) mensaje = 'Solicitud demasiado grande.';
    res.status(estado).json({ error: mensaje });
  });

  return api;
}
