---
paths:
  - "astro-src/components/tienda/**"
  - "astro-src/components/home/Depot.astro"
  - "astro-src/pages/tienda/**"
  - "astro-src/pages/productos/**"
  - "astro-src/pages/sitemap-productos.xml.ts"
  - "astro-src/lib/{cart,carrito-ui}*"
  - "lib/tienda/**"
  - "lib/catalogo-en-revision.ts"
  - "types/tienda.ts"
  - "hooks/{useCart,useCatalogoWeb,useCompradosJuntos,useProvinciaTienda}.ts"
  - "app/api/productos/**"
  - "**/*depot*"
  - "components/tienda/**"
  - "lib/poster-casa.ts"
---

# Módulo: Tienda y Suncar Depot

`/tienda` es la tienda física Suncar Depot (stock real, mapa, horario). `/productos` es el catálogo
online por provincia. Casa solar interactiva, carrito y "comprados juntos".

## Archivos clave
- `lib/tienda/stock-depot.ts`: `obtenerStockDepot()` pide `/api/productos/stock-tienda`, caché 60 s.
  Si falla devuelve vacío y la página sale sin lista.
- `lib/tienda/depot.ts`: coordenadas, horario y enlace "cómo llegar" de Suncar Depot.
- `lib/tienda/catalogo-publico-server.ts`: catálogo web en servidor (páginas de 200, máx. 10, caché 60 s).
- `lib/tienda/url-producto.ts`: URL de la ficha de producto.
- `astro-src/components/tienda/`: `Tienda.svelte`, `StockDepot.svelte`, `MapaDepot.svelte`,
  `catalogo.svelte.ts`, `provincia.svelte.ts`, `compradosJuntos.svelte.ts`, `marca.ts`.
- `astro-src/lib/cart.svelte.ts`: carrito. `types/tienda.ts`: tipos.

## Reglas de negocio y trampas
- `CATALOGO_EN_REVISION` (`lib/catalogo-en-revision.ts`) está en `true` desde 2026-12-14: `/productos`
  y `/ofertas` muestran aviso, sus fichas redirigen y los sitemaps salen vacíos. `/tienda` y la portada
  no cambian. Antes de añadir una ruta del catálogo online, respeta esa bandera.
- No hay endpoint de detalle por producto: la ficha trae el catálogo completo y busca el id.
- Claves de `localStorage` que NO se pueden cambiar: `suncar-cart-storage-v2`
  (`{"state":{"items":[…]},"version":0}`) y `suncar-provincia-tienda` (`{"state":{"provincia":"03"},"version":0}`).
  Imitan el formato de zustand para no perder carritos ya guardados.
- Provincia por defecto `"03"` (La Habana): la única con oferta al arrancar.
- Distintivo de marca (`marca.ts`): SUNCAR en verde oscuro `#012928`, Felicity Solar en naranja.
- Precio `null` en un artículo del Depot = sin precio cargado; no lo muestres como 0.
- Las zonas de `/tienda` se navegan por hash (`#inversor`, `#bateria`…). No son páginas del sitemap.

## Endpoints / pantallas (solo los no obvios)
- `/api/productos/catalogo-web` (backend): lo consumen el navegador y `catalogo-publico-server.ts`.
  La copia en `app/api/productos/` es del sitio Next; Astro no la sirve.
