<script lang="ts">
  import { onMount } from "svelte";
  import ArrowUpRight from "lucide-svelte/icons/arrow-up-right";
  import LayoutGrid from "lucide-svelte/icons/layout-grid";
  import MessageCircle from "lucide-svelte/icons/message-circle";
  import Package from "lucide-svelte/icons/package";
  import Plug from "lucide-svelte/icons/plug";
  import Search from "lucide-svelte/icons/search";
  import Modal from "~/components/ui/Modal.svelte";
  import { imagenResponsive } from "~/lib/imagenes";
  import { formatearPrecio } from "@/lib/ofertas/ofertas-publicas";
  import { DEPOT_COMO_LLEGAR } from "@/lib/tienda/depot";
  import type { ArticuloDepot } from "@/lib/tienda/stock-depot";

  let { articulos, whatsapp }: { articulos: ArticuloDepot[]; whatsapp: string } = $props();

  // Pocos departamentos, con foto, en vez de una etiqueta por cada categoría del almacén.
  const DEPARTAMENTOS = [
    { id: "paneles", nombre: "Paneles", foto: "/images/depot/cat-paneles.webp", categorias: ["PANELES"] },
    { id: "inversores", nombre: "Inversores", foto: "/images/depot/cat-inversor.webp", categorias: ["INVERSORES", "MPPT"] },
    { id: "baterias", nombre: "Baterías", foto: "/images/depot/cat-baterias.webp", categorias: ["BATERÍAS", "BMS"] },
    { id: "protecciones", nombre: "Protecciones", foto: "/images/depot/cat-gabinete.webp", categorias: ["PROTECCIONES", "GABINETES", "TIERRA"] },
    { id: "cableado", nombre: "Cableado", foto: "/images/depot/cat-cableado.webp", categorias: ["CABLE SOLAR", "CABLES ELECTRICOS", "CABLES LHA", "TERMINALES", "CINTA AISLANTE"] },
    { id: "hogar", nombre: "Hogar", foto: "/images/depot/cat-hogar.webp", categorias: ["ELECTRODOMÉSTICOS", "EQUIPO DE CLIMA", "CARGADOR ELECTRICO"] },
    { id: "accesorios", nombre: "Accesorios", foto: "/images/depot/cat-material.webp", categorias: [] as string[] },
  ];
  const departamentoDe = (a: ArticuloDepot) =>
    DEPARTAMENTOS.find((d) => d.categorias.includes(a.categoria.toUpperCase()))?.id ?? "accesorios";

  const TANDA = 8;
  let departamento = $state<string | null>(null);
  let busqueda = $state("");
  let mostrados = $state(TANDA);
  let abierto = $state<ArticuloDepot | null>(null);
  const sinFoto = $state<Record<string, boolean>>({});

  const normalizar = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  const conArticulos = $derived(DEPARTAMENTOS.filter((d) => articulos.some((a) => departamentoDe(a) === d.id)));
  // Primero lo que se viene a buscar (paneles, inversores, baterías…) y, dentro, de menor a mayor
  // precio. Lo que aún no tiene precio va al final de su departamento.
  const ordenados = $derived(
    [...articulos].sort((a, b) => {
      const orden = (x: ArticuloDepot) => DEPARTAMENTOS.findIndex((d) => d.id === departamentoDe(x));
      const precio = (x: ArticuloDepot) => x.precio ?? Number.MAX_VALUE;
      // Sin mezclar categorías del departamento (p. ej. los MPPT van después de los inversores).
      const categoria = (x: ArticuloDepot) => DEPARTAMENTOS[orden(x)].categorias.indexOf(x.categoria.toUpperCase());
      return orden(a) - orden(b) || categoria(a) - categoria(b) || precio(a) - precio(b) || a.nombre.localeCompare(b.nombre, "es", { numeric: true });
    }),
  );
  const filtrados = $derived.by(() => {
    const palabras = normalizar(busqueda).split(/\s+/).filter(Boolean);
    return ordenados.filter((a) => {
      if (departamento && departamentoDe(a) !== departamento) return false;
      const texto = normalizar(`${a.nombre} ${a.descripcion ?? ""} ${a.marca ?? ""} ${a.categoria}`);
      return palabras.every((p) => texto.includes(p));
    });
  });

  function elegir(id: string | null) {
    departamento = id;
    mostrados = TANDA;
  }

  const fotoDe = (a: ArticuloDepot, anchos: number[]) =>
    a.foto && !sinFoto[a.codigo] ? imagenResponsive(a.foto, anchos) : null;
  const enlaceWhatsapp = (a: ArticuloDepot) =>
    `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hola, quiero preguntar por «${a.nombre}», que vi en Suncar Depot`)}`;

  /** Las tarjetas entran al asomar en pantalla. Sin JavaScript se ven sin más. */
  let raiz: HTMLDivElement | null = $state(null);
  let fase = $state<"sin-js" | "espera" | "visto">("sin-js");
  onMount(() => {
    if (!raiz) return;
    fase = "espera";
    const observador = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      fase = "visto";
      observador.disconnect();
    }, { rootMargin: "0px 0px -15% 0px" });
    observador.observe(raiz);
    return () => observador.disconnect();
  });
</script>

<div bind:this={raiz} data-fase={fase}>
  <div class="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
    <div>
      <p class="text-sm font-semibold uppercase tracking-[0.2em] text-[#012928]/50">En Suncar Depot</p>
      <h2 id="en-tienda-titulo" class="mt-2 text-3xl font-bold tracking-tight text-[#012928] sm:text-4xl">Lo que hay en la tienda</h2>
    </div>
    <label class="relative block w-full md:w-72">
      <Search class="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#012928]/45" />
      <input
        type="search"
        bind:value={busqueda}
        oninput={() => (mostrados = TANDA)}
        placeholder="Buscar un producto"
        aria-label="Buscar un producto"
        class="w-full border-b border-[#012928]/20 bg-transparent py-2.5 pl-7 text-base text-[#012928] outline-none transition-colors placeholder:text-[#012928]/40 focus:border-[#012928]"
      />
    </label>
  </div>

  {#if conArticulos.length > 1}
    <nav aria-label="Departamentos" class="departamentos -mx-4 mt-5 overflow-x-auto px-4 pb-2">
      <ul class="mx-auto flex w-max gap-2 sm:gap-5">
        {#each [null, ...conArticulos] as d (d?.id ?? "todo")}
          {@const activo = departamento === (d?.id ?? null)}
          <li>
            <button type="button" onclick={() => elegir(d?.id ?? null)} aria-pressed={activo} class="departamento flex w-20 flex-col items-center gap-2.5 sm:w-24">
              <span class={`circulo flex h-[4.5rem] w-[4.5rem] items-center justify-center overflow-hidden rounded-full sm:h-20 sm:w-20 ${activo ? "bg-white shadow-[0_0_0_2px_#012928]" : "bg-white shadow-[0_0_0_1px_rgba(1,41,40,0.1)]"}`}>
                {#if !d}
                  <LayoutGrid class="h-6 w-6 text-[#012928]" />
                {:else if d.foto}
                  <img src={d.foto} alt="" width="80" height="80" loading="lazy" decoding="async" class="h-full w-full object-contain p-2.5" />
                {:else}
                  <Plug class="h-6 w-6 text-[#012928]" />
                {/if}
              </span>
              <span class={`text-[13px] leading-tight ${activo ? "font-bold text-[#012928]" : "font-medium text-[#012928]/60"}`}>{d?.nombre ?? "Todo"}</span>
            </button>
          </li>
        {/each}
      </ul>
    </nav>
  {/if}

  <p class="mt-8 border-t border-[#012928]/10 pt-4 text-sm text-[#012928]/55" aria-live="polite">
    {filtrados.length} {filtrados.length === 1 ? "producto" : "productos"} · precios en USD
  </p>

  {#key departamento}
    <ul class="mt-6 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
      {#each filtrados.slice(0, mostrados) as a, i (a.codigo)}
        {@const foto = fotoDe(a, [256, 384, 640])}
        <li class="tarjeta" style={`--retraso:${(i % TANDA) * 55}ms`}>
          <button type="button" onclick={() => (abierto = a)} class="producto block w-full text-left" aria-label={`Ver ${a.nombre}`}>
            <span class="lienzo relative block aspect-[4/5] overflow-hidden rounded-3xl bg-white">
              {#if foto}
                <img
                  src={foto.src}
                  srcset={foto.srcset}
                  sizes="(min-width: 1024px) 270px, 45vw"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onerror={() => (sinFoto[a.codigo] = true)}
                  class="foto absolute inset-0 h-full w-full object-contain p-6"
                />
              {:else}
                <Package class="foto absolute inset-0 m-auto h-14 w-14 text-[#012928]/15" strokeWidth={1} />
              {/if}
              <span class="ver absolute inset-x-3 bottom-3 flex items-center justify-center gap-1.5 rounded-full bg-[#012928] py-2.5 text-sm font-semibold text-white">
                Ver producto <ArrowUpRight class="h-4 w-4" />
              </span>
            </span>
            <!-- Siempre en este orden y en este sitio: marca, nombre, precio y disponibilidad. -->
            <span class="mt-4 block h-4 truncate text-[11px] font-semibold uppercase tracking-[0.12em] text-[#012928]/45">{a.marca ?? ""}</span>
            <span class="mt-1 line-clamp-2 min-h-[2.75em] text-[15px] font-medium leading-snug text-[#012928]">{a.nombre}</span>
            <span class="mt-2 block">
              {#if a.precio !== null}
                <span class="text-xl font-bold tabular-nums text-[#012928]">${formatearPrecio(a.precio)}</span>
                {#if a.unidad === "m"}<span class="text-xs text-[#012928]/45"> por metro</span>{/if}
              {:else}
                <span class="text-sm font-semibold leading-7 text-[#012928]/55">Precio en la tienda</span>
              {/if}
            </span>
            <span class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#012928]/70">
              <span class={`h-2 w-2 shrink-0 rounded-full ${a.ultimas ? "bg-[#F2A900]" : "bg-[#57B300]"}`}></span>
              {a.ultimas ? "Quedan pocas" : "Disponible"}
            </span>
          </button>
        </li>
      {/each}
    </ul>
  {/key}

  {#if filtrados.length === 0}
    <p class="py-16 text-center text-[#012928]/65">No encontramos nada con esa búsqueda.</p>
  {:else if filtrados.length > mostrados}
    <div class="mt-12 text-center">
      <button
        type="button"
        onclick={() => (mostrados += TANDA)}
        class="rounded-full border border-[#012928]/25 px-8 py-3.5 text-sm font-semibold text-[#012928] transition-[transform,background-color,color] duration-200 hover:bg-[#012928] hover:text-white active:scale-[0.97]"
      >
        Ver más productos ({filtrados.length - mostrados})
      </button>
    </div>
  {/if}
</div>

<Modal open={abierto !== null} onclose={() => (abierto = null)} label={abierto?.nombre ?? "Producto"} class="max-w-3xl">
  {#if abierto}
    {@const foto = fotoDe(abierto, [384, 640, 960])}
    <div class="grid sm:grid-cols-2">
      <div class="relative aspect-square border-b border-[#012928]/10 bg-white sm:aspect-auto sm:border-b-0 sm:border-r sm:min-h-[24rem]">
        {#if foto}
          <img src={foto.src} srcset={foto.srcset} sizes="(min-width: 640px) 384px, 100vw" alt={abierto.nombre} class="absolute inset-0 h-full w-full object-contain p-8" />
        {:else}
          <Package class="absolute inset-0 m-auto h-20 w-20 text-[#012928]/15" strokeWidth={1} />
        {/if}
      </div>
      <div class="flex flex-col p-6 sm:p-8">
        <p class="text-xs font-semibold uppercase tracking-[0.15em] text-[#012928]/45">{abierto.marca ?? ""}</p>
        <h3 class="mt-2 pr-6 text-2xl font-bold leading-tight text-[#012928]">{abierto.nombre}</h3>
        {#if abierto.descripcion && abierto.descripcion !== abierto.nombre}
          <p class="mt-3 text-sm leading-relaxed text-[#012928]/65">{abierto.descripcion}</p>
        {/if}
        <p class="mt-5">
          {#if abierto.precio !== null}
            <span class="text-3xl font-bold tabular-nums text-[#012928]">${formatearPrecio(abierto.precio)}</span>
            <span class="text-sm text-[#012928]/45"> {abierto.unidad === "m" ? "por metro" : "USD"}</span>
          {:else}
            <span class="font-semibold text-[#012928]/60">Precio en la tienda</span>
          {/if}
        </p>
        <p class="mt-2 flex items-center gap-2 text-sm text-[#012928]/70">
          <span class={`h-2 w-2 rounded-full ${abierto.ultimas ? "bg-[#F2A900]" : "bg-[#57B300]"}`}></span>
          {abierto.ultimas ? "Quedan pocas" : "Disponible"}
        </p>
        <div class="mt-auto flex flex-col gap-2.5 pt-8">
          <a href={enlaceWhatsapp(abierto)} target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 rounded-full bg-[#012928] py-3.5 font-semibold text-white transition-transform duration-150 active:scale-[0.97]">
            <MessageCircle class="h-4 w-4" /> Preguntar por WhatsApp
          </a>
          <a href={DEPOT_COMO_LLEGAR} target="_blank" rel="noopener noreferrer" class="rounded-full border border-[#012928]/20 py-3.5 text-center font-semibold text-[#012928] transition-colors hover:border-[#012928]">
            Cómo llegar a la tienda
          </a>
        </div>
      </div>
    </div>
  {/if}
</Modal>

<style>
  .departamentos { scrollbar-width: none; }
  .departamentos::-webkit-scrollbar { display: none; }
  .departamentos ul { padding: 0.75rem 0.25rem 0.25rem; }

  .circulo, .foto, .ver, .lienzo {
    transition:
      transform 0.45s cubic-bezier(0.23, 1, 0.32, 1),
      opacity 0.25s ease,
      box-shadow 0.3s ease;
  }
  .departamento:active .circulo { transform: scale(0.94); }
  .producto:active .lienzo { transform: scale(0.98); }
  .ver { opacity: 0; transform: translateY(0.75rem); }
  .producto:focus-visible .ver { opacity: 1; transform: none; }
  .producto:focus-visible .lienzo { box-shadow: 0 0 0 2px #012928; }

  @media (hover: hover) and (pointer: fine) {
    .departamento:hover .circulo { transform: translateY(-4px); }
    .producto:hover .lienzo { box-shadow: 0 30px 50px -28px rgba(1, 41, 40, 0.45); transform: translateY(-6px); }
    .producto:hover .foto { transform: scale(1.08); }
    .producto:hover .ver { opacity: 1; transform: none; }
  }

  [data-fase="espera"] .tarjeta { opacity: 0; }
  [data-fase="visto"] .tarjeta { animation: entrar 0.6s cubic-bezier(0.23, 1, 0.32, 1) var(--retraso) both; }
  @keyframes entrar {
    from { opacity: 0; transform: translateY(28px) scale(0.96); }
  }

  @media (prefers-reduced-motion: reduce) {
    .circulo, .foto, .ver, .lienzo { transition: opacity 0.2s ease; transform: none !important; }
    [data-fase="visto"] .tarjeta { animation: none; }
    [data-fase="espera"] .tarjeta { opacity: 1; }
  }
</style>
