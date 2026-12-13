/* reservas.js — formulario de reservas y ubicación */

const formReserva = document.getElementById('form-reserva');
const selectTipo = document.getElementById('res-tipo');
const inputPersonas = document.getElementById('res-personas');
const inputFecha = document.getElementById('res-fecha');
const avisoReserva = document.getElementById('res-aviso');

selectTipo.innerHTML = TIPOS_RESERVA.map((t) => `<option value="${t.nombre}">${t.nombre}</option>`).join('');

function actualizarTipoReserva() {
  const tipo = TIPOS_RESERVA.find((t) => t.nombre === selectTipo.value);
  if (!tipo) return;
  inputPersonas.min = tipo.minimo;
  if (Number(inputPersonas.value) < tipo.minimo) inputPersonas.value = tipo.minimo;
  avisoReserva.textContent = tipo.aviso;
  avisoReserva.classList.toggle('hidden', !tipo.aviso);
}
selectTipo.addEventListener('change', actualizarTipoReserva);
actualizarTipoReserva();

// No permitir fechas pasadas (fecha local, no UTC)
const hoy = new Date();
inputFecha.min = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`;

// Horario de reservas (opcional): limita la hora a lo que atiende el local
const horarioRes = datosDelNegocio.horarioReservas;
if (horarioRes && horarioRes.desde && horarioRes.hasta) {
  const inputHora = document.getElementById('res-hora');
  const nota = document.getElementById('res-hora-nota');
  inputHora.min = horarioRes.desde;
  inputHora.max = horarioRes.hasta;
  nota.textContent = `Reservamos entre las ${horarioRes.desde} y las ${horarioRes.hasta}.`;
  nota.classList.remove('hidden');
}

formReserva.addEventListener('submit', (e) => {
  e.preventDefault();
  const [a, m, d] = inputFecha.value.split('-');
  const comentarios = document.getElementById('res-comentarios').value.trim();

  let mensaje =
    `${MENSAJES.reservaSaludo}\n\n` +
    `*Nombre:* ${document.getElementById('res-nombre').value.trim()}\n` +
    `*Tipo de reserva:* ${selectTipo.value}\n` +
    `*Fecha:* ${d}/${m}/${a}\n` +
    `*Hora:* ${document.getElementById('res-hora').value}\n` +
    `*Personas:* ${inputPersonas.value}`;
  if (comentarios) mensaje += `\n*Comentarios:* ${comentarios}`;

  abrirWhatsApp(mensaje);
});

/* Ubicación */
// Si no hay "mapa" en el config, se busca la dirección directamente
const mapaSrc = datosDelNegocio.mapa
  || `https://www.google.com/maps?q=${encodeURIComponent(datosDelNegocio.direccion)}&output=embed`;
document.getElementById('mapa').src = mapaSrc;
document.getElementById('como-llegar').href =
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(datosDelNegocio.direccion)}`;
document.getElementById('wa-directo').href = enlaceWhatsApp();