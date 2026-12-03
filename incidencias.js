// Compatibilidad con la API en español de Aventura.js v2
if (typeof Aventura !== "undefined") {
  if (!Aventura.prototype.fijarGramatica) {
    Aventura.prototype.fijarGramatica = function (gramatica) {
      return this.setGrammar(gramatica);
    };
  }
  if (!Aventura.prototype.probarGramatica) {
    Aventura.prototype.probarGramatica = function () {
      return this.testGrammar();
    };
  }
  if (!Aventura.prototype.expandirGramatica) {
    Aventura.prototype.expandirGramatica = function (regla) {
      return this.expandGrammar(regla);
    };
  }
}

const gramaticaIncidencias = {
  inicio: [
    "[<prioridad>] (<usuario>) <equipo> <sintoma> <contexto>. Nota técnica: <notaTecnica>."
  ],
  prioridad: [
    "BAJA",
    "MEDIA",
    "ALTA",
    "CRÍTICA"
  ],
  // Reto 1: usuario o departamento que reporta la incidencia
  usuario: [
    "un docente",
    "un administrativo",
    "el técnico de guardia",
    "la dirección del centro",
    "un alumno de prácticas"
  ],
  equipo: [
    "El portátil de contabilidad",
    "La impresora de red del aula",
    "El equipo de recepción",
    "El proyector de la sala de reuniones",
    "El punto de acceso del pasillo norte"
  ],
  // Reto 2: dividir síntoma en falloHardware y falloSoftware
  sintoma: [
    "<falloHardware>",
    "<falloSoftware>"
  ],
  falloHardware: [
    "no responde al pulsar el botón de encendido",
    "emite un pitido continuo y no da señal de vídeo",
    "presenta sobrecalentamiento y se apaga solo",
    "tiene el puerto Ethernet suelto y pierde enlace físico"
  ],
  falloSoftware: [
    "pierde la conexión Wi-Fi cada pocos minutos",
    "muestra un error de permiso al imprimir",
    "se queda bloqueado al abrir el navegador",
    "lanza un error de certificado al acceder a la intranet"
  ],
  contexto: [
    "después de una actualización automática",
    "cuando se conecta al monitor externo",
    "justo antes de una reunión importante",
    "tras cambiar el cable de red"
  ],
  // Reto 3: notas del técnico / primeras comprobaciones
  notaTecnica: [
    "se verificó el cableado y la alimentación eléctrica",
    "se renovó la dirección IP mediante DHCP",
    "se limpió la caché del navegador y se reinició el servicio",
    "se realizó un reinicio en frío y se revisaron los registros del sistema"
  ]
};

function generarIncidencia() {
  const aventura = new Aventura("es");
  aventura.fijarGramatica(gramaticaIncidencias);
  aventura.probarGramatica(gramaticaIncidencias);

  const incidencia = aventura.expandirGramatica("inicio");
  console.log(incidencia);

  if (typeof document !== "undefined") {
    const salida = document.getElementById("ticket-salida");
    if (salida) {
      salida.textContent = incidencia;
    }
  }
  return incidencia;
}

if (typeof document !== "undefined") {
  const botonGenerar = document.getElementById("btn-generar");
  if (botonGenerar) {
    botonGenerar.addEventListener("click", generarIncidencia);
  }

  // Genera una incidencia inicial al cargar la página
  generarIncidencia();
}
