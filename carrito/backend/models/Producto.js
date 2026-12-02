import mongoose from 'mongoose'

// Esquema: describe cómo es cada producto que se guarda en MongoDB.
const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    precio: { type: Number, required: true }
})

// Modelo: con él leemos y guardamos documentos en la colección "productos".
const Producto = mongoose.model('Producto', productoSchema, 'productos')

// Productos que se crean la primera vez que se inicia el servidor.
const productosIniciales = [
    { nombre: 'Teclado', precio: 85 },
    { nombre: 'Ratón', precio: 45 },
    { nombre: 'Audífonos', precio: 120 }
]

// Si la colección está vacía, la llena con los productos iniciales.
export async function crearProductosIniciales() {
    const cantidad = await Producto.countDocuments()
    if (cantidad === 0) {
        await Producto.insertMany(productosIniciales)
        console.log('Se agregaron los productos iniciales al catálogo')
    }
}

export default Producto
