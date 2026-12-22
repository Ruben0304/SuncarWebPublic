---
paths:
  - "app/**"
  - "components/*.tsx"
  - "components/{blog,landing-sections,maps,ofertas}/**"
  - "hooks/**"
  - "styles/**"
  - "lib/feria/**"
  - "next.config.mjs"
  - "tailwind.config.ts"
  - "start-standalone.sh"
  - "doc/*FERIA*.md"
  - "components/ui/**"
  - "lib/christmas-utils.ts"
  - "lib/clientStorage.ts"
---

# Módulo: Sitio anterior (Next.js / React)

`app/`, `components/` y `hooks/` de la raíz son el sitio anterior en Next 16 + React 19. Ya no se
despliega: Railway ejecuta `npm start` (Astro). Aún compila con `npm run build:next`.

## Archivos clave
- `app/layout.tsx`, `app/page.tsx` y una carpeta por ruta. `app/api/*`: proxys del sitio Next.
- `lib/feria/` y `app/feria`: herramienta del stand de Varadero (28–30 agosto 2026), con modo sin
  conexión. Plan en `doc/PLAN_FERIA_VARADERO.md` y `doc/PRUEBA_FERIA.md`. Solo existe en Next.
- `tailwind.config.ts`: fuente de la paleta de marca (ver `CLAUDE.md`). `styles/globals.css` lo usa también Astro.

## Reglas de negocio y trampas
- Un cambio visible aquí NO llega al sitio publicado. Si la pantalla existe en `astro-src/`, cámbiala allí.
- Las rutas `app/api/*` no las sirve Astro. Si el sitio Astro necesita una, crea su equivalente en
  `astro-src/pages/api/` (con `server/proxy.ts`).
- Solo `lib/`, `services/` y `types/` se comparten con Astro. No añadas ahí imports de React ni
  `server-only`: rompen el build de Vite (por eso existe `astro-src/server/google-maps-key.ts`).
- No hay `pnpm-lock.yaml`: usa npm (`package-lock.json`).
