/* ===== CONFIGURACIÓN DE RECARGAYA =====
   Precio Bs. = base_usd × extra × (1 + margen) × TASA_CAMBIO, hacia arriba a la decena.
   OJO: este archivo es público en el navegador (cualquiera puede leer bases y márgenes). */

// grupo(marca, categoría, entrega, región, [[nombre, base_usd, margen, imagen?], ...])
// margen en decimal: 0.18 = 18%.  base_usd 0 = "a cotizar"
// imagen (opcional): ruta a un archivo tuyo, ej. "img/800-pavos.webp" (ideal 600×240)
// extra (opcional): { nota, badge, limite } se aplica a todo el grupo
const grupo = (marca, categoria, entrega, region, lista, extra = {}) =>
  lista.map(([nombre, base_usd, margen, imagen]) => ({ marca, categoria, entrega, region, nombre, base_usd, margen, imagen, ...extra }));

const CONFIG = {
  WHATSAPP_NUMBER: "584129976400",
  TASA_CAMBIO: 1100,                                   // Bs. por USD: cámbiala aquí
  REDONDEO_BS: 10,
  EXTRA_POR_MARCA: { "Valorant": 1.20, "LoL": 1.20 },  // los demás usan 1.0

  // Banner propio para todo un juego (opcional), ej. "Valorant": "img/valorant.webp"
  IMAGENES_POR_MARCA: {
    "Crunchyroll": "img/crunchyroll.webp", "Netflix": "img/netflix.webp", "Fortnite": "img/fortnite.webp", "Steam": "img/steam.webp",
    "Roblox": "img/roblox.webp", "Free Fire": "img/freefire.webp", "Valorant": "img/valorant.webp", "LoL": "img/lol.webp",
    // Sube tus archivos a la carpeta img con ESTOS nombres exactos (ideal 600×300).
    // Para un paquete suelto: ruta como 4.º dato del producto, ej. "./img/codm-88.webp"
    "Spotify": "./img/spotify.webp",
    "Blood Strike": "./img/blood-strike.webp",
    "Genshin Impact": "./img/genshin.webp",
    "Call of Duty Mobile": "./img/codm.webp",
  },

  // Color de acento de cada juego (bordes, etiqueta y título de sección)
  COLORES_POR_MARCA: {
    "Crunchyroll": "#ff8a3d", "Netflix": "#ff5a62", "Fortnite": "#b69cff", "Steam": "#66c0f4",
    "Roblox": "#c3ccd9", "Free Fire": "#ffb347", "Valorant": "#ff6fbd", "LoL": "#e0bb62",
    "Spotify": "#4cd684", "Blood Strike": "#ff7a6b", "Genshin Impact": "#9fd8ff", "Call of Duty Mobile": "#d9c36a",
  },

  // Orden y títulos del catálogo. Marca nueva: agrégala aquí (y su emblema en ARTE, app.js)
  SECCIONES: [
    ...["Crunchyroll", "Netflix", "Fortnite", "Steam", "Roblox", "Free Fire", "Valorant"].map(m => ({ titulo: m, marcas: [m] })),
    { titulo: "League of Legends", marcas: ["LoL"] },
    ...["Spotify", "Blood Strike", "Genshin Impact", "Call of Duty Mobile"].map(m => ({ titulo: m, marcas: [m] })),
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
    // ===== Bloques sin recargo (extra 1). Edita base_usd si cambia tu costo =====
    // Margen: hasta $3 = 0.18 · hasta $10 = 0.15 · hasta $25 = 0.12 · más = 0.08
    ...grupo("Spotify", "Streaming", "Cuenta Completa 30 días", "", [
      ["Spotify Estudiantes (30 días)", 3.49, 0.15], ["Spotify Individual (30 días)", 6.49, 0.15], ["Spotify Duo (30 días, 2 cuentas)", 8.99, 0.15]],
      { nota: "Cuenta completa privada por 30 días, sin compartir perfiles." }),
    ...grupo("Blood Strike", "Recargas", "Recarga por ID", "", [
      ["50 Barras de Oro (+6 regalo)", 0.49, 0.18], ["100 Barras de Oro (+16 regalo)", 0.99, 0.18], ["300 Barras de Oro (+52 regalo)", 2.99, 0.18],
      ["Pase Élite", 3.99, 0.15], ["500 Barras de Oro (+94 regalo)", 4.99, 0.15], ["Pase Premium", 8.99, 0.15],
      ["1.000 Barras de Oro (+210 regalo)", 9.99, 0.15], ["2.000 Barras de Oro (+486 regalo)", 19.99, 0.12], ["5.000 Barras de Oro (+1.380 regalo)", 49.99, 0.08]],
      { nota: "Solo tu ID de jugador, sin contraseña. Verifica el ID antes de pagar." }),
    ...grupo("Genshin Impact", "Recargas", "Vía Login", "", [
      ["60 Cristal Génesis", 0.99, 0.18], ["Bendición Lunar", 4.99, 0.15], ["300 Cristal Génesis", 4.99, 0.15], ["PB del Gnóstico", 9.99, 0.15],
      ["Notas del Viajero", 11.99, 0.12], ["980 Cristal Génesis", 14.99, 0.12], ["PB Himno de la Perla", 19.99, 0.12],
      ["1.980 Cristal Génesis", 29.99, 0.08], ["3.280 Cristal Génesis", 49.99, 0.08], ["6.480 Cristal Génesis", 99.99, 0.08]],
      { nota: "Requiere acceso temporal a tu cuenta para acreditar." }),
    // CoD Mobile: costos tomados en PARIDAD PROVISIONAL; edítalos si cambia la moneda o el proveedor
    ...grupo("Call of Duty Mobile", "Recargas", "Recarga por ID", "", [
      ["88 CP", 0.99, 0.18], ["160 CP", 0.99, 0.18], ["460 CP", 5.99, 0.15], ["960 CP", 9.99, 0.15], ["2.600 CP", 29.99, 0.08],
      ["5.400 CP", 59.99, 0.08], ["11.600 CP", 99.99, 0.08], ["23.200 CP", 194.99, 0.08], ["34.800 CP", 289.99, 0.08], ["58.000 CP", 469.99, 0.08]],
      { nota: "Solo tu Player ID / UID." }),
    ...grupo("Call of Duty Mobile", "Ofertas", "Recarga por ID", "", [
      ["160 CP + 5 Strongboxes (2x)", 0.99, 0.18], ["800 CP + 10 Strongboxes (2x)", 5.99, 0.15], ["1.600 CP + 15 Strongboxes (2x)", 9.99, 0.15],
      ["2.600 CP (Oferta efímera)", 19.99, 0.12], ["4.000 CP + 20 Strongboxes (2x)", 29.99, 0.08], ["8.000 CP + 60 Mythic Coins (2x)", 59.99, 0.08],
      ["16.000 CP + 120 Mythic Coins (2x)", 99.99, 0.08]],
      { nota: "Solo tu Player ID / UID.", badge: "Limitado 1x cuenta", limite: 1 }),
    ...grupo("Call of Duty Mobile", "Bundles", "Recarga por ID", "", [
      ["25 Weapon XP + Dark Ritual Points", 3.99, 0.15], ["400 CP + Bomba criogénica", 5.99, 0.15], ["400 CP + Tarjeta de visita", 5.99, 0.15], ["110 Cartas Míticas", 7.99, 0.15]],
      { nota: "Solo tu Player ID / UID." }),
  ],
};
