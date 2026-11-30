import { DatabaseSync } from 'node:sqlite';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

export function abrirRepositorio(archivo = 'data/pedidos.sqlite') {
  mkdirSync(dirname(archivo), { recursive: true });
  const db = new DatabaseSync(archivo);
  db.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
  function listar() {
    const consulta = db.prepare('SELECT * FROM pedidos ORDER BY rowid DESC');
    return consulta.all();
  }

  function guardar(pedido) {
    const consulta = db.prepare(`
      INSERT INTO pedidos (codigo, cliente, categoria, cantidad, precio_unitario, total, codigo_despacho)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(codigo) DO NOTHING
    `);
    const resultado = consulta.run(
      pedido.codigo, pedido.cliente, pedido.categoria, pedido.cantidad,
      pedido.precio_unitario, pedido.total, pedido.codigo_despacho
    );
    return resultado.changes === 1;
  }

  function cerrar() {
    db.close();
  }

  return { listar, guardar, cerrar };
}
