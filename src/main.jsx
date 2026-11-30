import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [pedidos, setPedidos] = useState([]);
  const [ocupado, setOcupado] = useState(true);
  const [error, setError] = useState('');

  async function cargarPedidos() {
    try {
      const respuesta = await fetch('/pedidos');
      if (!respuesta.ok) {
        throw new Error();
      }
      const lista = await respuesta.json();
      setPedidos(lista);
    } catch {
      setError('No se pudieron cargar los pedidos.');
    } finally {
      setOcupado(false);
    }
  }

  useEffect(() => {
    cargarPedidos();
  }, []);

  async function registrar(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const campos = formulario.elements;
    const datos = {
      codigo: campos.codigo.value,
      cliente: campos.cliente.value,
      categoria: campos.categoria.value,
      cantidad: Number(campos.cantidad.value),
      precio_unitario: Number(campos.precio_unitario.value)
    };
    setOcupado(true);
    setError('');

    try {
      const respuesta = await fetch('/pedidos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });
      const pedido = await respuesta.json();
      if (!respuesta.ok) {
        setError(pedido.error);
        return;
      }
      formulario.reset();
      await cargarPedidos();
    } catch {
      setError('No se pudo registrar el pedido.');
    } finally {
      setOcupado(false);
    }
  }

  return (
    <main>
      <h1>Registro de pedidos</h1>
      <form onSubmit={registrar}>
        <label>Código <input name="codigo" placeholder="PED-123" required /></label>
        <label>Cliente <input name="cliente" required /></label>
        <label>Categoría <input name="categoria" required /></label>
        <label>Cantidad <input name="cantidad" type="number" min="1" required /></label>
        <label>Precio unitario (USD) <input name="precio_unitario" type="number" min="0" step="any" required /></label>
        <button disabled={ocupado}>Registrar pedido</button>
      </form>
      {error && <p role="alert">{error}</p>}

      <h2>Pedidos registrados</h2>
      <div className="listado">
        <table>
          <thead>
            <tr>
              <th>Código</th><th>Cliente</th><th>Categoría</th><th>Cantidad</th>
              <th>Precio unitario (USD)</th><th>Total (USD)</th><th>Código de despacho</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map(pedido => (
              <tr key={pedido.codigo} className={pedido.total > 500 ? 'advertencia' : ''}>
                <td>{pedido.codigo}</td>
                <td>{pedido.cliente}</td>
                <td>{pedido.categoria}</td>
                <td>{pedido.cantidad}</td>
                <td>{pedido.precio_unitario}</td>
                <td>
                  {pedido.total.toFixed(2)}
                  {pedido.total > 500 && <div>⚠ El total supera USD 500.</div>}
                </td>
                <td>{pedido.codigo_despacho}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

