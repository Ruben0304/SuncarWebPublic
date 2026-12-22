---
paths:
  - "astro-src/pages/invitaciones/**"
  - "astro-src/pages/tarjeta/**"
  - "astro-src/components/invitacion/**"
  - "astro-src/components/tarjeta/**"
  - "**/*invitacion*"
---

# Módulo: Invitaciones y tarjetas

Invitaciones digitales de eventos de la empresa y tarjeta de presentación personal de cada trabajador.

## Archivos clave
- `astro-src/components/invitacion/`: `Invitacion.astro` (base), `Consejo.astro`, `Escribe.astro`.
- `astro-src/pages/invitaciones/`: `index.astro`, `duo-7k3m.astro`, `consejo-x9m4.astro`.
- `astro-src/pages/tarjeta/[slug].astro` + `components/tarjeta/Tarjeta.svelte`.

## Reglas de negocio y trampas
- Las invitaciones se comparten por enlace: quedan FUERA del sitemap (filtro en `astro.config.mjs`).
  Las URLs con sufijo (`-x9m4`, `-7k3m`) no se deducen desde `/invitaciones`. No las enlaces desde páginas públicas.
- Una invitación nueva = página `.astro` con sufijo no adivinable.
- La tarjeta es de la persona: va con `noindex`, sin menú, pie ni WhatsApp corporativo (`nav`, `footer`,
  `chat` en `false`). No los reactives.
