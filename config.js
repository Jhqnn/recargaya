/* ===== CONFIGURACIÓN DE RECARGAYA =====
   Precio Bs. = base_usd × extra × (1 + margen) × TASA_CAMBIO, hacia arriba a la decena.
   OJO: este archivo es público en el navegador (cualquiera puede leer bases y márgenes). */

// grupo(marca, categoría, entrega, región, [[nombre, base_usd, margen], ...])
// margen en decimal: 0.18 = 18%.  base_usd 0 = "a cotizar"
const grupo = (marca, categoria, entrega, region, lista) =>
  lista.map(([nombre, base_usd, margen]) => ({ marca, categoria, entrega, region, nombre, base_usd, margen }));

const CONFIG = {
  WHATSAPP_NUMBER: "584129976400",
  TASA_CAMBIO: 1100,                                   // Bs. por USD: cámbiala aquí
  REDONDEO_BS: 10,
  EXTRA_POR_MARCA: { "Valorant": 1.20, "LoL": 1.20 },  // los demás usan 1.0

  // Orden y títulos del catálogo. Marca nueva: agrégala aquí (y su emblema en ARTE, app.js)
  SECCIONES: [
    ...["Crunchyroll", "Netflix", "Fortnite", "Steam", "Roblox", "Free Fire", "Valorant"].map(m => ({ titulo: m, marcas: [m] })),
    { titulo: "League of Legends", marcas: ["LoL"] },
  ],

  PRODUCTOS: [
    // Streaming: SOLO cuentas completas de 30 días
    ...grupo("Crunchyroll", "Streaming", "Cuenta Completa 30 días", "", [
      ["Fan, cuenta completa (30 días)", 3.99, 0.18], ["Mega Fan, cuenta completa (30 días)", 5.99, 0.14], ["Ultimate Fan, cuenta completa (30 días)", 8.99, 0.10]]),
    ...grupo("Netflix", "Streaming", "Cuenta Completa 30 días", "", [
      ["Plan Básico, cuenta completa (30 días)", 4.99, 0.18], ["Plan Estándar, cuenta completa (30 días)", 6.99, 0.15], ["Plan Premium, cuenta completa (30 días)", 8.99, 0.12]]),
    ...grupo("Fortnite", "Recargas", "Ingreso a cuenta", "", [
      ["800 Pavos", 8.99, 0.18], ["Club de Fortnite 1 Mes", 11.99, 0.16], ["2.400 Pavos", 22.99, 0.14], ["4.500 Pavos", 36.99, 0.12]]),
    ...grupo("Steam", "Gift Cards", "Código Digital", "", [
      ["Gift Card $5", 5, 0.20], ["Gift Card $10", 10, 0.16], ["Gift Card $20", 20, 0.12], ["Gift Card $50", 50, 0.08]]),
    ...grupo("Roblox", "Recargas", "Ingreso a cuenta", "", [["500 Robux Login", 5, 0.20], ["1.000 Robux Login", 10, 0.16]]),
    ...grupo("Roblox", "Gift Cards", "Código Digital", "", [
      ["Gift Card $10", 10, 0.16], ["Gift Card $15", 15, 0.14], ["Gift Card $25", 25, 0.12], ["Gift Card $50", 50, 0.08]]),
    ...grupo("Free Fire", "Recargas", "Recarga por ID", "", [
      ["100+10 Diamantes", 0.99, 0.25], ["310+31 Diamantes", 3, 0.25], ["Tarjeta PB", 3, 0.25], ["520+52 Diamantes", 5, 0.20],
      ["1.060+106 Diamantes", 10, 0.16], ["2.180+218 Diamantes", 20, 0.12], ["5.600+560 Diamantes", 50, 0.08]]),
    ...grupo("Valorant", "Recargas", "Código Digital", "LATAM", [
      ["75 VP", 2.45, 0.25], ["475 VP", 4.91, 0.18], ["1.000 VP", 9.72, 0.18], ["1.400 VP", 14.67, 0.12], ["2.000 VP", 21.62, 0.12],
      ["2.575 VP", 24.38, 0.12], ["3.550 VP", 34.83, 0.07], ["5.350 VP", 48.72, 0.07], ["8.700 VP", 77.95, 0.07], ["11.000 VP", 98.25, 0.07]]),
    ...grupo("LoL", "Recargas", "Código Digital", "LATAM", [
      ["600 RP", 4.96, 0.18], ["1.245 RP", 9.93, 0.18], ["1.330 RP", 13.63, 0.12], ["1.845 RP", 15.21, 0.12],
      ["2.478 RP", 24.78, 0.12], ["3.185 RP", 25.06, 0.07], ["6.550 RP", 53.53, 0.07], ["12.250 RP", 79.84, 0.07]]),
  ],
};
