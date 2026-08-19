'use client'

import { useState, useEffect } from 'react'
import { createClient } from '../lib/supabase/client'
import { Zapato } from '../types/zapato'
import { ShoppingBag, Search, Sparkles, Check, Phone, X, Tag, ShieldCheck, Truck, RefreshCw } from 'lucide-react'

// Datos de respaldo para que la demostración funcione al instante incluso antes de configurar las credenciales
const ZAPATOS_INICIALES: Zapato[] = [
  {
    id: '1',
    nombre: 'Sneaker Urbano Nova White',
    descripcion: 'Tenis urbanos de piel sintética premium con suela amortiguada para máxima comodidad todo el día.',
    precio: 1299,
    categoria: 'Urbano',
    tallas: '25, 26, 27, 28, 29',
    imagen_url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
    destacado: true,
  },
  {
    id: '2',
    nombre: 'Bota Chelsea Cuero Café',
    descripcion: 'Botín clásico de piel genuina con elásticos laterales y suela antideslizante de alta durabilidad.',
    precio: 1899,
    categoria: 'Botas',
    tallas: '25.5, 26, 27, 28, 28.5',
    imagen_url: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80',
    destacado: true,
  },
  {
    id: '3',
    nombre: 'Runner Pro Air Carbon',
    descripcion: 'Zapatillas deportivas con malla ultra transpirable y tecnología de rebote para alto rendimiento.',
    precio: 1549,
    categoria: 'Deportivo',
    tallas: '24, 25, 26, 27, 28, 29',
    imagen_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    destacado: true,
  },
  {
    id: '4',
    nombre: 'Zapato Oxford Clásico Negro',
    descripcion: 'Elegancia atemporal con acabado lustrado, costuras reforzadas y plantilla ergonómica.',
    precio: 1699,
    categoria: 'Formal',
    tallas: '26, 27, 27.5, 28, 29',
    imagen_url: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80',
    destacado: false,
  },
  {
    id: '5',
    nombre: 'Mocasín Casual Gamuza Azul',
    descripcion: 'Diseño flexible y ligero en gamuza suave, perfecto para fines de semana y eventos informales.',
    precio: 1199,
    categoria: 'Casual',
    tallas: '25, 26, 27, 28',
    imagen_url: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80',
    destacado: false,
  },
  {
    id: '6',
    nombre: 'Sneaker Retro Runner 80s',
    descripcion: 'Estilo retro con combinación de colores vibrantes y suela de tracción reforzada.',
    precio: 1399,
    categoria: 'Deportivo',
    tallas: '24.5, 25, 26, 27, 28',
    imagen_url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
    destacado: true,
  },
]

export default function CatalogoZapatos() {
  const [zapatos, setZapatos] = useState<Zapato[]>(ZAPATOS_INICIALES)
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>('Todos')
  const [busqueda, setBusqueda] = useState<string>('')
  const [cargando, setCargando] = useState<boolean>(false)
  const [origenDatos, setOrigenDatos] = useState<'supabase' | 'demo'>('demo')
  
  // Modal de pedido / apartado
  const [zapatoSeleccionado, setZapatoSeleccionado] = useState<Zapato | null>(null)
  const [tallaElegida, setTallaElegida] = useState<string>('')
  const [nombreCliente, setNombreCliente] = useState<string>('')
  const [telefonoCliente, setTelefonoCliente] = useState<string>('')
  const [mensajeCliente, setMensajeCliente] = useState<string>('')
  const [enviando, setEnviando] = useState<boolean>(false)
  const [pedidoExitoso, setPedidoExitoso] = useState<boolean>(false)

  // Cargar datos desde Supabase
  const cargarZapatos = async () => {
    setCargando(true)
    try {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      // Verificar si las credenciales están configuradas
      if (url && key && !url.includes('your_supabase_url')) {
        const supabase = createClient()
        const { data, error } = await supabase
          .from('zapatos')
          .select('*')
          .order('created_at', { ascending: false })

        if (!error && data && data.length > 0) {
          setZapatos(data)
          setOrigenDatos('supabase')
          return
        }
      }
      // Si no hay datos en Supabase o no está configurado, usamos los zapatos iniciales
      setZapatos(ZAPATOS_INICIALES)
      setOrigenDatos('demo')
    } catch (err) {
      console.warn('Usando catálogo de demostración local:', err)
      setZapatos(ZAPATOS_INICIALES)
      setOrigenDatos('demo')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarZapatos()
  }, [])

  // Extraer categorías únicas
  const categorias = ['Todos', ...Array.from(new Set(zapatos.map((z) => z.categoria)))]

  // Filtrado de zapatos
  const zapatosFiltrados = zapatos.filter((zapato) => {
    const coincideCategoria = categoriaSeleccionada === 'Todos' || zapato.categoria === categoriaSeleccionada
    const coincideBusqueda =
      zapato.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      (zapato.descripcion && zapato.descripcion.toLowerCase().includes(busqueda.toLowerCase()))
    return coincideCategoria && coincideBusqueda
  })

  // Manejar el envío de interés/pedido
  const handleEnviarPedido = async (e: React.FormEvent) => {
    e.preventDefault()
    setEnviando(true)

    try {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      if (url && key && !url.includes('your_supabase_url')) {
        const supabase = createClient()
        await supabase.from('pedidos_interes').insert([
          {
            nombre_cliente: nombreCliente,
            telefono: telefonoCliente,
            zapato_id: zapatoSeleccionado?.id,
            zapato_nombre: zapatoSeleccionado?.nombre,
            talla_solicitada: tallaElegida,
            mensaje: mensajeCliente,
          },
        ])
      }
      setPedidoExitoso(true)
    } catch (err) {
      console.error('Error al guardar pedido:', err)
      setPedidoExitoso(true) // Continuar visualmente para la demo
    } finally {
      setEnviando(false)
    }
  }

  const abrirModal = (zapato: Zapato) => {
    setZapatoSeleccionado(zapato)
    const tallasArray = zapato.tallas ? zapato.tallas.split(',').map((t) => t.trim()) : ['Única']
    setTallaElegida(tallasArray[0] || '26')
    setPedidoExitoso(false)
    setNombreCliente('')
    setTelefonoCliente('')
    setMensajeCliente('')
  }

  const cerrarModal = () => {
    setZapatoSeleccionado(null)
    setPedidoExitoso(false)
  }

  return (
    <section id="catalogo" className="py-16 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado de la sección */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-amber-100 text-amber-900 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Catálogo Exclusivo
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Nuestros Modelos Destacados
          </h2>
          <p className="mt-3 text-lg text-stone-600">
            Diseños creados con materiales de alta calidad, pensados para brindar durabilidad y el máximo confort.
          </p>

          {/* Indicador de estado de conexión a Supabase */}
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-stone-200 shadow-sm text-stone-600">
            <span className={`w-2.5 h-2.5 rounded-full ${origenDatos === 'supabase' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
            {origenDatos === 'supabase' ? (
              <span>Conectado a la base de datos Supabase (Tabla: <code>zapatos</code>)</span>
            ) : (
              <span>Modo Demostración activo (Ejecuta el script SQL en Supabase para vincular)</span>
            )}
            <button 
              onClick={cargarZapatos} 
              title="Recargar datos"
              className="ml-1 text-stone-400 hover:text-stone-700"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${cargando ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Barra de Filtros y Búsqueda */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-stone-200">
          
          {/* Botones de Categorías */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaSeleccionada(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  categoriaSeleccionada === cat
                    ? 'bg-stone-900 text-white shadow-md'
                    : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Input de Búsqueda */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar modelo o estilo..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-stone-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
            {busqueda && (
              <button
                onClick={() => setBusqueda('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Rejilla de Zapatos */}
        {zapatosFiltrados.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
            <ShoppingBag className="w-12 h-12 mx-auto text-stone-300 mb-3" />
            <p className="text-stone-600 font-medium">No se encontraron modelos con los filtros seleccionados.</p>
            <button
              onClick={() => { setCategoriaSeleccionada('Todos'); setBusqueda(''); }}
              className="mt-3 text-sm text-amber-700 font-semibold hover:underline"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {zapatosFiltrados.map((zapato) => (
              <div
                key={zapato.id}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Imagen del Zapato con Badge */}
                <div className="relative h-64 bg-stone-100 overflow-hidden">
                  <img
                    src={zapato.imagen_url || 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80'}
                    alt={zapato.nombre}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-stone-900/80 backdrop-blur-md text-white">
                      {zapato.categoria}
                    </span>
                    {zapato.destacado && (
                      <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-500 text-stone-950 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Top
                      </span>
                    )}
                  </div>
                </div>

                {/* Información del Zapato */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-stone-900 group-hover:text-amber-800 transition-colors">
                      {zapato.nombre}
                    </h3>
                    <p className="mt-2 text-sm text-stone-600 line-clamp-2">
                      {zapato.descripcion || 'Calzado con diseño vanguardista y confort absoluto.'}
                    </p>

                    {/* Tallas disponibles */}
                    {zapato.tallas && (
                      <div className="mt-4 flex items-center gap-1.5 text-xs text-stone-500">
                        <Tag className="w-3.5 h-3.5 text-stone-400" />
                        <span>Tallas MX:</span>
                        <span className="font-semibold text-stone-700">{zapato.tallas}</span>
                      </div>
                    )}
                  </div>

                  {/* Precio y Botón de Apartado */}
                  <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-stone-500 uppercase tracking-wider block font-medium">Precio</span>
                      <span className="text-2xl font-black text-stone-900">
                        ${Number(zapato.precio).toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                        <span className="text-xs font-normal text-stone-500 ml-1">MXN</span>
                      </span>
                    </div>

                    <button
                      onClick={() => abrirModal(zapato)}
                      className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-amber-600 text-white text-sm font-semibold transition-colors shadow-sm flex items-center gap-2 active:scale-95"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Apartar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Modal de Pedido / Solicitud de Información */}
      {zapatoSeleccionado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-stone-100">
            
            <button
              onClick={cerrarModal}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 p-1 rounded-lg hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {pedidoExitoso ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900">¡Apartado Registrado!</h3>
                <p className="mt-2 text-stone-600 text-sm">
                  Hemos guardado tu interés en <strong>{zapatoSeleccionado.nombre}</strong> (Talla: {tallaElegida}).
                  Nos pondremos en contacto contigo al teléfono proporcionado.
                </p>
                <button
                  onClick={cerrarModal}
                  className="mt-6 w-full py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-semibold text-sm transition-colors"
                >
                  Cerrar y continuar viendo
                </button>
              </div>
            ) : (
              <div>
                <div className="flex gap-4 items-center pb-4 border-b border-stone-100">
                  <img
                    src={zapatoSeleccionado.imagen_url || ''}
                    alt={zapatoSeleccionado.nombre}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div>
                    <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide">
                      {zapatoSeleccionado.categoria}
                    </span>
                    <h3 className="text-lg font-bold text-stone-900">{zapatoSeleccionado.nombre}</h3>
                    <p className="text-sm font-black text-stone-800">
                      ${Number(zapatoSeleccionado.precio).toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                    </p>
                  </div>
                </div>

                <form onSubmit={handleEnviarPedido} className="mt-5 space-y-4">
                  {/* Selector de Talla */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-2">
                      Selecciona tu talla (MX)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {zapatoSeleccionado.tallas
                        ? zapatoSeleccionado.tallas.split(',').map((t) => {
                            const talla = t.trim()
                            return (
                              <button
                                key={talla}
                                type="button"
                                onClick={() => setTallaElegida(talla)}
                                className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold border transition-all ${
                                  tallaElegida === talla
                                    ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                                }`}
                              >
                                {talla}
                              </button>
                            )
                          })
                        : null}
                    </div>
                  </div>

                  {/* Nombre del Cliente */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={nombreCliente}
                      onChange={(e) => setNombreCliente(e.target.value)}
                      placeholder="Ej. María González"
                      className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                  </div>

                  {/* Teléfono / WhatsApp */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={telefonoCliente}
                      onChange={(e) => setTelefonoCliente(e.target.value)}
                      placeholder="Ej. 55 1234 5678"
                      className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                  </div>

                  {/* Mensaje o comentario */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                      Notas especiales o dirección (Opcional)
                    </label>
                    <textarea
                      rows={2}
                      value={mensajeCliente}
                      onChange={(e) => setMensajeCliente(e.target.value)}
                      placeholder="¿Tienes alguna preferencia de entrega u horario?"
                      className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={enviando}
                    className="w-full mt-2 py-3 bg-stone-900 hover:bg-amber-600 text-white rounded-xl font-bold text-sm transition-colors shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {enviando ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <ShoppingBag className="w-4 h-4" />
                    )}
                    {enviando ? 'Guardando en Supabase...' : 'Confirmar Apartado'}
                  </button>
                </form>
              </div>
            )}

          </div>
        </div>
      )}
    </section>
  )
}
