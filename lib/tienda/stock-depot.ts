import { getBackendUrl } from "@/lib/backend-url";
import { memo } from "@/lib/memo";

/** Un artículo con existencias en Suncar Depot (`/api/productos/stock-tienda`). */
export interface ArticuloDepot {
  codigo: string;
  nombre: string;
  descripcion: string | null;
  marca: string | null;
  categoria: string;
  foto: string | null;
  unidad: "pieza" | "m";
  /** Precio de venta al público, en USD. null = todavía sin precio cargado. */
  precio: number | null;
  ultimas: boolean;
}

/**
 * Lo que hay hoy en la tienda, para pintarlo en el servidor. Un minuto de caché: el stock cambia
 * con cada venta. Si la API falla se devuelve vacío y la página sale sin la lista.
 */
export async function obtenerStockDepot(): Promise<ArticuloDepot[]> {
  const articulos = await memo<ArticuloDepot[] | null>("stock-depot", 60 * 1000, async () => {
    try {
      const respuesta = await fetch(`${getBackendUrl()}/api/productos/stock-tienda`, {
        signal: AbortSignal.timeout(5000),
      });
      if (!respuesta.ok) return null;
      const datos = (await respuesta.json())?.data;
      return Array.isArray(datos) ? datos : null;
    } catch {
      return null;
    }
  });
  return articulos ?? [];
}
