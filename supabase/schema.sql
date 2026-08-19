-- =========================================================
-- ESQUEMA DE BASE DE DATOS PARA LA ZAPATERÍA (PASO FIRME)
-- =========================================================

-- 1. Crear tabla de zapatos/productos
CREATE TABLE IF NOT EXISTS public.zapatos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  descripcion TEXT,
  precio NUMERIC(10, 2) NOT NULL,
  categoria TEXT NOT NULL,
  tallas TEXT DEFAULT '25, 26, 27, 28, 29',
  imagen_url TEXT,
  destacado BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Habilitar seguridad por filas (RLS) - Regla obligatoria
ALTER TABLE public.zapatos ENABLE ROW LEVEL SECURITY;

-- 3. Crear política para que cualquier visitante de la landing page pueda ver los zapatos
DROP POLICY IF EXISTS "Permitir lectura publica de zapatos" ON public.zapatos;
CREATE POLICY "Permitir lectura publica de zapatos" 
ON public.zapatos 
FOR SELECT 
USING (true);

-- 4. Insertar datos de ejemplo para la demostración
INSERT INTO public.zapatos (nombre, descripcion, precio, categoria, tallas, imagen_url, destacado)
VALUES
  (
    'Sneaker Urbano Nova White', 
    'Tenis urbanos de piel sintética premium con suela amortiguada para máxima comodidad todo el día.', 
    1299.00, 
    'Urbano', 
    '25, 26, 27, 28, 29', 
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
    true
  ),
  (
    'Bota Chelsea Cuero Café', 
    'Botín clásico de piel genuina con elásticos laterales y suela antideslizante de alta durabilidad.', 
    1899.00, 
    'Botas', 
    '25.5, 26, 27, 28, 28.5', 
    'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80',
    true
  ),
  (
    'Runner Pro Air Carbon', 
    'Zapatillas deportivas con malla ultra transpirable y tecnología de rebote para alto rendimiento.', 
    1549.00, 
    'Deportivo', 
    '24, 25, 26, 27, 28, 29', 
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    true
  ),
  (
    'Zapato Oxford Clásico Negro', 
    'Elegancia atemporal con acabado lustrado, costuras reforzadas y plantilla ergonómica.', 
    1699.00, 
    'Formal', 
    '26, 27, 27.5, 28, 29', 
    'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80',
    false
  ),
  (
    'Mocasín Casual Gamuza Azul', 
    'Diseño flexible y ligero en gamuza suave, perfecto para fines de semana y eventos informales.', 
    1199.00, 
    'Casual', 
    '25, 26, 27, 28', 
    'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80',
    false
  ),
  (
    'Sneaker Retro Runner 80s', 
    'Estilo retro con combinación de colores vibrantes y suela de tracción reforzada.', 
    1399.00, 
    'Deportivo', 
    '24.5, 25, 26, 27, 28', 
    'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
    true
  );

-- 5. Tabla opcional para capturar pedidos o solicitudes de contacto
CREATE TABLE IF NOT EXISTS public.pedidos_interes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre_cliente TEXT NOT NULL,
  telefono TEXT NOT NULL,
  zapato_id UUID REFERENCES public.zapatos(id) ON DELETE SET NULL,
  zapato_nombre TEXT,
  talla_solicitada TEXT,
  mensaje TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.pedidos_interes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Permitir crear pedidos a visitantes" ON public.pedidos_interes;
CREATE POLICY "Permitir crear pedidos a visitantes" 
ON public.pedidos_interes 
FOR INSERT 
WITH CHECK (true);
