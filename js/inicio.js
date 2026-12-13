/* inicio.js — portada: destacados, índice de la carta y "quiénes somos" */

/* Tres ideas. Si tienen foto (destacados[].img), se muestran como tarjetas con
   el número sobre la foto; sin foto, quedan en el estilo de solo texto. */
const cajaDestacados = document.getElementById('inicio-destacados');
cajaDestacados.innerHTML = (datosDelNegocio.destacados || []).map((d, i) => {
  const num = String(i + 1).padStart(2, '0');
  const foto = d.img ? `
    <div data-foto class="relative aspect-[16/10] overflow-hidden rounded-2xl bg-superficie md:aspect-[4/3]">
      <img src="${d.img}" alt="${d.titulo}" loading="lazy" class="h-full w-full object-cover transition duration-500 group-hover:scale-105">
      <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>
      <span class="absolute bottom-3 left-4 font-titulo text-2xl font-bold tracking-widest text-dorado text-shadow-lg">${num}</span>
    </div>` : '';
  return `
  <article class="group">
    ${foto}
    <div data-cuerpo class="${d.img ? 'pt-5' : 'border-t border-titulo/40 pt-5'}">
      <span data-num class="${d.img ? 'hidden ' : ''}font-titulo text-sm tracking-widest text-titulo">${num}</span>
      <h3 class="mt-2 font-titulo text-2xl font-bold text-tinta">${d.titulo}</h3>
      <p class="mt-2 text-suave">${d.texto}</p>
    </div>
  </article>`;
}).join('');

/* Si una foto no carga, esa idea vuelve al estilo de solo texto */
function sinFotoDestacado(img) {
  const art = img.closest('article');
  art.querySelector('[data-foto]').remove();
  art.querySelector('[data-num]').classList.remove('hidden');
  art.querySelector('[data-cuerpo]').className = 'border-t border-titulo/40 pt-5';
}
cajaDestacados.querySelectorAll('[data-foto] img').forEach((img) => {
  img.addEventListener('error', () => sinFotoDestacado(img));
  if (img.complete && img.naturalWidth === 0) sinFotoDestacado(img);
});

/* Índice de la carta: nombre ........ desde S/ 16 →
   Muestra solo las primeras secciones (datosDelNegocio.categoriasEnInicio, por defecto 5).
   Si hay más, aparece una fila final con "…" que lleva a la carta completa. */
const LIMITE_INICIO = Number(datosDelNegocio.categoriasEnInicio) || 5;
const categoriasInicio = CATALOGO.slice(0, LIMITE_INICIO);
const categoriasOcultas = CATALOGO.length - categoriasInicio.length;

const filasInicio = categoriasInicio.map((c) => {
  const precios = c.items.flatMap((it) => it.opciones.map((o) => o.precio));
  const minimo = precios.length ? Math.min(...precios) : 0;
  const nota = minimo > 0
    ? `desde ${dinero(minimo)}`
    : `${c.items.length} ${c.items.length === 1 ? 'plato' : 'platos'}`;
  return `
  <a href="carta.html#cat-${c.id}" class="group flex items-baseline gap-3 border-b border-borde py-5">
    <span class="font-titulo text-2xl text-tinta transition group-hover:text-titulo md:text-3xl">${c.nombre}</span>
    <span class="mb-2 flex-1 self-end border-b border-dotted border-suave/60"></span>
    <span class="whitespace-nowrap text-sm text-suave">${nota}</span>
    <span class="text-titulo transition group-hover:translate-x-1">→</span>
  </a>`;
});

if (categoriasOcultas > 0) {
  filasInicio.push(`
  <a href="carta.html" class="group flex items-center gap-3 border-b border-borde py-5 text-suave transition hover:text-titulo">
    <span class="font-titulo text-2xl tracking-widest md:text-3xl">…</span>
    <span class="flex-1 text-sm">y ${categoriasOcultas} ${categoriasOcultas === 1 ? 'sección más' : 'secciones más'} en la carta</span>
    <span class="text-titulo transition group-hover:translate-x-1">→</span>
  </a>`);
}

document.getElementById('inicio-categorias').innerHTML = filasInicio.join('');

/* Quiénes somos: con foto si hay (imagenes.local), centrado si no */
const nos = datosDelNegocio.nosotros || {};
const cajaNosotros = document.getElementById('nosotros-caja');
const fotoNosotros = document.getElementById('nosotros-foto');
document.getElementById('nosotros-titulo').textContent = nos.titulo || 'Quiénes somos';
document.getElementById('nosotros-texto').innerHTML = (nos.parrafos || [])
  .map((p) => `<p class="mt-4 text-lg leading-relaxed text-white/85">${p}</p>`).join('');

function sinFotoNosotros() {
  fotoNosotros.classList.add('hidden');
  cajaNosotros.className = 'mx-auto grid max-w-3xl items-center gap-10 py-16';
}
if (imagen('local')) {
  const img = fotoNosotros.querySelector('img');
  img.addEventListener('error', sinFotoNosotros);
  img.src = imagen('local');
  fotoNosotros.classList.remove('hidden');
  cajaNosotros.className = 'mx-auto grid max-w-6xl items-center gap-10 py-16 md:grid-cols-2';
} else {
  sinFotoNosotros();
}