---
paths:
  - "astro-src/components/home/**"
  - "astro-src/components/contacto/**"
  - "astro-src/components/galeria/**"
  - "astro-src/components/testimonios/**"
  - "astro-src/pages/index.astro"
  - "astro-src/pages/{contacto,galeria,servicios,sobre-nosotros,testimonios,webinfo,privacidad,terminos-condiciones,solar-survivor}/**"
  - "astro-src/pages/api/{contactos,clientes}*/**"
  - "astro-src/pages/api/contactos.ts"
  - "astro-src/lib/{contacto,googleMaps}*"
  - "lib/contacto.ts"
  - "lib/google-maps/**"
  - "hooks/useContacto.ts"
  - "app/api/{contactos,galeriaweb,clientes}/**"
  - "doc/galeriaweb_api.md"
---

# Módulo: Portada, contacto y páginas informativas

Portada, contacto por provincia, mapas, galería, testimonios y páginas legales.

## Archivos clave
- `lib/contacto.ts`: fuente única de teléfono, correo y dirección (`obtenerContacto`, `CONTACTO_FALLBACK`).
- `astro-src/lib/contacto.svelte.ts`: `pedirContacto(provincia)`, una petición por provincia y por carga.
- `astro-src/pages/api/contactos.ts` y `contactos/provincia/[codigo].ts`: proxys al backend.
- `astro-src/pages/api/clientes/estadisticas/kw-equipos-por-municipio-publico.ts`: alimenta el mapa
  de apagones. El backend solo acepta CORS del dominio real, por eso va por esta ruta.
- `astro-src/components/home/`: secciones de la portada (`Hero`, `Kits`, `Oficinas`, `Depot.astro`…).
- `doc/galeriaweb_api.md`: galería (carpetas `instalaciones_exterior`, `instalaciones_interior`, `nosotros`).

## Reglas de negocio y trampas
- Nunca escribas a mano teléfono, correo ni dirección: salen de `lib/contacto.ts`. Hubo nueve copias
  y quedaron desfasadas.
- El código de provincia se valida (la ruta responde 400 a códigos raros). El filtro de municipio
  usa una lista blanca de caracteres.
- Estas rutas /api: JSON, `no-store`, errores genéricos y timeout (usa `server/proxy.ts`).
- La portada conserva sus secciones aunque `CATALOGO_EN_REVISION` esté activo.
- Mapas: la clave de Google Maps está restringida por referente a `suncarsrl.com`. No funciona en local.
- `/webinfo` está prerenderizada (`prerender = true`): no la conviertas en SSR sin motivo.
