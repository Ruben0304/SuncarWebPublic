# AGENTS.md

Web pública de SunCar (Astro 7 + Svelte 5, servida con Express). La fuente de la documentación es
`CLAUDE.md` y `.claude/rules/*.md`. Léelos; este archivo solo resume lo crítico.

## Reglas críticas
- NUNCA hagas push a `main`: con el Railway del jefe conectado, despliega a producción.
- `.env*` es solo local y no se sube. No escribas tokens, claves ni contraseñas en el código ni en `.md`.
- Sin `.env.local`, la web usa el backend de producción (`https://api.suncarsrl.com`). En local define
  `BACKEND_URL` y `NEXT_PUBLIC_BACKEND_URL=http://localhost:8000`.
- El sitio real vive en `astro-src/`. `app/`, `components/` y `hooks/` de la raíz son el sitio anterior
  en Next: no se despliegan.
- Comprueba con `npm run build` y `npm run smoke -- <url>` (no hay pruebas unitarias).

## Antes de tocar un módulo
Lee su regla en `.claude/rules/` (tabla `## Módulos` de `CLAUDE.md`): `astro-sitio`, `tienda-depot`,
`ofertas`, `blog`, `calculadora-cotizacion`, `portada-contacto`, `invitaciones-tarjetas`, `next-heredado`.

Código y commits en español. Sin symlinks.
