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

const REGLAS_CATEGORIA = {
  todas: "inicio",
  hardware: "inicioHardware",
  red: "inicioRed",
  software: "inicioSoftware"
};

const gramaticaIncidencias = {
  inicio: [
    "<inicioHardware>",
    "<inicioRed>",
    "<inicioSoftware>"
  ],
  inicioHardware: [
    "[<prioridad>] [Hardware] (<usuario>) <equipoHardware> <falloHardware> <contexto>. Nota técnica: <notaTecnica>."
  ],
  inicioRed: [
    "[<prioridad>] [Red] (<usuario>) <equipoRed> <falloRed> <contexto>. Nota técnica: <notaTecnica>."
  ],
  inicioSoftware: [
    "[<prioridad>] [Software] (<usuario>) <equipoSoftware> <falloSoftware> <contexto>. Nota técnica: <notaTecnica>."
  ],
  prioridad: [
    "BAJA",
    "MEDIA",
    "ALTA",
    "CRÍTICA"
  ],
  usuario: [
    "un docente",
    "un administrativo",
    "el técnico de guardia",
    "la dirección del centro",
    "un alumno de prácticas"
  ],
  equipoHardware: [
    "El portátil de contabilidad",
    "La impresora multifunción de secretaría",
    "El equipo de recepción",
    "El proyector de la sala de reuniones"
  ],
  equipoRed: [
    "El punto de acceso del pasillo norte",
    "El switch del aula de informática",
    "La impresora de red del aula 3",
    "El router principal del edificio"
  ],
  equipoSoftware: [
    "El ordenador de dirección",
    "El terminal de biblioteca",
    "El portátil de contabilidad",
    "El servidor de aplicaciones internas"
  ],
  falloHardware: [
    "no responde al pulsar el botón de encendido",
    "emite un pitido continuo y no da señal de vídeo",
    "presenta sobrecalentamiento y se apaga solo",
    "tiene la fuente de alimentación dañada y parpadea el LED"
  ],
  falloRed: [
    "pierde la conexión Wi-Fi cada pocos minutos",
    "no obtiene dirección IP por DHCP",
    "muestra latencia extrema al acceder a la red interna",
    "tiene el puerto Ethernet sin enlace físico"
  ],
  falloSoftware: [
    "muestra un error de permiso al imprimir",
    "se queda bloqueado al abrir el navegador",
    "lanza un error de certificado al acceder a la intranet",
    "cierra la sesión inesperadamente tras iniciar la aplicación"
  ],
  contexto: [
    "después de una actualización automática",
    "cuando se conecta al monitor externo",
    "justo antes de una reunión importante",
    "tras cambiar el cable de red"
  ],
  notaTecnica: [
    "se verificó el cableado y la alimentación eléctrica",
    "se renovó la dirección IP mediante DHCP",
    "se limpió la caché del navegador y se reinició el servicio",
    "se realizó un reinicio en frío y se revisaron los registros del sistema"
  ]
};

function obtenerReglaCategoria(categoria) {
  const clave = (categoria || "todas").toLowerCase();
  return REGLAS_CATEGORIA[clave] || REGLAS_CATEGORIA.todas;
}

function generarIncidencia(categoria) {
  const aventura = new Aventura("es");
  aventura.fijarGramatica(gramaticaIncidencias);
  aventura.probarGramatica(gramaticaIncidencias);

  const reglaInicio = obtenerReglaCategoria(categoria);
  const incidencia = aventura.expandirGramatica(reglaInicio);
  console.log(incidencia);

  if (typeof document !== "undefined") {
    const salida = document.getElementById("ticket-salida");
    if (salida) {
      salida.textContent = incidencia;
      const prioridad = typeof extraerPrioridad === "function" ? extraerPrioridad(incidencia) : "media";
      salida.className = `ticket-texto prioridad-${prioridad}`;
    }
  }

  if (typeof agregarAlHistorial === "function") {
    agregarAlHistorial(incidencia);
  }

  return incidencia;
}

if (typeof document !== "undefined") {
  const botonGenerar = document.getElementById("btn-generar");
  if (botonGenerar) {
    botonGenerar.addEventListener("click", () => {
      const selector = document.getElementById("select-categoria");
      const categoria = selector ? selector.value : "todas";
      generarIncidencia(categoria);
    });
  }

  const botonLimpiar = document.getElementById("btn-limpiar");
  if (botonLimpiar && typeof limpiarHistorial === "function") {
    botonLimpiar.addEventListener("click", limpiarHistorial);
  }

  generarIncidencia("todas");
}
