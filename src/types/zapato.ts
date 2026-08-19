export interface Zapato {
  id: string
  nombre: string
  descripcion: string | null
  precio: number
  categoria: string
  tallas: string | null
  imagen_url: string | null
  destacado?: boolean
  created_at?: string
}

export interface PedidoInteres {
  nombre_cliente: string
  telefono: string
  zapato_id?: string
  zapato_nombre: string
  talla_solicitada: string
  mensaje?: string
}
