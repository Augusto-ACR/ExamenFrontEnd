type Prenda = {
  id: number
  nombre: string
  talle: string
  color: string
  precio: number
  stock: number
}

const iprenda: Prenda[] = [
  { id: 1, nombre: 'Camisa Clásica', talle: 'M', color: 'Azul', precio: 50.99, stock: 12 },
  { id: 2, nombre: 'Pantalón Cargo', talle: 'L', color: 'Verde', precio: 89.5, stock: 4 },
  { id: 3, nombre: 'Vestido Veraniego', talle: 'S', color: 'Rojo', precio: 35.0, stock: 0 },
  { id: 4, nombre: 'Chaqueta Denim', talle: 'XL', color: 'Azul', precio: 120.0, stock: 15 },
  { id: 5, nombre: 'Jersey de Lana', talle: 'M', color: 'Gris', precio: 65.75, stock: 6 },
  { id: 6, nombre: 'Short Deportivo', talle: 'S', color: 'Negro', precio: 25.0, stock: 2 },
  { id: 7, nombre: 'Falda Plisada', talle: 'L', color: 'Negro', precio: 45.0, stock: 0 },
]


export default iprenda;