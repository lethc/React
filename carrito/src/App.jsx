import { useEffect, useState } from 'react'
import Catalogo from './Catalogo.jsx'
import ResumenCarrito from './ResumenCarrito.jsx'

// Componente principal: guarda los datos y se comunica con el backend.
function App() {
  // Estados: cuando cambian, React vuelve a dibujar la pantalla.
  const [productos, setProductos] = useState([])                // catálogo traído de MongoDB
  const [carrito, setCarrito] = useState([])                    // items del carrito
  const [mostrarResumen, setMostrarResumen] = useState(false)   // ¿se ve la tabla del carrito?
  const [error, setError] = useState('')                        // mensaje si algo falla

  // Pide el catálogo al backend y lo guarda en el estado.
  async function cargarProductos() {
    const respuesta = await fetch('/api/productos')
    setProductos(await respuesta.json())
  }

  // Pide los items del carrito al backend y los guarda en el estado.
  async function cargarCarrito() {
    const respuesta = await fetch('/api/carrito')
    setCarrito(await respuesta.json())
  }

  // useEffect con [] se ejecuta una sola vez, cuando la página se abre.
  useEffect(() => {
    Promise.all([cargarProductos(), cargarCarrito()])
      .catch(() => setError('No se pudo conectar con el servidor. ¿Está iniciada la API?'))
  }, [])

  // Se llama al pulsar "Agregar al Carrito": envía el producto y la cantidad elegida
  // al backend y después vuelve a leer el carrito.
  async function agregarAlCarrito(productoId, cantidad) {
    try {
      await fetch('/api/carrito', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productoId, cantidad }),
      })
      await cargarCarrito()
    } catch {
      setError('No se pudo agregar el producto.')
    }
  }

  // Se llama al pulsar "Quitar" en la tabla: borra el item y vuelve a leer el carrito.
  async function quitarDelCarrito(itemId) {
    try {
      await fetch(`/api/carrito/${itemId}`, { method: 'DELETE' })
      await cargarCarrito()
    } catch {
      setError('No se pudo quitar el producto.')
    }
  }

  // Número que aparece en el globito del ícono: suma de todas las cantidades.
  const totalUnidades = carrito.reduce((suma, item) => suma + item.cantidad, 0)

  return (
    <main className="pagina">
      <section className="tarjeta">
        <header className="cabecera">
          <h1>Catálogo de productos</h1>

          {/* Botón del carrito: al hacer clic muestra u oculta el resumen */}
          <button
            className="boton-carrito"
            onClick={() => setMostrarResumen(!mostrarResumen)}
            aria-label="Ver carrito"
          >
            🛒 <span className="contador">{totalUnidades}</span>
          </button>
        </header>

        {/* Solo se muestra el mensaje de error si existe */}
        {error && <p className="error">{error}</p>}

        {/* Se pasan los productos y la función de agregar como "props" */}
        <Catalogo productos={productos} onAgregar={agregarAlCarrito} />

        {/* La tabla solo aparece cuando mostrarResumen es true */}
        {mostrarResumen && (
          <ResumenCarrito carrito={carrito} onQuitar={quitarDelCarrito} />
        )}
      </section>
    </main>
  )
}

export default App
