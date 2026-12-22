# CLAUDE.md

Web pública de SunCar (energía solar, Cuba): `suncarsrl.com`. Astro 7 + Svelte 5 + TypeScript,
servida con Express. Texto del sitio en español.

## Reglas de seguridad
- NUNCA hagas push a `main`. Con el Railway del jefe conectado, un push a `main` despliega. Solo
  se conecta durante un release. No empujes sin que te lo pidan.
- Antes de publicar, usa la skill `auditoria-produccion`.
- `.env*` está en `.gitignore`: solo local. No pegues tokens, claves ni contraseñas en el código
  ni en los `.md`.
- Sin `.env.local`, `lib/backend-url.ts` cae en `https://api.suncarsrl.com` (PRODUCCIÓN).
  En local define siempre `BACKEND_URL` y `NEXT_PUBLIC_BACKEND_URL=http://localhost:8000`.
- No instales `node_modules` en worktrees de documentación.

## Comandos
- `npm run dev:astro`: desarrollo del sitio real (puerto 4322).
- `npm run build` (= `astro build`) y `npm start` (`node server.mjs`: Express + Astro, brotli/gzip,
  cabeceras de seguridad, `/healthz`).
- `npm run smoke -- <url>`: pruebas de humo de un sitio ya corriendo (por defecto
  `http://localhost:4321`). Detecta islas con hijos estáticos y React en el navegador.
- `npm run dev`, `npm run build:next`, `npm run lint`: SOLO el sitio anterior en Next (`app/`).
  No es lo que se despliega.
- No hay pruebas unitarias. La comprobación es `build` + `smoke`.
- Node >= 22.23.4 (`engines`); `.node-version` fija 24 para Railway.

## Despliegue
- Producción: Railway (cuenta del jefe desde 2026-10-01). `railway.json`: `npm start`, health check
  `/healthz`. No hay CLI ni logs de producción desde aquí.
- `NEXT_PUBLIC_BACKEND_URL` debe existir en el *build*: `astro.config.mjs` la inlinea en el JS del
  navegador (`process.env.NEXT_PUBLIC_BACKEND_URL`). Si falta, avisa y usa el backend de producción.
- Backend: repo hermano `SunCarBackend`. Ver `../SunCarBackend/docs/DESARROLLO_LOCAL.md`.

## Arquitectura
- Todo lo que sirve el sitio sale de `astro-src/` (`srcDir`). Alias: `~/` = `astro-src/`,
  `@/` = raíz del repo.
- `app/`, `components/*.tsx`, `hooks/`, `styles/` de la raíz son el sitio anterior en Next/React.
  Solo se reutilizan los módulos de TypeScript puro: `lib/`, `services/`, `types/`. `styles/globals.css`
  sí lo carga `BaseLayout` (Tailwind).
- `app/api/*` NO lo sirve Astro. Astro solo expone `astro-src/pages/api/` (`contactos`,
  `contactos/provincia/[codigo]`, `ofertas/detalle-publico/[id]`, estadísticas de clientes públicas).
  Lo demás (chat, cotización, feria, galeriaweb…) solo existe en el sitio Next.
- Una página = `SiteLayout` + su contenido: HTML estático en `.astro` (preferido, cero JS) o una
  sola isla Svelte (`client:load` / `client:visible`). Opciones `nav`, `footer`, `chat`, `marca`.
- Un `.astro` NUNCA pasa hijos interactivos a una isla: llegan como `<astro-slot>` y no se hidratan.
- Estado con runas en `astro-src/lib/*.svelte.ts`. Iconos de `lucide-svelte`.
- No importes `zustand`, `@/hooks`, `@/components` ni `app/` desde `astro-src`: arrastran React.
- Imágenes por `/_image`: `optimizedImage` e `imageSrcset` de `@/lib/image`. Dominios permitidos:
  `s3.suncarsrl.com` y `*.supabase.co`.
- Páginas con datos del backend son SSR con `memo` de `@/lib/memo` (caché con TTL y deduplicación).
  El middleware cachea HTML 60 s y `/_image` en memoria (no en dev).

## Convenciones y trampas
- Código y comentarios en español. Commits en español, estilo `feat(tienda): …`, `fix(ofertas): …`.
- Backend: usa `getBackendUrl()` en servidor. En el navegador se lee `process.env.NEXT_PUBLIC_BACKEND_URL`.
- Un fallo del backend no debe romper la página: devuelve `null` y deja que la isla reintente.
- Para rutas /api proxy nuevas usa `astro-src/server/proxy.ts` (`pedirBackend`, `json`, `fallo`):
  timeout, JSON, `no-store`, errores genéricos.
- `lib/catalogo-en-revision.ts`: `CATALOGO_EN_REVISION = true` oculta `/ofertas` y `/productos`
  (aviso, sin sitemap). La portada y `/tienda` siguen. Para publicar de nuevo, ponla en `false`.
- Paleta (fuente: `tailwind.config.ts`): Emerald Circuit `#012928` (`primary`), Volt Green `#AFEB17`,
  Solar Radiance `#F2C300`, Midnight `#0A052D`, fondo `#F2F2EF`.
  Degradado `from-[#AFEB17] to-[#F2C300]`: texto encima en `#012928`. Nunca como `bg-clip-text` sobre
  claro (contraste 1.4–1.7:1): ponlo detrás del texto con `box-decoration-clone`.
- La paleta antigua azul/naranja (`#0F2B66`, `#F26729`, `#FDB813`) está obsoleta. No la reintroduzcas.
- El carrito guarda en `localStorage` la clave `suncar-cart-storage-v2` con el JSON de zustand.
  No cambies ese formato: rompe los carritos guardados.
- La CSP vive en `server.mjs`. Un dominio externo nuevo (scripts, imágenes de API, mapas) hay que
  añadirlo ahí.
- Los `.md` de `doc/` son referencias de API del backend y planes viejos. No los edites sin motivo.

## Módulos
Las reglas se cargan solas al tocar archivos que coinciden con sus `paths`.

| Módulo | Regla | Qué cubre |
|--------|-------|-----------|
| Sitio Astro | `.claude/rules/astro-sitio.md` | Layouts, islas, servidor Express, middleware, proxy, smoke |
| Tienda y Depot | `.claude/rules/tienda-depot.md` | `/tienda`, `/productos`, carrito, stock de Suncar Depot, catálogo en revisión |
| Ofertas y kits | `.claude/rules/ofertas.md` | `/ofertas`, "armar mi kit", recomendador con IA, fotos de equipos |
| Blog | `.claude/rules/blog.md` | Listado y artículos, Markdown a HTML, categorías |
| Calculadora y cotización | `.claude/rules/calculadora-cotizacion.md` | Dimensionamiento solar, `/calculadora`, `/cotizacion`, servicios de cálculo |
| Portada y contacto | `.claude/rules/portada-contacto.md` | Portada, contacto por provincia, mapas, galería, estadísticas públicas |
| Invitaciones y tarjetas | `.claude/rules/invitaciones-tarjetas.md` | `/invitaciones`, tarjeta personal `/tarjeta/[slug]` |
| Sitio anterior (Next) | `.claude/rules/next-heredado.md` | `app/`, React de la raíz, feria, chat, rutas `app/api` |
