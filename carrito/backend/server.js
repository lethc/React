import express from 'express'
import mongoose from 'mongoose'
import Producto, { crearProductosIniciales } from './models/Producto.js'
import ItemCarrito from './models/ItemCarrito.js'

// Puerto 3002 para no chocar con el backend de pacientes (3001).
const PUERTO = 3002
// Base de datos "tienda" en el MongoDB local. Se puede cambiar con la variable MONGODB_URI.
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tienda'

const app = express()
// Permite leer el JSON que envía React en el cuerpo de las peticiones POST.
app.use(express.json())

// ---------- Rutas de productos ----------

// GET /api/productos -> devuelve todo el catálogo.
app.get('/api/productos', async (req, res) => {
    const productos = await Producto.find()
    res.json(productos)
})

// ---------- Rutas del carrito ----------

// GET /api/carrito -> devuelve los items del carrito.
// populate('producto') reemplaza el _id guardado por los datos del producto (nombre y precio).
app.get('/api/carrito', async (req, res) => {
    const items = await ItemCarrito.find().populate('producto')
    // Si un producto fue borrado del catálogo, su item queda con producto = null; se omite.
    res.json(items.filter((item) => item.producto !== null))
})

// POST /api/carrito -> agrega un producto. Recibe { productoId: "...", cantidad: 3 }.
app.post('/api/carrito', async (req, res) => {
    const { productoId, cantidad } = req.body

    // Comprueba que el id sea válido y que el producto exista.
    if (!mongoose.isValidObjectId(productoId) || !(await Producto.exists({ _id: productoId }))) {
        return res.status(400).json({ error: 'Producto no válido' })
    }

    // La cantidad debe ser un número entero entre 1 y 99.
    if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 99) {
        return res.status(400).json({ error: 'La cantidad debe ser un número entre 1 y 99' })
    }

    // Si el producto ya está en el carrito, suma la cantidad elegida a la que ya tenía.
    // Si no está, upsert: true crea el item con esa cantidad.
    await ItemCarrito.findOneAndUpdate(
        { producto: productoId },
        { $inc: { cantidad } },
        { upsert: true }
    )

    res.status(201).json({ mensaje: 'Producto agregado' })
})

// DELETE /api/carrito/:id -> quita un item completo del carrito.
app.delete('/api/carrito/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'Id no válido' })
    }
    await ItemCarrito.findByIdAndDelete(req.params.id)
    res.json({ mensaje: 'Producto quitado' })
})

// Después de "npm run build", Express también entrega la página de React compilada (carpeta dist).
app.use(express.static('dist'))

// Si alguna ruta falla (por ejemplo, MongoDB se desconecta), responde con un error 500.
app.use((error, req, res, next) => {
    console.error(error.message)
    res.status(500).json({ error: 'Ocurrió un error en el servidor' })
})

// ---------- Inicio del servidor ----------

// Primero se conecta a MongoDB, crea el catálogo si hace falta y después escucha peticiones.
try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    await crearProductosIniciales()
    app.listen(PUERTO, () => {
        console.log(`API del carrito en http://localhost:${PUERTO}`)
    })
} catch (error) {
    console.error('No se pudo conectar a MongoDB. ¿Está iniciado el servicio?', error.message)
    process.exit(1)
}
