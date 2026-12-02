import { useState } from 'react'
import { formatearPrecio } from './precio.js'

// Muestra una tarjeta por cada producto del catálogo.
// Recibe (props): la lista de productos y la función que se ejecuta al agregar.
function Catalogo({ productos, onAgregar }) {
  return (
    <div className="catalogo">
      {/* map recorre los productos y devuelve una tarjeta por cada uno.
          key ayuda a React a identificar cada tarjeta; usamos el _id de MongoDB */}
      {productos.map((producto) => (
        <TarjetaProducto key={producto._id} producto={producto} onAgregar={onAgregar} />
      ))}
    </div>
  )
}

// Tarjeta de un solo producto. Cada tarjeta guarda su propia cantidad elegida,
// así elegir 3 teclados no cambia la cantidad del ratón.
function TarjetaProducto({ producto, onAgregar }) {
  // Cantidad que el usuario va a agregar. Empieza en 1.
  const [cantidad, setCantidad] = useState(1)

  // Botones − y +: cambian la cantidad sin bajar de 1 ni pasar de 99.
  const restar = () => setCantidad(Math.max(1, cantidad - 1))
  const sumar = () => setCantidad(Math.min(99, cantidad + 1))

  // Al agregar se envía la cantidad elegida y el selector vuelve a 1.
  function agregar() {
    onAgregar(producto._id, cantidad)
    setCantidad(1)
  }

  return (
    <article className="producto">
      <h2>{producto.nombre}</h2>
      <p className="precio">{formatearPrecio(producto.precio)}</p>

      {/* Selector de cantidad: − número + */}
      <div className="selector-cantidad">
        <button onClick={restar} disabled={cantidad === 1} aria-label="Restar uno">−</button>
        <span>{cantidad}</span>
        <button onClick={sumar} disabled={cantidad === 99} aria-label="Sumar uno">+</button>
      </div>

      <button className="agregar" onClick={agregar}>Agregar al Carrito</button>
    </article>
  )
}

export default Catalogo
