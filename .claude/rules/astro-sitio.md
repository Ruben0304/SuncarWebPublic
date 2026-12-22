---
paths:
  - "astro-src/layouts/**"
  - "astro-src/middleware.ts"
  - "astro-src/server/**"
  - "astro-src/components/chrome/**"
  - "astro-src/components/ui/**"
  - "astro-src/lib/{toast,imagenes,markdown,portal,googleMaps}*"
  - "server.mjs"
  - "astro.config.mjs"
  - "railway.json"
  - "scripts/smoke.mjs"
  - "lib/{image,memo,backend-url}.ts"
---

# Módulo: Sitio Astro

Armazón del sitio: layouts, servidor Express, middleware, proxy al backend y pruebas de humo.

## Archivos clave
- `astro-src/layouts/BaseLayout.astro`: `<head>`, SEO, JSON-LD, fuentes y `styles/globals.css`.
- `astro-src/layouts/SiteLayout.astro`: BaseLayout + cargador, menú, WhatsApp flotante, `Toaster`, pie.
  Props: `nav`, `footer`, `chat`, `marca` (`suncar` | `ventas`).
- `server.mjs`: Express + Astro en modo `middleware`. Cabeceras de seguridad y CSP, brotli/gzip,
  estáticos (`/_astro/*` inmutable 1 año, resto 1 día), páginas prerenderizadas, `/healthz`.
- `astro-src/middleware.ts`: caché en memoria. HTML 60 s (máx. 200 entradas) y `/_image` (tope 96 MB).
  No actúa en dev ni en `/api/*` ni en métodos distintos de GET.
- `astro-src/server/proxy.ts`: `pedirBackend`, `json`, `fallo`, `errorDelBackend`, `seguro`.
- `lib/memo.ts`: caché con TTL y deduplicación. No guarda `null`/`undefined`: un fallo se reintenta.
- `lib/backend-url.ts`: `getBackendUrl()`. Ignora URLs que apunten a la propia web.
- `scripts/smoke.mjs`: rutas, SEO, cabeceras, compresión, caché, `/_image` y `/api`.

## Reglas de negocio y trampas
- Las páginas prerenderizadas (`export const prerender = true`) las sirve Express desde
  `dist/client/<ruta>/index.html`, sin pasar por el middleware de Astro.
- Cabeceras de seguridad y CSP van en `server.mjs`, no en el middleware.
- Los hooks de cliente leen `process.env.NEXT_PUBLIC_BACKEND_URL`. Vite lo define en
  `astro.config.mjs` (`vite.define`). Variable nueva de navegador: añádela ahí.
- Ejecuta `npm run build` y `npm run smoke -- <url>` tras tocar layouts, islas o `server.mjs`.
- Un `.astro` no pasa hijos interactivos a una isla (`<astro-slot>` no se hidrata).
