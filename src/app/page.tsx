import { SITIO } from '../config/sitio'
import CatalogoZapatos from '../components/CatalogoZapatos'
import {
  Sparkles,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Star,
} from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col font-sans">
      
      {/* 1. Barra superior de anuncios */}
      <div className="bg-stone-950 text-amber-300 text-xs py-2 px-4 text-center font-medium tracking-wide">
        ✨ <strong>PROMOCIÓN DE APERTURA:</strong> Envío gratis a todo México en compras superiores a $999 MXN
      </div>

      {/* 2. Navegación Principal */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-stone-900 text-white flex items-center justify-center font-black text-lg shadow-sm">
              P
            </span>
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-stone-900">
                PASO FIRME
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                Calzado & Estilo
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
            <a href="#inicio" className="hover:text-stone-900 transition-colors">
              Inicio
            </a>
            <a href="#catalogo" className="hover:text-stone-900 transition-colors">
              Catálogo
            </a>
            <a href="#beneficios" className="hover:text-stone-900 transition-colors">
              Beneficios
            </a>
            <a href="#calidad" className="hover:text-stone-900 transition-colors">
              Calidad
            </a>
            <a href="#contacto" className="hover:text-stone-900 transition-colors">
              Contacto
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#catalogo"
              className="px-4 py-2 rounded-xl bg-stone-900 text-white text-xs sm:text-sm font-bold hover:bg-amber-600 transition-colors shadow-sm"
            >
              Ver Catálogo
            </a>
          </div>
        </div>
      </header>

      {/* 3. Sección Hero */}
      <section id="inicio" className="relative overflow-hidden bg-gradient-to-b from-white via-stone-50 to-stone-100 py-16 sm:py-24 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Texto y Llamado a la acción */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-stone-900 text-amber-300 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                Nueva Colección 2026
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-stone-950 tracking-tight leading-tight">
                Camina con <span className="text-amber-700">Estilo</span>, Confort y Máxima Calidad.
              </h1>

              <p className="text-lg text-stone-600 max-w-2xl mx-auto lg:mx-0">
                {SITIO.descripcion}
              </p>

              {/* Botones de acción */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href="#catalogo"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-stone-900 text-white font-bold text-sm hover:bg-amber-600 transition-all shadow-lg hover:shadow-xl text-center flex items-center justify-center gap-2 group"
                >
                  Explorar Modelos
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href="#contacto"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-stone-800 border border-stone-300 font-bold text-sm hover:bg-stone-100 transition-colors text-center"
                >
                  Atención por WhatsApp
                </a>
              </div>

              {/* Prueba Social / Métricas */}
              <div className="pt-6 border-t border-stone-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-8 text-stone-600 text-xs sm:text-sm">
                <div className="flex items-center gap-1.5">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="font-bold text-stone-900">4.9/5</span> (Más de 1,200 reseñas)
                </div>
                <div className="font-medium">
                  👟 <strong>+3,500</strong> pares entregados
                </div>
              </div>
            </div>

            {/* Imagen Principal Hero */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-stone-200">
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80"
                    alt="Zapato destacado Paso Firme"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Tarjeta flotante con descuento */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-stone-100 hidden sm:flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-black text-lg">
                    20%
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-stone-400 block">Descuento</span>
                    <span className="text-sm font-bold text-stone-900">En tu primera compra</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Sección de Beneficios */}
      <section id="beneficios" className="py-12 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-50/50">
              <div className="p-3 rounded-xl bg-amber-100 text-amber-800">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-stone-900 text-sm">Envío Rápido y Seguro</h4>
                <p className="text-xs text-stone-600 mt-1">Entregas de 2 a 4 días hábiles en toda la república.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-50/50">
              <div className="p-3 rounded-xl bg-amber-100 text-amber-800">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-stone-900 text-sm">Piel y Materiales Premium</h4>
                <p className="text-xs text-stone-600 mt-1">Calidad garantizada y acabados de alta resistencia.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-50/50">
              <div className="p-3 rounded-xl bg-amber-100 text-amber-800">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-stone-900 text-sm">Cambio de Talla Gratis</h4>
                <p className="text-xs text-stone-600 mt-1">¿No te quedó? Te lo cambiamos sin costo adicional.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-50/50">
              <div className="p-3 rounded-xl bg-amber-100 text-amber-800">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-stone-900 text-sm">Atención Personalizada</h4>
                <p className="text-xs text-stone-600 mt-1">Asesoría directa para elegir tu calzado ideal.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Catálogo de Zapatos dinámico desde Supabase */}
      <CatalogoZapatos />

      {/* 6. Sección de Calidad y Compromiso */}
      <section id="calidad" className="py-16 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-stone-200">
              <img
                src="https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=800&q=80"
                alt="Elaboración de calzado artesanal"
                className="w-full h-80 object-cover"
              />
            </div>
            <div className="space-y-4">
              <span className="text-xs font-bold tracking-wider uppercase text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Tradición y Diseño
              </span>
              <h2 className="text-3xl font-extrabold text-stone-900">
                Calzado pensado para tu día a día
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                En <strong>Paso Firme</strong> combinamos técnicas artesanales con tecnología moderna de amortiguación. Cada zapato pasa por un estricto control de calidad para garantizar su durabilidad, ligereza y flexibilidad.
              </p>
              <ul className="space-y-2 pt-2 text-sm text-stone-700 font-medium">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-600" /> Plantillas transpirables y ergonómicas.
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-600" /> Suelas de alta tracción y resistencia al desgaste.
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-600" /> Variedad de tallas estándar para México.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Sección de Contacto */}
      <section id="contacto" className="py-16 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-3xl font-extrabold text-amber-400">¿Tienes dudas o buscas una talla especial?</h2>
            <p className="text-stone-300 text-sm">
              Escríbenos y nuestro equipo te responderá al instante para brindarte asesoría con tu compra.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-6 text-sm text-stone-300">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400" />
                <span>+52 (55) 1234-5678</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400" />
                <span>contacto@pasofirme.mx</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Ciudad de México, México</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Pie de Página */}
      <footer className="bg-stone-950 text-stone-400 text-xs py-8 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Paso Firme. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#inicio" className="hover:text-white transition-colors">Inicio</a>
            <a href="#catalogo" className="hover:text-white transition-colors">Catálogo</a>
            <a href="#contacto" className="hover:text-white transition-colors">Contacto</a>
          </div>
        </div>
      </footer>

    </div>
  )
}
