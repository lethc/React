import { formatearPrecio } from './precio.js'

// Tabla con el resumen del carrito: producto, cantidad, precio unitario, subtotal y acción.
function ResumenCarrito({ carrito, onQuitar }) {
  // Si no hay nada agregado, muestra un mensaje en lugar de la tabla.
  if (carrito.length === 0) {
    return (
      <div className="resumen">
        <h2>Resumen del carrito</h2>
        <p>El carrito está vacío.</p>
      </div>
    )
  }

  // Total a pagar: suma de los subtotales (precio x cantidad) de cada item.
  const total = carrito.reduce((suma, item) => suma + item.producto.precio * item.cantidad, 0)

  return (
    <div className="resumen">
      <h2>Resumen del carrito</h2>
      <table>
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio unitario</th>
            <th>Subtotal</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {/* Una fila por cada item. item.producto trae nombre y precio gracias a populate() */}
          {carrito.map((item) => (
            <tr key={item._id}>
              <td>{item.producto.nombre}</td>
              <td>{item.cantidad}</td>
              <td>{formatearPrecio(item.producto.precio)}</td>
              <td>{formatearPrecio(item.producto.precio * item.cantidad)}</td>
              <td>
                <button className="quitar" onClick={() => onQuitar(item._id)}>Quitar</button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="3">Total</td>
            <td colSpan="2">{formatearPrecio(total)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

export default ResumenCarrito
