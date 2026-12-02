import mongoose from 'mongoose'

// Cada documento es una línea del carrito: qué producto se agregó y cuántas veces.
const itemCarritoSchema = new mongoose.Schema({
    // Guarda el _id del producto. "ref" permite traer sus datos con populate().
    producto: { type: mongoose.Schema.Types.ObjectId, ref: 'Producto', required: true },
    cantidad: { type: Number, required: true, min: 1 }
})

// Los items se guardan en la colección "carrito".
const ItemCarrito = mongoose.model('ItemCarrito', itemCarritoSchema, 'carrito')

export default ItemCarrito
