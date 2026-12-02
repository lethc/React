# Carrito de compras (React + Express + MongoDB)

Miniproyecto independiente del sistema de pacientes. Tiene su propio `package.json`, sus propios puertos y su propia base de datos.

- Muestra un catálogo de productos (Teclado, Ratón, Audífonos) guardado en MongoDB.
- Cada producto tiene un selector de cantidad (− 1 +). "Agregar al Carrito" guarda en MongoDB esa cantidad; si el producto ya estaba, se suma a la que tenía.
- El ícono 🛒 muestra cuántas unidades hay. Al hacer clic aparece el resumen: producto, cantidad, precio unitario, subtotal, acción (Quitar) y el total.

## Estructura

```
carrito/
├── backend/
│   ├── server.js            API con Express (puerto 3002)
│   └── models/
│       ├── Producto.js      colección "productos" + catálogo inicial
│       └── ItemCarrito.js   colección "carrito"
├── src/
│   ├── main.jsx             monta React en la página
│   ├── App.jsx              estado y llamadas a la API
│   ├── Catalogo.jsx         tarjetas de productos
│   ├── ResumenCarrito.jsx   tabla del carrito
│   ├── precio.js            formato "S/. 0.00"
│   └── App.css              estilos
├── index.html
└── vite.config.js           Vite en el puerto 5174, reenvía /api al backend
```

## API

| Método | Ruta                | Qué hace                               |
|--------|---------------------|----------------------------------------|
| GET    | `/api/productos`    | Lista el catálogo                      |
| GET    | `/api/carrito`      | Lista los items del carrito            |
| POST   | `/api/carrito`      | Agrega `{ "productoId", "cantidad" }`  |
| DELETE | `/api/carrito/:id`  | Quita un item del carrito              |

## Cómo ejecutarlo

1. Inicia MongoDB en `127.0.0.1:27017`. Se usa la base `tienda`; con la variable `MONGODB_URI` puedes usar otra.
2. Entra a la carpeta e instala las dependencias:

   ```bash
   cd carrito
   npm install
   ```

3. En una terminal inicia la API: `npm run api`
4. En otra terminal inicia React: `npm run dev` y abre http://localhost:5174

Para usarlo compilado: `npm run build` y luego `npm start`, y abre http://localhost:3002.

## Ver los datos en mongosh

```javascript
use tienda
db.productos.find()
db.carrito.find()
```
