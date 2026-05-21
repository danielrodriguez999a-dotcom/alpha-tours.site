# Alpha Tours — Sitio web

Sitio web premium multilingüe (ES / EN / PT) para Alpha Tours Bogotá S.A.S.
Construido con Next.js 14 (App Router), Tailwind CSS y Framer Motion.

## Stack

- **Next.js 14** — App Router, renderizado estático, optimización de imágenes (`next/image`)
- **Tailwind CSS** — diseño responsive, mobile-first
- **Framer Motion** — animaciones y scroll cinematográfico
- **i18n nativo** — enrutamiento por idioma (`/es`, `/en`, `/pt`) con diccionarios JSON,
  sin dependencias externas de internacionalización

## Estructura

```
public/
  images/tours/      Fotografías del catálogo 2026
  images/hero/       Imagen del hero
  catalogs/          Catálogos PDF + portadas
  logo.png           Logo oficial Alpha Tours
messages/            Traducciones de interfaz (es / en / pt)
src/
  app/[locale]/      Páginas: home, destinos, experiencias, catálogos, about, contacto
  components/        Componentes reutilizables
  data/              Catálogo de tours y configuración de marca
  i18n/              Configuración multilenguaje
```

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir http://localhost:3000

## Build de producción

```bash
npm run build
npm start
```

## Deploy en Vercel

1. Subir este proyecto a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com) → **Add New Project** → importar el repositorio.
3. Vercel detecta Next.js automáticamente. No requiere variables de entorno.
4. Pulsar **Deploy**. El sitio queda publicado.

No hay backend ni base de datos: todas las consultas se canalizan al WhatsApp
del concierge (`https://wa.me/573115038476`).

## Editar contenido

- **Datos de contacto, WhatsApp, redes** — `src/data/site.js`
- **Tours, destinos y precios** — `src/data/tours.js`
- **Textos de interfaz** — `messages/es.json`, `en.json`, `pt.json`
- **Catálogos PDF** — reemplazar archivos en `public/catalogs/`

## Notas

- Rutas por idioma: `/es`, `/en`, `/pt`. La raíz `/` redirige automáticamente
  según el idioma del navegador (middleware nativo, `src/middleware.js`).
- Los testimonios de la página de inicio (`messages/*.json` → `testimonials`)
  son de muestra: reemplazar por reseñas verificadas de huéspedes reales.
- Verificar el usuario de Instagram en `src/data/site.js` (`instagram`).
