export function listarPedidos(repo) {
  return repo.listar();
}

function rechazar(mensaje, estado = 400) {
  const error = new Error(mensaje);
  error.estado = estado;
  throw error;
}

function leerTexto(valor, campo) {
  if (typeof valor !== 'string' || valor.trim() === '') {
    rechazar('Completa el campo ' + campo + '.');
  }
  return valor.trim();
}

export function registrar(datos, repo) {
  if (!datos) {
    rechazar('Faltan los datos del pedido.');
  }

  const codigo = leerTexto(datos.codigo, 'código');
  const cliente = leerTexto(datos.cliente, 'cliente');
  const categoria = leerTexto(datos.categoria, 'categoría');
  const cantidad = datos.cantidad;
  const precio = datos.precio_unitario;

  const letrasCodigo = Array.from(codigo);
  if (letrasCodigo[3] !== '-') {
    rechazar('El cuarto carácter del código debe ser un guion.');
  }
  if (!Number.isSafeInteger(cantidad) || cantidad < 1) {
    rechazar('La cantidad debe ser un entero positivo.');
  }
  if (!Number.isFinite(precio) || precio < 0) {
    rechazar('El precio debe ser un número no negativo.');
  }

  let total = cantidad * precio;
  if (cantidad > 10) {
    total = total * 0.90;
  }

  const inicial = categoria[0].toLowerCase();
  if ('aeiouáéíóúü'.includes(inicial)) {
    total = total - 15;
  }
  if (total < 0) {
    total = 0;
  }

  // Compensa pequeños errores decimales antes de redondear a centavos.
  const centavos = Math.round((total + Number.EPSILON * total) * 100);
  total = centavos / 100;
  if (!Number.isFinite(total)) {
    rechazar('El importe excede el rango admitido.');
  }

  const prefijo = letrasCodigo.slice(0, 3).join('');
  const largoNombre = Array.from(cliente).length;
  const ultimoDigito = cantidad % 10;
  const despacho = prefijo + largoNombre + ultimoDigito;

  const pedido = {
    codigo: codigo,
    cliente: cliente,
    categoria: categoria,
    cantidad: cantidad,
    precio_unitario: precio,
    total: total,
    codigo_despacho: despacho
  };

  const guardado = repo.guardar(pedido);
  if (!guardado) {
    rechazar('Ya existe un pedido con ese código.', 409);
  }
  return pedido;
}
