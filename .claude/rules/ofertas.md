---
paths:
  - "astro-src/components/ofertas/**"
  - "astro-src/pages/ofertas/**"
  - "astro-src/pages/sitemap-ofertas.xml.ts"
  - "astro-src/pages/api/ofertas/**"
  - "lib/ofertas/**"
  - "types/ofertas.ts"
  - "services/api/recomendadorService.ts"
  - "hooks/useOfertasBrands.ts"
  - "app/api/ofertas/**"
  - "components/ofertas/**"
  - "public/equipos/**"
---

# Módulo: Ofertas y kits

Kits solares publicados (`/ofertas`), "Armar mi kit" (inversor → batería → paneles), "Elegir con IA"
y "Ver cómo quedaría". Referencias vivas de API: `doc/ofertas.md`, `doc/recomendador_ofertas.md`.

## Archivos clave
- `lib/ofertas/ofertas-publicas-server.ts`: kits y detalle en servidor (caché 60 s con `memo`).
  `obtenerOfertaPublica` acepta el número público (`OF-AAAAMMDD-NNN`) o el id de Mongo.
- `lib/ofertas/configurador.ts`: árbol de combinaciones. Solo salen kits ya publicados.
- `lib/ofertas/fotos-equipos.ts`: fotos recortadas en `public/equipos` y alto real en metros.
- `lib/ofertas/{instalacion,elementos-kit,ofertas-publicas}.ts`: mapeo, categorías, precios.
- `astro-src/components/ofertas/`: `OfertasContent.svelte`, `ArmarKit.svelte`, `ElegirConIA.svelte`,
  `estadoArmarKit.svelte.ts`, `ofertas.svelte.ts`.
- `services/api/recomendadorService.ts`: llama a `/api/ofertas/recomendador` del backend.
- `astro-src/pages/api/ofertas/detalle-publico/[id].ts`: detalle público para el navegador.

## Reglas de negocio y trampas
- `CATALOGO_EN_REVISION = true`: `/ofertas` muestra aviso y las fichas redirigen. Ver `tienda-depot.md`.
- "Armar mi kit" no calcula ni inventa nada: una combinación sin kit publicado se muestra apagada.
- Ids de detalle: valida contra patrón seguro (la ruta responde 400 a ids raros, 404 si no existe).
  `npm run smoke` lo comprueba.
- Equipo sin foto recortada: se usa la foto del catálogo (commit 2026-11-24).
- Inversores 3 y 5 kW (códigos 10005 y 10006) y baterías Felicity usan renders oficiales; no los sustituyas.
