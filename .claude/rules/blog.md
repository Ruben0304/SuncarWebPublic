---
paths:
  - "astro-src/components/blog/**"
  - "astro-src/pages/blog/**"
  - "astro-src/lib/blog*.ts"
  - "components/blog/**"
  - "app/blog/**"
  - "doc/blog_api.md"
---

# Módulo: Blog

Listado y artículos de energía solar. El contenido viene del backend (`/api/blog/`). Referencia de
API: `doc/blog_api.md`.

## Archivos clave
- `astro-src/lib/blog.ts`: tipos, `CATEGORIAS_INFO`, `esCategoria`, `formatearFecha`, `minutosDeLectura`.
- `astro-src/lib/blogServer.ts`: `obtenerBlogs()` y `obtenerBlog(slug)`, caché 60 s y límite de 5 s.
- `astro-src/lib/blogMarkdown.ts`: Markdown → HTML (unified, GFM, saltos de línea).
- `astro-src/pages/blog/[slug].astro`: SSR. `Articulo.svelte` (con datos) y `ArticuloCliente.svelte` (sin ellos).

## Reglas de negocio y trampas
- El backend publica solo artículos en estado `publicado`.
- Resultado `no_existe` → 404. Resultado `null` (backend caído) → página genérica y la isla pide el artículo
  desde el navegador. No conviertas un fallo en 404: Google desindexaría el artículo.
- El HTML crudo del Markdown se muestra como texto y los enlaces con protocolos raros (`javascript:`) se
  vacían. No relajes esa limpieza.
- Para una categoría nueva, edita `Categoria` y `CATEGORIAS_INFO` en `blog.ts`.
