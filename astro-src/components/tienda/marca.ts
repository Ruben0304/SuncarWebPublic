/**
 * Color del distintivo de marca de un artículo: SUNCAR en el verde oscuro de la página (el del pie),
 * Felicity Solar en naranja. Las demás marcas llevan `porDefecto`.
 */
export function colorMarca(marca: string | null | undefined, porDefecto: string): string {
  const m = (marca ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase();
  if (m === "suncar") return "bg-[#012928] text-white";
  if (m.startsWith("felicity")) return "bg-orange-500 text-[#012928]";
  return porDefecto;
}
