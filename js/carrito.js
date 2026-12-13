/* ==================================================================
   carrito.js — carrito de pedidos y panel (todas las páginas)
   No hace falta editarlo para cada cliente.
   ================================================================== */

const CLAVE_CARRITO = 'carrito-' + datosDelNegocio.nombre;
let carrito = [];   // [{ clave, cantidad }]

function leerCarritoGuardado() {
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE_CARRITO));
    if (!Array.isArray(g)) return [];
    return g
      .map((i) => ({ clave: i.clave, cantidad: parseInt(i.cantidad, 10) }))
      .filter((i) => PRODUCTOS[i.clave] && i.cantidad > 0);   // solo lo que sigue existiendo en la carta
  } catch (e) { return []; }
}
function guardarCarrito() {
  try { localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito)); } catch (e) {}
}

const cantidadDe = (clave) => (carrito.find((i) => i.clave === clave) || { cantidad: 0 }).cantidad;
const totalItems = () => carrito.reduce((s, i) => s + i.cantidad, 0);
const totalPrecio = () => carrito.reduce((s, i) => s + i.cantidad * PRODUCTOS[i.clave].precio, 0);

function cambiarCantidad(clave, delta) {
  if (!PRODUCTOS[clave]) return;
  const it = carrito.find((i) => i.clave === clave);
  if (it) {
    it.cantidad += delta;
    if (it.cantidad <= 0) carrito = carrito.filter((i) => i !== it);
  } else if (delta > 0) {
    carrito.push({ clave, cantidad: delta });
  }
  alCambiarCarrito();
}
function quitarDelCarrito(clave) { carrito = carrito.filter((i) => i.clave !== clave); alCambiarCarrito(); }
function vaciarCarrito() { carrito = []; alCambiarCarrito(); }

/* ---------- Panel de pedidos (pantalla completa) ---------- */
document.body.insertAdjacentHTML('beforeend', `
<div id="panel-pedidos" inert aria-hidden="true" role="dialog" aria-label="Mis pedidos"
     class="fixed inset-0 z-[100] flex translate-x-full flex-col bg-papel transition-transform duration-300 ease-out">
  <div class="flex items-center justify-between bg-rojo-oscuro px-5 py-4">
    <h2 class="font-titulo text-3xl font-bold text-dorado sm:text-4xl">Mis pedidos</h2>
    <button id="cerrar-pedidos" type="button" aria-label="Cerrar"
      class="cursor-pointer text-4xl leading-none text-white transition hover:text-dorado">&times;</button>
  </div>

  <div class="flex-1 overflow-y-auto px-5 py-6">
    <div id="pedidos-vacio" class="flex h-full flex-col items-center justify-center text-center text-suave">
      <span class="mb-3 text-5xl">🛒</span>
      <p>Al agregar tus pedidos, se mostrarán aquí.</p>
      <a href="carta.html" class="btn-oro mt-5">Ver la carta</a>
    </div>
    <div id="pedidos-lista" class="mx-auto flex max-w-2xl flex-col gap-3"></div>
  </div>

  <div id="pedidos-pie" class="border-t border-borde bg-superficie px-5 py-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
    <div class="mx-auto flex max-w-2xl flex-col gap-3">
      <div class="flex justify-between font-semibold text-tinta">
        <span>Total</span><span id="pedidos-total"></span>
      </div>
      <div class="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Tipo de pedido">
        <label class="cursor-pointer rounded-lg border border-borde py-2 text-center text-sm font-semibold text-tinta transition has-[:checked]:border-titulo has-[:checked]:bg-titulo has-[:checked]:text-papel has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-dorado">
          <input type="radio" name="tipo-pedido" value="delivery" class="sr-only" checked>🛵 Delivery
        </label>
        <label class="cursor-pointer rounded-lg border border-borde py-2 text-center text-sm font-semibold text-tinta transition has-[:checked]:border-titulo has-[:checked]:bg-titulo has-[:checked]:text-papel has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-dorado">
          <input type="radio" name="tipo-pedido" value="recojo" class="sr-only">🏪 Recojo en el local
        </label>
      </div>
      <p id="ped-nota" class="-mt-1 text-xs text-suave"></p>
      <input id="ped-nombre" type="text" placeholder="Tu nombre" class="campo">
      <input id="ped-direccion" type="text" placeholder="Dirección de entrega" class="campo">
      <textarea id="ped-comentarios" rows="2" placeholder="Comentarios (opcional)" class="campo resize-none"></textarea>
      <button id="enviar-pedido" type="button" class="btn-verde">Enviar pedido por WhatsApp</button>
    </div>
  </div>
</div>`);

/* Barra flotante "Ver pedido" (solo en la página de la carta) */
if (PAGINA === 'carta') {
  document.body.insertAdjacentHTML('beforeend', `
  <div id="barra-pedido" inert class="pointer-events-none fixed inset-x-0 bottom-0 z-40 translate-y-full p-3 transition-transform duration-300">
    <button id="barra-pedido-btn" type="button"
      class="pointer-events-auto mx-auto flex w-full max-w-xl cursor-pointer items-center justify-between rounded-xl bg-[#15803d] px-5 py-3.5 font-semibold text-white shadow-xl transition hover:bg-[#166534]">
      <span>Ver pedido (<span class="contador-pedidos">0</span>)</span>
      <span id="barra-total"></span>
    </button>
  </div>`);
}

const panel = document.getElementById('panel-pedidos');
const listaEl = document.getElementById('pedidos-lista');
const vacioEl = document.getElementById('pedidos-vacio');
const pieEl = document.getElementById('pedidos-pie');
const inputDireccion = document.getElementById('ped-direccion');
const notaPedido = document.getElementById('ped-nota');

function abrirPanelPedidos() {
  panel.classList.remove('translate-x-full');
  panel.inert = false;
  panel.setAttribute('aria-hidden', 'false');
  document.body.classList.add('overflow-hidden');
  document.getElementById('cerrar-pedidos').focus();
}
function cerrarPanelPedidos() {
  panel.classList.add('translate-x-full');
  panel.inert = true;
  panel.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('overflow-hidden');
}

function renderPanel() {
  const hay = carrito.length > 0;
  vacioEl.classList.toggle('hidden', hay);
  pieEl.classList.toggle('hidden', !hay);
  document.getElementById('pedidos-total').textContent = dinero(totalPrecio());
  listaEl.innerHTML = carrito.map((i) => {
    const p = PRODUCTOS[i.clave];
    return `
    <div class="relative rounded-xl border border-borde bg-superficie p-4">
      <button type="button" data-quitar="${i.clave}" aria-label="Quitar ${p.nombre}"
        class="absolute right-2 top-2 flex h-8 w-8 cursor-pointer items-center justify-center text-2xl leading-none text-suave transition hover:text-titulo">&times;</button>
      <p class="pr-8 font-semibold text-tinta">${p.nombre}</p>
      <p class="text-sm text-suave">${dinero(p.precio)} c/u</p>
      <div class="mt-3 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <button type="button" data-cambiar="${i.clave}" data-delta="-1" aria-label="Quitar uno" ${i.cantidad === 1 ? 'disabled' : ''}
            class="h-9 w-9 cursor-pointer rounded-full border border-borde disabled:cursor-not-allowed disabled:opacity-40">−</button>
          <span class="w-6 text-center font-semibold">${i.cantidad}</span>
          <button type="button" data-cambiar="${i.clave}" data-delta="1" aria-label="Agregar uno"
            class="h-9 w-9 cursor-pointer rounded-full border border-borde">+</button>
        </div>
        <p class="font-semibold text-titulo">${dinero(i.cantidad * p.precio)}</p>
      </div>
    </div>`;
  }).join('');
}

function renderBarra() {
  const barra = document.getElementById('barra-pedido');
  if (!barra) return;
  const hay = totalItems() > 0;
  barra.classList.toggle('translate-y-full', !hay);
  barra.inert = !hay;
  document.getElementById('barra-total').textContent = dinero(totalPrecio());
}

function alCambiarCarrito() {
  guardarCarrito();
  document.querySelectorAll('.contador-pedidos').forEach((el) => { el.textContent = totalItems(); });
  renderPanel();
  renderBarra();
  document.dispatchEvent(new CustomEvent('carrito:cambio'));
}

/* ---------- Tipo de pedido: Delivery o Recojo ---------- */
const tipoPedido = () => document.querySelector('input[name="tipo-pedido"]:checked').value;

function actualizarTipoPedido() {
  const recojo = tipoPedido() === 'recojo';
  inputDireccion.disabled = recojo;
  inputDireccion.placeholder = recojo ? 'No necesitas dirección para recojo' : 'Dirección de entrega';
  notaPedido.textContent = recojo
    ? `Recoge tu pedido en ${datosDelNegocio.direccion}.`
    : `Delivery: se acepta ${datosDelNegocio.metodosPago}`;
}
document.querySelectorAll('input[name="tipo-pedido"]').forEach((r) => r.addEventListener('change', actualizarTipoPedido));

/* ---------- Eventos ---------- */
document.getElementById('btn-pedidos').addEventListener('click', abrirPanelPedidos);
document.getElementById('cerrar-pedidos').addEventListener('click', cerrarPanelPedidos);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarPanelPedidos(); });
const barraBtn = document.getElementById('barra-pedido-btn');
if (barraBtn) barraBtn.addEventListener('click', abrirPanelPedidos);

listaEl.addEventListener('click', (e) => {
  const q = e.target.closest('button[data-quitar]');
  if (q) return quitarDelCarrito(q.dataset.quitar);
  const c = e.target.closest('button[data-cambiar]');
  if (c) cambiarCantidad(c.dataset.cambiar, Number(c.dataset.delta));
});

document.getElementById('enviar-pedido').addEventListener('click', () => {
  if (carrito.length === 0) return;
  const nombre = document.getElementById('ped-nombre').value.trim();
  const direccion = inputDireccion.value.trim();
  const comentarios = document.getElementById('ped-comentarios').value.trim();
  const recojo = tipoPedido() === 'recojo';

  if (!nombre || (!recojo && !direccion)) {
    alert(recojo ? 'Por favor escribe tu nombre.' : 'Por favor completa tu nombre y dirección.');
    return;
  }

  const lineas = carrito.map((i) => {
    const p = PRODUCTOS[i.clave];
    return `• ${i.cantidad} x ${p.nombre} (${dinero(i.cantidad * p.precio)})`;
  }).join('\n');
  const saludo = recojo ? MENSAJES.pedidoSaludoRecojo : MENSAJES.pedidoSaludoDelivery;
  const datosCliente = recojo
    ? `*Tipo de pedido:* Recojo en el local\n*Nombre:* ${nombre}`
    : `*Tipo de pedido:* Delivery\n*Nombre:* ${nombre}\n*Dirección:* ${direccion}`;

  let mensaje = `${saludo}\n\n${lineas}\n\n*Total:* ${dinero(totalPrecio())}\n\n${datosCliente}`;
  if (comentarios) mensaje += `\n*Comentarios:* ${comentarios}`;
  mensaje += `\n\n${MENSAJES.pedidoCierre}`;

  abrirWhatsApp(mensaje);

  // Pedido enviado: se vacía el carrito y se cierra el panel
  document.getElementById('ped-comentarios').value = '';
  vaciarCarrito();
  cerrarPanelPedidos();
});

/* ---------- Inicio ---------- */
carrito = leerCarritoGuardado();
actualizarTipoPedido();
alCambiarCarrito();