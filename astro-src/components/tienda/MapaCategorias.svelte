<script lang="ts">
  import MapaDepot from "./MapaDepot.svelte";
  import { DEPOT, DEPOT_COMO_LLEGAR } from "@/lib/tienda/depot";

  /** `categorias`: si de la tienda salen, además, las categorías que vende. */
  let { categorias: conCategorias = true }: { categorias?: boolean } = $props();

  // Cada categoría muestra siempre la misma foto, guardada en /public (no se pide al catálogo): así no
  // cambia ni desaparece si ese material se deshabilita.
  const categorias = [
    { nombre: "Paneles solares", modelo: "Panel Suncar 600 W bifacial", foto: "/images/depot/cat-paneles.webp" },
    { nombre: "Inversores", modelo: "Felicity 5 kW off grid", foto: "/images/depot/cat-inversor.webp" },
    { nombre: "Baterías", modelo: "Felicity 8,75 kWh", foto: "/images/depot/cat-baterias.webp" },
    { nombre: "Protecciones", modelo: "Gabinete de 24 polos", foto: "/images/depot/cat-gabinete.webp" },
    { nombre: "Cableado", modelo: "Cable solar negro 10 mm²", foto: "/images/depot/cat-cableado.webp" },
    { nombre: "Material vario", modelo: "Conector hembra MC4", foto: "/images/depot/cat-material.webp" },
  ];

  // Salen de la tienda en dos direcciones: unas hacia la izquierda y otras hacia la derecha.
  const lados = [
    { dir: -1, fase: 0, items: categorias.filter((_, i) => i % 2 === 0) },
    { dir: 1, fase: 0.5, items: categorias.filter((_, i) => i % 2 === 1) },
  ];
</script>

<div class="relative h-[34rem] overflow-hidden rounded-[2rem] border border-[#012928]/10 shadow-[0_40px_70px_-45px_rgba(1,41,40,0.6)] sm:h-[36rem]">
  <MapaDepot lat={DEPOT.lat} lng={DEPOT.lng} nombre="Suncar Depot" />

  <!-- La tienda, en el centro del mapa: grande y con halo para que no se pierda entre las calles. -->
  <div class="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
    <span class="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.75)_38%,rgba(255,255,255,0)_70%)]"></span>
    <span class="relative block h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]">
      <span class="aro absolute inset-0 rounded-full border-2 border-[#AFEB17]"></span>
      <span class="aro tarde absolute inset-0 rounded-full border-2 border-[#AFEB17]"></span>
      <span class="relative flex h-full w-full items-center justify-center rounded-full border-[3px] border-white bg-[#012928] shadow-[0_18px_36px_-10px_rgba(1,41,40,0.8)]">
        <img src="/images/logo-icon-white.png" alt="" width="40" height="40" class="h-9 w-9 sm:h-10 sm:w-10" />
      </span>
      <span class="absolute bottom-[calc(100%+0.6rem)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#012928] px-3.5 py-1 text-[13px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(1,41,40,0.7)]">Suncar Depot</span>
    </span>
  </div>

  <!-- Con movimiento reducido quedan fijas en una fila. -->
  {#if conCategorias}
    <div class="flujo">
      {#each lados as lado (lado.dir)}
        <ul class="lado" aria-label="Categorías de productos">
          {#each lado.items as c, i (c.nombre)}
            <li
              class="carta flex items-center gap-2.5 rounded-2xl border border-[#012928]/10 bg-white/95 p-1.5 pr-3 shadow-[0_18px_40px_-26px_rgba(1,41,40,0.6)]"
              style={`--i:${i};--dir:${lado.dir};--fase:${lado.fase}`}
            >
              <img src={c.foto} alt="" width="44" height="44" loading="lazy" decoding="async" class="h-11 w-11 shrink-0 rounded-xl bg-white object-contain ring-1 ring-[#012928]/10" />
              <span class="min-w-0">
                <span class="block truncate text-[13px] font-bold leading-tight text-[#012928]">{c.nombre}</span>
                <span class="block truncate text-[11px] leading-tight text-[#012928]/55">{c.modelo}</span>
              </span>
            </li>
          {/each}
        </ul>
      {/each}
    </div>
  {/if}

  <div class="pointer-events-none absolute inset-x-3 bottom-3 z-30 sm:inset-x-auto sm:bottom-4 sm:left-4">
    <div class="pointer-events-auto flex items-center justify-between gap-4 rounded-2xl border border-[#012928]/10 bg-white/90 py-2.5 pl-4 pr-2.5 shadow-[0_18px_40px_-26px_rgba(1,41,40,0.55)] backdrop-blur-md">
      <p class="text-sm font-semibold leading-snug text-[#012928]">
        Suncar Depot
        <span class="block font-normal text-[#012928]/60">Esquina de 42 y 21, Playa</span>
      </p>
      <a
        href={DEPOT_COMO_LLEGAR}
        target="_blank"
        rel="noopener noreferrer"
        class="shrink-0 rounded-xl bg-[#012928] px-4 py-2 text-sm font-semibold text-white transition-transform duration-150 active:scale-[0.97]"
      >
        Cómo llegar
      </a>
    </div>
  </div>
</div>

<style>
  .flujo {
    container-type: inline-size;
    position: absolute;
    inset: 0;
    z-index: 10;
    pointer-events: none;
    overflow: hidden;
    --recorrido: calc(50cqw + 6rem);
    --ciclo: 21s;
  }
  .carta {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 11.75rem;
    margin: -1.75rem 0 0 -5.875rem;
    opacity: 0;
    animation: salir-uno var(--ciclo) linear infinite;
    animation-delay: calc((var(--i) + var(--fase)) * var(--ciclo) / -3);
  }
  @keyframes salir {
    0% { translate: 0 0; scale: 0.4; opacity: 0; }
    16% { translate: calc(var(--dir) * var(--recorrido) * 0.16) 0; scale: 1; opacity: 1; }
    82% { translate: calc(var(--dir) * var(--recorrido) * 0.82) 0; scale: 1; opacity: 1; }
    100% { translate: calc(var(--dir) * var(--recorrido)) 0; scale: 1; opacity: 0; }
  }
  /* En pantallas estrechas solo la primera parte del ciclo: sale una, cruza y entonces la siguiente. */
  @keyframes salir-uno {
    0% { translate: 0 0; scale: 0.4; opacity: 0; }
    5.33% { translate: calc(var(--dir) * var(--recorrido) * 0.16) 0; scale: 1; opacity: 1; }
    27.33% { translate: calc(var(--dir) * var(--recorrido) * 0.82) 0; scale: 1; opacity: 1; }
    33.33%, 100% { translate: calc(var(--dir) * var(--recorrido)) 0; scale: 1; opacity: 0; }
  }
  /* Varias a la vez solo si el mapa es ancho. */
  @container (min-width: 900px) {
    .carta { animation-name: salir; }
  }
  .aro { animation: latido 2.8s ease-out infinite; }
  .aro.tarde { animation-delay: 1.4s; }
  @keyframes latido {
    from { transform: scale(1); opacity: 0.85; }
    to { transform: scale(2.2); opacity: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .aro { animation: none; opacity: 0; }
    .flujo { container-type: normal; inset: auto; left: 0; right: 0; top: 1rem; display: flex; gap: 0.75rem; overflow-x: auto; padding: 0 0.75rem; pointer-events: auto; }
    .lado { display: contents; }
    .carta { position: static; margin: 0; animation: none; opacity: 1; flex-shrink: 0; }
  }
</style>
