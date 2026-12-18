/* RecargaYa: lógica de la tienda. Productos y precios en config.js */
/* Emblemas originales (no son logos oficiales). marca: [color1, color2, dibujo] en lienzo 64x64 */
const ARTE = {
  "Spotify":             ["#0f2e22","#1f6b47",'<path d="M12 40V32a20 20 0 0 1 40 0v8M10 36h10v18H10zM44 36h10v18H44z"/>'],
  "Blood Strike":        ["#2e1516","#8a332c",'<path d="M32 6c10 16 18 24 18 34a18 18 0 0 1-36 0c0-10 8-18 18-34zM32 30v20M22 40h20"/>'],
  "Genshin Impact":      ["#1b2547","#4a6fa5",'<path d="M32 4l7 21 21 7-21 7-7 21-7-21-21-7 21-7z"/>'],
  "Call of Duty Mobile": ["#242616","#676a35",'<path d="M20 8h24l6 8v34l-6 8H20l-6-8V16zM26 18h12M24 34h16M24 42h16"/>'],
  "Steam":          ["#152a40","#2c5578",'<path d="M12 20h28v32H12zM20 12h32v32H40M24 30l10 6-10 6z"/>'],
  "Fortnite":       ["#2b2a5e","#3d5a9e",'<path d="M8 28C10 4 54 4 56 28q-12-8-24 0Q20 20 8 28L32 48 56 28M32 28v20M25 48h14v11H25z"/>'],
  "Roblox":         ["#3d2730","#80464e",'<path d="M8 36h22v22H8zM34 36h22v22H34zM21 10h22v22H21z"/>'],
  "Free Fire":      ["#3f2b22","#8a5a35",'<path d="M32 6c4 14 18 18 18 34a18 18 0 0 1-36 0c0-10 7-13 8-22 6 4 8 8 8 13 5-6 5-15 2-25zM32 54c-9-4-5-12 0-17 5 5 9 13 0 17z"/>'],
  "Mobile Legends": ["#172554","#d4a017",'<path d="M10 8l36 36M54 8L18 44M10 8v10M10 8h10M54 8v10M54 8H44M36 52l16-16M12 36l16 16M44 44l10 12M20 44L10 56"/>'],
  "Valorant":       ["#3a222d","#86424f",'<circle cx="32" cy="32" r="18"/><path d="M32 4v18M32 42v18M4 32h18M42 32h18"/>'],
  "LoL":            ["#123038","#23666b",'<path d="M32 5l18 20-18 34-18-34zM14 25h36M32 5l-7 20 7 34 7-34z"/>'],
  "PlayStation":    ["#001a57","#0070d1",'<path d="M18 20h28c10 0 16 30 8 32-6 1-9-10-14-10H24c-5 0-8 11-14 10C2 50 8 20 18 20zM19 27v10M14 32h10"/><circle cx="44" cy="30" r="2"/><circle cx="48" cy="36" r="2"/>'],
  "Xbox":           ["#052e16","#22a34a",'<path d="M12 40V30a20 20 0 0 1 40 0v10M8 36h10v18H8zM46 36h10v18H46zM52 54q-4 8-18 6"/>'],
  "Netflix":        ["#2e1e26","#6e333c",'<path d="M8 24h48v32H8zM8 24l4-14 46 8-2 6M22 12l8 12M38 15l8 10M27 32l14 8-14 8z"/>'],
  "Prime Video":    ["#06243a","#00a8e1",'<path d="M8 20l24-12 24 12v28L32 60 8 48zM8 20l24 12 24-12M32 32v28M40 36v12l10-11z"/>'],
  "Crunchyroll":    ["#3d2a1f","#8c5530",'<path d="M32 6l7 18 19 2-15 12 5 20-16-11-16 11 5-20L6 26l19-2z"/>'],
};

(() => {
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...hijos) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...hijos);
  return e;
};

/* ----- Datos ----- */
const idDe = p => `${p.marca}|${p.nombre}`;
const porId = new Map(CONFIG.PRODUCTOS.map(p => [idDe(p), p]));
const maximo = p => p.limite || 99;
const cotizable = p => p.cotizar === true || !p.base_usd;
// Antepone el juego cuando el nombre no lo dice ("56 Diamantes")
const titulo = p => p.nombre.toLowerCase().includes(p.marca.toLowerCase().split(" ")[0]) ? p.nombre : `${p.marca}: ${p.nombre}`;
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ----- Precios (solo Bs.) ----- */
function precio(p) {
  const extra = CONFIG.EXTRA_POR_MARCA[p.marca] || 1;
  // Mismo orden de operaciones de la fórmula definida para la tienda (no reordenar)
  return Math.ceil(((p.base_usd * extra) * (1 + p.margen)) * CONFIG.TASA_CAMBIO / CONFIG.REDONDEO_BS) * CONFIG.REDONDEO_BS;
}
const bolivares = n => `Bs. ${n.toLocaleString("es-VE")}`;

/* ----- WhatsApp ----- */
const enlace = texto => `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
const enviar = texto => window.open(enlace(texto), "_blank", "noopener");
function mensajeProducto(p) {
  return `Hola, quiero comprar: ${titulo(p)} — Total a pagar: ${bolivares(precio(p))}. ¿Me pasas los datos de pago?`;
}

/* ----- Catálogo ----- */
let filtro = "Todos";

// Banner: imagen propia si existe; si no (o si falla), arte generado por marca
function banner(p) {
  const [c1, c2, dibujo] = ARTE[p.marca] || ["#1f2c44", "#3b5278", '<circle cx="32" cy="32" r="22"/>'];
  const caja = el("div", { className: "arte" });
  caja.style.background = `linear-gradient(120deg, ${c1}, ${c2})`;
  caja.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true">${dibujo}</svg>`;
  caja.append(el("strong", { textContent: p.marca === "LoL" ? "League of Legends" : p.marca }));
  const ruta = p.imagen || CONFIG.IMAGENES_POR_MARCA[p.marca];
  if (ruta) {
    const img = el("img", { src: ruta, alt: "", loading: "lazy" });
    img.onerror = () => img.remove();
    caja.append(img);
  }
  return caja;
}

// Aplica el color de la marca como variable CSS
const tinte = (e, marca) => (e.style.setProperty("--marca", CONFIG.COLORES_POR_MARCA[marca] || "#67c7e3"), e);

function tarjeta(p) {
  const arte = banner(p);

  const tags = el("div", { className: "tags" }, ...[p.categoria, p.entrega, p.region].filter(Boolean).map(t => el("span", { textContent: t })));
  if (p.badge) tags.append(el("span", { className: "badge", textContent: p.badge }));
  const nota = p.nota ? el("p", { className: "nota", textContent: p.nota }) : "";
  const pago = el("div", { className: "pago" });
  if (cotizable(p)) {
    pago.append(
      el("p", { className: "precio aviso", textContent: "A cotizar según el juego" }),
      el("button", { className: "wa", textContent: "Cotizar por WhatsApp", onclick: () => abrirPersonalizado(titulo(p)) }));
  } else {
    pago.append(
      el("p", { className: "precio", textContent: bolivares(precio(p)) }),
      el("a", { className: "wa", textContent: "Comprar por WhatsApp", href: enlace(mensajeProducto(p)), target: "_blank", rel: "noopener" }),
      el("button", { textContent: "Agregar al carrito", onclick: e => {
        cambiar(idDe(p), 1);
        e.target.textContent = "Agregado ✓";
        setTimeout(() => e.target.textContent = "Agregar al carrito", 1200);
      } }));
  }
  return tinte(el("article", {}, arte,
    el("div", { className: "info" }, el("h3", { textContent: p.nombre, title: p.nombre }), tags, nota),
    pago), p.marca);
}

// Secciones de config.js; lo que no encaje cae en "Otros"
function secciones() {
  const usadas = CONFIG.SECCIONES.flatMap(s => s.marcas);
  return [...CONFIG.SECCIONES, { titulo: "Otros", marcas: CONFIG.PRODUCTOS.map(p => p.marca).filter(m => !usadas.includes(m)) }]
    .map(s => ({ titulo: s.titulo, productos: CONFIG.PRODUCTOS.filter(p => s.marcas.includes(p.marca)) }))
    .filter(s => s.productos.length);
}

function pintarCatalogo() {
  const q = norm($("buscar").value.trim());
  const bloques = secciones()
    .filter(s => filtro === "Todos" || s.titulo === filtro)
    .map(s => ({ ...s, productos: s.productos.filter(p => norm(`${p.nombre} ${p.marca} ${p.categoria} ${s.titulo}`).includes(q)) }))
    .filter(s => s.productos.length);
  $("catalogo").replaceChildren(...bloques.map(s => tinte(el("section", {},
    el("h2", { className: "tit", textContent: s.titulo }),
    el("div", { className: "grilla" }, ...s.productos.map(tarjeta))), s.productos[0].marca)));
  $("vacio").hidden = bloques.length > 0;
}

function pintarFiltros() {
  $("filtros").replaceChildren(...["Todos", ...secciones().map(s => s.titulo)].map(t => {
    const b = el("button", { textContent: t, onclick: () => { filtro = t; pintarFiltros(); pintarCatalogo(); } });
    b.setAttribute("aria-pressed", t === filtro);
    return b;
  }));
}

/* ----- Carrito: { id: cantidad }, se guarda en este navegador ----- */
let carrito = {};
try {
  const guardado = JSON.parse(localStorage.getItem("recargaya_carrito")) || {};
  for (const [id, n] of Object.entries(guardado))
    if (porId.has(id) && !cotizable(porId.get(id)) && n > 0) carrito[id] = Math.min(maximo(porId.get(id)), Math.floor(n));
} catch {}

function cambiar(id, delta) {
  const n = Math.min(maximo(porId.get(id)), (carrito[id] || 0) + delta);
  if (n > 0) carrito[id] = n; else delete carrito[id];
  try { localStorage.setItem("recargaya_carrito", JSON.stringify(carrito)); } catch {}
  pintarCarrito();
}

const lineas = () => Object.entries(carrito).map(([id, n]) => ({ id, n, p: porId.get(id), sub: precio(porId.get(id)) * n }));
const totalDe = ls => ls.reduce((t, l) => t + l.sub, 0);

function pintarCarrito() {
  const ls = lineas();
  $("contador").textContent = ls.reduce((t, l) => t + l.n, 0);
  $("total").textContent = bolivares(totalDe(ls));
  $("carritoVacio").hidden = ls.length > 0;
  $("enviar").disabled = !ls.length;
  const boton = (texto, etiqueta, accion) => {
    const b = el("button", { textContent: texto, onclick: accion });
    b.setAttribute("aria-label", etiqueta);
    return b;
  };
  $("items").replaceChildren(...ls.map(l => el("li", {},
    el("span", {}, titulo(l.p), ...[l.p.badge, l.p.nota].filter(Boolean).map(t => el("small", { textContent: t }))),
    el("b", { textContent: bolivares(l.sub) }),
    el("div", { className: "cant" },
      boton("−", "Restar uno", () => cambiar(l.id, -1)),
      el("span", { textContent: l.n }),
      boton("+", "Sumar uno", () => cambiar(l.id, 1)),
      boton("Quitar", "Quitar producto", () => cambiar(l.id, -l.n))))));
}

$("enviar").onclick = () => {
  const ls = lineas();
  if (!ls.length) return;
  enviar(`Hola, quiero hacer este pedido:\n${ls.map(l => `- ${l.n}x ${titulo(l.p)} (${bolivares(l.sub)})`).join("\n")}\n— Total a pagar: ${bolivares(totalDe(ls))}. ¿Me pasas los datos de pago?`);
};

/* ----- Pedido personalizado ----- */
function abrirPersonalizado(texto = "") {
  $("detalle").value = texto;
  $("dato").value = $("error").textContent = "";
  $("personalizado").showModal();
}
$("cotizar").onclick = () => {
  const detalle = $("detalle").value.trim(), dato = $("dato").value.trim();
  if (!detalle) { $("error").textContent = "Escribe qué juego o servicio buscas."; return; }
  enviar(`Hola, quiero cotizar un pedido personalizado: ${detalle}${dato ? ` / ${dato}` : ""}. ¿Tienen disponibilidad y cuál es el precio en Bs.?`);
};

/* ----- Eventos e inicio ----- */
document.querySelectorAll("[data-personalizado]").forEach(b => b.onclick = () => abrirPersonalizado());
document.querySelectorAll("[data-cerrar]").forEach(b => b.onclick = () => b.closest("dialog").close());
$("abrirCarrito").onclick = () => $("carrito").showModal();
$("buscar").oninput = pintarCatalogo;

pintarFiltros();
pintarCatalogo();
pintarCarrito();
})();
