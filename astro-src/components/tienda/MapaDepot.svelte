<script lang="ts">
  import { onMount } from "svelte";
  import { cargarGoogleMaps, fallaAutenticacion } from "~/lib/googleMaps";

  interface Props {
    lat: number;
    lng: number;
    /** Para describir el mapa a quien usa lector de pantalla. */
    nombre: string;
  }
  let { lat, lng, nombre }: Props = $props();

  // Solo cuentan al crear el mapa: la tienda no se mueve.
  const sitio = { lat, lng };

  let contenedor: HTMLDivElement | null = $state(null);
  let falla = $state(false);

  // El marcador de la tienda y las categorías que salen de él son HTML de la página, justo en el
  // centro del mapa. Por eso el mapa no se arrastra (el centro no se mueve) y solo se acerca o aleja
  // con los botones.
  // Sin comercios ni paradas: con tanto icono el sitio de la tienda se pierde.
  const ESTILO: google.maps.MapTypeStyle[] = [
    { featureType: "poi", stylers: [{ visibility: "off" }] },
    { featureType: "transit", stylers: [{ visibility: "off" }] },
    { featureType: "road", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
    { stylers: [{ saturation: -35 }] },
  ];

  onMount(() => {
    let cancelado = false;

    (async () => {
      await cargarGoogleMaps();
      const { Map } = (await google.maps.importLibrary("maps")) as google.maps.MapsLibrary;
      if (cancelado || !contenedor) return;

      new Map(contenedor, {
        center: sitio,
        zoom: 17,
        minZoom: 15,
        maxZoom: 19,
        gestureHandling: "none",
        keyboardShortcuts: false,
        disableDefaultUI: true,
        zoomControl: false,
        clickableIcons: false,
        styles: ESTILO,
      });

      setTimeout(() => {
        if (!cancelado && fallaAutenticacion) falla = true;
      }, 1500);
    })().catch((e) => {
      console.error("[MapaDepot]", e);
      falla = true;
    });

    return () => {
      cancelado = true;
    };
  });
</script>

<div class="absolute inset-0 bg-[#e8ece9]">
  <div bind:this={contenedor} class="h-full w-full" role="img" aria-label={`Mapa: ${nombre}`}></div>
  {#if falla}
    <p class="absolute inset-0 flex items-center justify-center px-6 text-center text-sm font-medium text-[#012928]/70">
      No pudimos cargar el mapa. Usa «Cómo llegar» para abrirlo en Google Maps.
    </p>
  {/if}
</div>
