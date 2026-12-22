---
paths:
  - "astro-src/components/calculadora/**"
  - "astro-src/components/cotizacion/**"
  - "astro-src/pages/calculadora/**"
  - "astro-src/pages/cotizacion/**"
  - "lib/solar/**"
  - "services/**"
  - "app/api/{calculo-energetico,cotizacion}/**"
  - "app/api/clientes/verificar/**"
  - "hooks/useCurrencyExchange.ts"
  - "components/{ClientVerification,ClientOffer}*"
---

# Módulo: Calculadora y cotización

`/calculadora` dimensiona un sistema solar a partir de los equipos del cliente. `/cotizacion` es un
asistente que arma un texto y lo envía al backend.

## Archivos clave
- `lib/solar/dimensionamiento.ts`: motor puro (inversor, baterías, paneles). Cada constante está
  documentada en `CONSTANTES`. Pensado para que lo valide un técnico.
- `astro-src/components/calculadora/estado.svelte.ts`: `EstadoCalculadora`, una instancia por isla.
- `services/api/calculoEnergeticoService.ts`: catálogo de equipos desde el backend (usa `authService`).
- `services/api/{cotizacionApiService,clientCotizacionService,clientVerificationService}.ts`.
- `services/application/useCases/`, `services/domain/interfaces/`: formato del texto y tipos.

## Reglas de negocio y trampas
- No crees el estado de la calculadora como singleton de módulo: en SSR se compartiría entre peticiones.
- Los `Map` del estado se reemplazan enteros en cada cambio (así reacciona Svelte).
- El motor no tiene UI ni red. Si cambias una fórmula o constante, deja el motivo en el comentario.
- Tipo de carga (`resistiva`, `electronica`, `motor`) y horas de uso se infieren por el nombre del
  equipo cuando el backend no los trae.
- `/cotizacion` envía solo el texto formateado (`mensaje`) al backend. Las rutas `app/api/cotizacion`
  y `app/api/calculo-energetico` son del sitio Next.
