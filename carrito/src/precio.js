// Convierte un número en texto de soles con dos decimales. Ejemplo: 85 -> "S/. 85.00"
export function formatearPrecio(valor) {
  return `S/. ${valor.toFixed(2)}`
}
