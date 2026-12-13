/* ==================================================================
   carta.js — dibuja la carta por secciones, buscador y botones
   No hace falta editarlo para cada cliente.
   ================================================================== */

const contenidoCarta = document.getElementById('carta-contenido');
const chipsCarta = document.getElementById('carta-chips');
const buscadorCarta = document.getElementById('buscador');
const sinResultados = document.getElementById('sin-resultados');

const CHIP_BASE = 'shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold transition';
const CHIP_OFF = 'border-titulo/40 text-titulo hover:bg-titulo/10';
const CHIP_ON = 'border-titulo bg-titulo text-papel';

/* Botón "Agregar" o contador (− 2 +) de cada opción */
function controlHTML(clave) {
  const n = cantidadDe(clave);
  if (n === 0) {
    return `<button type="button" data-accion="agregar" data-clave="${clave}"
      class="cursor-pointer rounded-full bg-dorado px-5 py-1.5 text-sm font-semibold text-rojo-oscuro transition hover:bg-dorado-claro">Agregar</button>`;
  }
  return `<div class="flex items-center rounded-full bg-rojo-oscuro text-white">
    <button type="button" data-accion="menos" data-clave="${clave}" aria-label="Quitar uno" class="h-9 w-9 cursor-pointer text-lg">−</button>
    <span class="w-6 text-center text-sm font-semibold">${n}</span>
    <button type="button" data-accion="mas" data-clave="${clave}" aria-label="Agregar uno" class="h-9 w-9 cursor-pointer text-lg">+</button>
  </div>`;
}

function opcionHTML(op) {
  const etiqueta = op.etiqueta ? `<span class="text-sm text-suave">${op.etiqueta}</span> ` : '';
  return `<div class="flex items-center justify-between gap-3">
    <span>${etiqueta}<span class="font-semibold text-titulo">${dinero(op.precio)}</span></span>
    <div data-control="${op.clave}">${controlHTML(op.clave)}</div>
  </div>`;
}

function itemHTML(cat, it) {
  const foto = it.img
    ? `<img src="${it.img}" alt="${it.nombre}" loading="lazy" class="h-24 w-24 shrink-0 rounded-xl object-cover sm:h-28 sm:w-28">`
    : '';
  return `<li data-busqueda="${plano(`${it.nombre} ${it.desc} ${cat.nombre}`)}" class="py-4">
    <div class="flex gap-4">
      <div class="min-w-0 flex-1">
        <h3 class="font-semibold text-tinta">${it.nombre}</h3>
        ${it.desc ? `<p class="mt-0.5 text-sm text-suave">${it.desc}</p>` : ''}
        <div class="mt-3 flex flex-col gap-2">${it.opciones.map(opcionHTML).join('')}</div>
      </div>
      ${foto}
    </div>
  </li>`;
}

function seccionHTML(cat) {
  return `<section id="cat-${cat.id}" data-categoria="${cat.id}" class="scroll-mt-32 pt-8">
    <h2 class="border-b-2 border-dorado pb-2 font-titulo text-2xl font-bold text-titulo">${cat.nombre}</h2>
    ${cat.descripcion ? `<p class="mt-2 text-sm text-suave">${cat.descripcion}</p>` : ''}
    <ul class="divide-y divide-borde">${cat.items.map((it) => itemHTML(cat, it)).join('')}</ul>
  </section>`;
}

contenidoCarta.innerHTML = CATALOGO.map(seccionHTML).join('');
chipsCarta.innerHTML = CATALOGO
  .map((c) => `<a href="#cat-${c.id}" data-chip="${c.id}" class="${CHIP_BASE} ${CHIP_OFF}">${c.nombre}</a>`)
  .join('');

/* ---------- Agregar / quitar ---------- */
contenidoCarta.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-accion]');
  if (!b) return;
  const clave = b.dataset.clave;
  cambiarCantidad(clave, b.dataset.accion === 'menos' ? -1 : 1);
  const nuevo = contenidoCarta.querySelector(`[data-control="${clave}"] button[data-accion="mas"], [data-control="${clave}"] button[data-accion="agregar"]`);
  if (nuevo) nuevo.focus();
});

document.addEventListener('carrito:cambio', () => {
  contenidoCarta.querySelectorAll('[data-control]').forEach((el) => { el.innerHTML = controlHTML(el.dataset.control); });
});

/* ---------- Buscador ---------- */
buscadorCarta.addEventListener('input', () => {
  const q = plano(buscadorCarta.value.trim());
  let visibles = 0;
  contenidoCarta.querySelectorAll('section[data-categoria]').forEach((sec) => {
    let n = 0;
    sec.querySelectorAll('li[data-busqueda]').forEach((li) => {
      const ok = !q || li.dataset.busqueda.includes(q);
      li.classList.toggle('hidden', !ok);
      if (ok) n++;
    });
    sec.classList.toggle('hidden', n === 0);
    visibles += n;
  });
  sinResultados.classList.toggle('hidden', visibles > 0);
});

/* ---------- Resalta la categoría que se está viendo ---------- */
function marcarChip(id) {
  chipsCarta.querySelectorAll('[data-chip]').forEach((chip) => {
    const on = chip.dataset.chip === id;
    CHIP_ON.split(' ').forEach((c) => chip.classList.toggle(c, on));
    CHIP_OFF.split(' ').forEach((c) => chip.classList.toggle(c, !on));
    if (on) chipsCarta.scrollTo({ left: chip.offsetLeft - chipsCarta.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' });
  });
}
if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => { if (en.isIntersecting) marcarChip(en.target.dataset.categoria); });
  }, { rootMargin: '-140px 0px -65% 0px' });
  contenidoCarta.querySelectorAll('section[data-categoria]').forEach((s) => observador.observe(s));
}

/* Si llegas desde el inicio con #cat-sopas, baja a esa sección */
if (location.hash) {
  const destino = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (destino) destino.scrollIntoView();
}