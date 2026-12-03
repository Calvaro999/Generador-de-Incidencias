const LIMITE_HISTORIAL = 5;
let historialTickets = [];

/**
 * Extrae el nivel de prioridad normalizado para aplicar estilos CSS.
 */
function extraerPrioridad(ticket) {
  if (typeof ticket !== "string") return "media";
  if (ticket.startsWith("[CRÍTICA]")) return "critica";
  if (ticket.startsWith("[ALTA]")) return "alta";
  if (ticket.startsWith("[MEDIA]")) return "media";
  if (ticket.startsWith("[BAJA]")) return "baja";
  return "media";
}

/**
 * Añade un ticket al inicio del historial manteniendo un máximo de 5 elementos.
 */
function agregarAlHistorial(ticket) {
  if (!ticket) return obtenerHistorial();
  historialTickets.unshift(ticket);
  if (historialTickets.length > LIMITE_HISTORIAL) {
    historialTickets = historialTickets.slice(0, LIMITE_HISTORIAL);
  }
  renderizarHistorial();
  return obtenerHistorial();
}

/**
 * Vacía el historial de tickets y actualiza la vista.
 */
function limpiarHistorial() {
  historialTickets = [];
  renderizarHistorial();
  return obtenerHistorial();
}

/**
 * Devuelve una copia del historial actual.
 */
function obtenerHistorial() {
  return historialTickets.slice();
}

/**
 * Renderiza la lista del historial en el elemento #historial-lista.
 */
function renderizarHistorial() {
  if (typeof document === "undefined") return;
  const lista = document.getElementById("historial-lista");
  if (!lista) return;

  lista.replaceChildren();

  if (historialTickets.length === 0) {
    const vacio = document.createElement("li");
    vacio.className = "historial-vacio";
    vacio.textContent = "No hay tickets en el historial.";
    lista.appendChild(vacio);
    return;
  }

  historialTickets.forEach((ticket, indice) => {
    const item = document.createElement("li");
    const prioridad = extraerPrioridad(ticket);
    item.className = `historial-item prioridad-${prioridad}`;

    const etiqueta = document.createElement("span");
    etiqueta.className = "historial-indice";
    etiqueta.textContent = `#${indice + 1}`;

    const texto = document.createElement("span");
    texto.className = "historial-texto";
    texto.textContent = ticket;

    item.appendChild(etiqueta);
    item.appendChild(texto);
    lista.appendChild(item);
  });
}
