/* ==================================================================
   comun.js — utilidades, catálogo, cabecera y pie (todas las páginas)
   No hace falta editarlo para cada cliente.
   ================================================================== */

const slug = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const plano = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const dinero = (n) => `${datosDelNegocio.moneda} ${Number(n).toFixed(2)}`;
const PAGINA = document.body.dataset.pagina || 'inicio';
const imagen = (clave) => ((datosDelNegocio.imagenes || {})[clave] || '');   // ruta de una imagen del config

function enlaceWhatsApp(texto = '') {
  return `https://wa.me/${datosDelNegocio.whatsapp}` + (texto ? `?text=${encodeURIComponent(texto)}` : '');
}
function abrirWhatsApp(texto) { window.open(enlaceWhatsApp(texto), '_blank'); }

function telefonosHTML() {
  return (datosDelNegocio.telefonos || [])
    .map((t) => String(t).trim()).filter(Boolean)
    .map((t) => `<a href="tel:${t}" class="transition hover:text-dorado">${t}</a>`)
    .join(' / ');
}

/* ---------- Catálogo: normaliza la carta y genera los ids ---------- */
const PRODUCTOS = {};   // clave -> { nombre, precio }
const CATALOGO = cartaDelNegocio.map((cat) => {
  const catId = slug(cat.categoria);
  return {
    id: catId,
    nombre: cat.categoria,
    descripcion: cat.descripcion || '',
    items: (cat.items || []).map((it) => {
      const base = `${catId}-${slug(it.nombre)}`;
      const lista = it.variantes && it.variantes.length ? it.variantes : [{ etiqueta: '', precio: it.precio }];
      const opciones = lista.map((v) => {
        let clave = v.etiqueta ? `${base}-${slug(v.etiqueta)}` : base;
        while (PRODUCTOS[clave]) clave += '-x';          // evita ids repetidos
        const precio = Number(v.precio) || 0;
        PRODUCTOS[clave] = { nombre: v.etiqueta ? `${it.nombre} (${v.etiqueta})` : it.nombre, precio };
        return { clave, etiqueta: v.etiqueta || '', precio };
      });
      return { nombre: it.nombre, desc: it.desc || '', img: it.img || '', opciones };
    })
  };
});

/* ---------- Menú de navegación ---------- */
const MENU = [
  { texto: 'Inicio',    href: 'index.html',                pagina: 'inicio' },
  { texto: 'Carta',     href: 'carta.html',                pagina: 'carta' },
  { texto: 'Reservas',  href: 'reservas.html',             pagina: 'reservas' },
  { texto: 'Ubicación', href: 'reservas.html#ubicacion',   pagina: 'ubicacion' }
];

function construirCabecera() {
  const cab = document.getElementById('cabecera');
  if (!cab) return;
  cab.className = 'sticky top-0 z-50 bg-rojo-oscuro text-white shadow-md';
  const enlace = (m, extra = '') =>
    `<a href="${m.href}" class="${m.pagina === PAGINA ? 'text-dorado' : 'text-white hover:text-dorado'} font-medium transition ${extra}">${m.texto}</a>`;
  const logo = imagen('logo')
    ? `<img src="${imagen('logo')}" alt="" class="h-10 w-10 rounded-full object-cover ring-2 ring-dorado" onerror="this.remove()">`
    : '';
  cab.innerHTML = `
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
      <a href="index.html" class="flex min-w-0 items-center gap-3">
        ${logo}
        <span class="font-titulo text-lg font-bold leading-tight text-dorado sm:text-xl">${datosDelNegocio.nombre}</span>
      </a>
      <nav class="hidden items-center gap-8 md:flex" aria-label="Principal">
        ${MENU.map((m) => enlace(m)).join('')}
      </nav>
      <div class="flex items-center gap-2">
        <button id="btn-pedidos" type="button"
          class="shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-dorado px-4 py-1.5 text-sm font-semibold text-rojo-oscuro transition hover:bg-dorado-claro">
          Mi pedido (<span class="contador-pedidos">0</span>)
        </button>
        <button id="btn-menu" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu-movil"
          class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg hover:bg-white/10 md:hidden">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>
    <div id="menu-movil" class="hidden border-t border-white/10 md:hidden">
      <nav class="mx-auto flex max-w-6xl flex-col px-4 py-2" aria-label="Menú móvil">
        ${MENU.map((m) => enlace(m, 'py-3')).join('')}
      </nav>
    </div>`;

  const btn = document.getElementById('btn-menu');
  const menu = document.getElementById('menu-movil');
  btn.addEventListener('click', () => {
    const abierto = menu.classList.toggle('hidden') === false;
    btn.setAttribute('aria-expanded', String(abierto));
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.classList.add('hidden'); });
}

function construirPie() {
  const pie = document.getElementById('pie');
  if (!pie) return;
  const d = datosDelNegocio;
  pie.className = 'bg-rojo-oscuro text-white/90';
  const redes = [['Facebook', d.redes && d.redes.facebook], ['Instagram', d.redes && d.redes.instagram]]
    .filter(([, url]) => url)
    .map(([n, url]) => `<a href="${url}" target="_blank" rel="noopener" class="transition hover:text-dorado">${n}</a>`)
    .join(' · ');
  const tel = telefonosHTML();
  pie.innerHTML = `
    <div class="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm md:grid-cols-3">
      <div>
        <p class="font-titulo text-2xl font-bold text-dorado">${d.nombre}</p>
        <p class="mt-2 text-white/70">${d.lema || ''}</p>
      </div>
      <div>
        <p class="mb-2 font-semibold text-dorado">Visítanos</p>
        <p>${d.direccion}</p>
        <p class="mt-1">${d.horarios}</p>
      </div>
      <div>
        <p class="mb-2 font-semibold text-dorado">Contacto</p>
        ${tel ? `<p>${tel}</p>` : ''}
        <p class="mt-1"><a href="${enlaceWhatsApp()}" target="_blank" rel="noopener" class="transition hover:text-dorado">Escríbenos por WhatsApp</a></p>
        ${redes ? `<p class="mt-1">${redes}</p>` : ''}
      </div>
    </div>
    <div class="border-t border-white/10 py-4 text-center text-xs text-white/60">© ${new Date().getFullYear()} ${d.nombre}</div>`;
}

/* ---------- Rellena textos marcados con data-dato en el HTML ---------- */
function ocultar(el) { (el.closest('[data-opcional]') || el).classList.add('hidden'); }

function rellenarDatos() {
  document.querySelectorAll('[data-dato]').forEach((el) => {
    const v = datosDelNegocio[el.dataset.dato];
    if (v) el.textContent = v; else ocultar(el);
  });
  document.querySelectorAll('[data-telefonos]').forEach((el) => {
    const h = telefonosHTML();
    if (h) el.innerHTML = h; else ocultar(el);
  });
  document.querySelectorAll('[data-logo]').forEach((img) => {
    if (imagen('logo')) { img.addEventListener('error', () => img.classList.add('hidden')); img.src = imagen('logo'); }
    else img.classList.add('hidden');
  });
  const tit = document.body.dataset.titulo;
  if (tit) document.title = `${tit} | ${datosDelNegocio.nombre}`;
  const desc = document.querySelector('meta[name="description"]');
  if (desc && datosDelNegocio.descripcion) desc.setAttribute('content', datosDelNegocio.descripcion);
}

/* ---------- Imágenes de portada (data-imagen="..." en el HTML) ----------
   La ruta sale de datosDelNegocio.imagenes. Si falta o no carga, se quita
   la imagen y su capa oscura (data-imagen-capa) y queda el fondo de color. */
function aplicarImagenes() {
  document.querySelectorAll('img[data-imagen]').forEach((img) => {
    const clave = img.dataset.imagen;
    const quitar = () => {
      img.remove();
      document.querySelectorAll(`[data-imagen-capa="${clave}"]`).forEach((capa) => capa.remove());
    };
    if (!imagen(clave)) return quitar();
    img.addEventListener('error', quitar);
    img.src = imagen(clave);
  });
}

construirCabecera();
construirPie();
rellenarDatos();
aplicarImagenes();