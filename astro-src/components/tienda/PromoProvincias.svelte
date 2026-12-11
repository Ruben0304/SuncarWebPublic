<script lang="ts">
  // La expansión por provincias, a la vista nada más entrar a la tienda: elegir
  // aquí es lo mismo que el selector del catálogo (misma provincia guardada).
  // La lista sale del sistema; con una sola provincia no hay nada que elegir.
  import MapPin from "lucide-svelte/icons/map-pin";
  import type { ProvinciaOferta } from "@/types/tienda";

  interface Props {
    provincia: string;
    provincias: ProvinciaOferta[];
    onprovincia: (codigo: string) => void;
  }
  let { provincia, provincias, onprovincia }: Props = $props();

  // Por código, que en Cuba va de occidente a oriente.
  const ordenadas = $derived([...provincias].sort((a, b) => a.codigo.localeCompare(b.codigo)));
</script>

{#if ordenadas.length > 1}
  <!-- Compacta a propósito: no debe tapar el letrero ni el techo de la casa. -->
  <div class="promo absolute inset-x-3 top-[4.75rem] mx-auto max-w-sm rounded-2xl border border-[#012928]/10 bg-white/90 px-3 py-2.5 shadow-[0_18px_40px_-24px_rgba(1,41,40,0.45)] backdrop-blur-md landscape:flex landscape:w-fit landscape:max-w-[calc(100%-1.5rem)] landscape:items-center landscape:gap-4 landscape:rounded-full landscape:py-2 landscape:pl-5 landscape:pr-2 md:landscape:top-24">
    <p class="flex items-center justify-center gap-1.5 text-sm font-bold leading-snug text-[#012928] landscape:shrink-0">
      <MapPin class="h-4 w-4 shrink-0" aria-hidden="true" />
      Suncar se expande por todo el país
    </p>
    <div class="carril mt-2 flex gap-1.5 overflow-x-auto landscape:mt-0" role="group" aria-label="Elige en qué provincia quieres comprar">
      {#each ordenadas as p (p.codigo)}
        <button
          type="button"
          onclick={() => onprovincia(p.codigo)}
          aria-pressed={p.codigo === provincia}
          class={`shrink-0 grow rounded-full border px-3 py-1.5 text-[13px] font-semibold transition-colors duration-150 ${
            p.codigo === provincia
              ? "border-[#012928] bg-[#012928] text-[#AFEB17]"
              : "border-[#012928]/15 bg-white text-[#012928] hover:border-[#012928]/50"
          }`}
        >
          {p.nombre}
        </button>
      {/each}
    </div>
  </div>
{/if}

<style>
  .carril {
    scrollbar-width: none;
  }
  .carril::-webkit-scrollbar {
    display: none;
  }
  .promo {
    animation: entrar 0.4s cubic-bezier(0.23, 1, 0.32, 1) both;
  }
  @keyframes entrar {
    from {
      opacity: 0;
      transform: translateY(-6px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .promo {
      animation: none;
    }
  }
</style>
