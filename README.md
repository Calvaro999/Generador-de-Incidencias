# Generador de Incidencias de Soporte Técnico (Aventura.js + OpenSpec)

Generador automático de tickets e incidencias de soporte técnico (CAU/Helpdesk) mediante gramáticas libres de contexto con **Aventura.js**, evolucionado siguiendo el flujo de **OpenSpec** y organizado por módulos.

## Estructura modular

- [`index.html`](index.html): Interfaz del panel de CAU con selector de categoría (`Todas`, `Hardware`, `Red`, `Software`), visualización del ticket actual e historial.
- [`aventura.js`](aventura.js): Librería Aventura.js (`srsergiorodriguez/aventura`) para gramáticas libres de contexto.
- [`incidencias.js`](incidencias.js): Definición de `gramaticaIncidencias` con subreglas por categoría (`inicio`, `inicioHardware`, `inicioRed`, `inicioSoftware`), retos (`usuario`, `falloHardware`/`falloSoftware`, `notaTecnica`) y compatibilidad con la API en español (`fijarGramatica`, `probarGramatica`, `expandirGramatica`).
- [`historial.js`](historial.js): Módulo independiente que gestiona la cola acotada de los últimos 5 tickets generados, su renderizado en el DOM y la limpieza del historial.
- [`styles.css`](styles.css): Hoja de estilos para diferenciar visualmente el ticket actual, los niveles de prioridad (`BAJA`, `MEDIA`, `ALTA`, `CRÍTICA`) y el historial.
- `openspec/changes/ampliar-categorias-historial/`: Artefactos OpenSpec (`proposal.md`, `specs/`, `design.md`, `tasks.md`).

## Cómo ejecutar

1. Abre la carpeta del proyecto en Visual Studio Code y lanza **Live Server** sobre `index.html` (o sirve la carpeta con cualquier servidor HTTP estático).
2. Selecciona una categoría (`Todas`, `Hardware`, `Red`, `Software`) y pulsa **Nueva incidencia**.
3. Consulta los últimos 5 tickets en el historial o pulsa **Limpiar historial**.

## Preguntas de evaluación (OpenSpec)

1. **¿Cómo organizaste las reglas de Aventura.js en `design.md` para soportar las categorías (*Hardware*, *Red*, *Software*)?**
   Se organizaron dentro de una única gramática (`gramaticaIncidencias`) con puntos de entrada dedicados por categoría (`inicioHardware`, `inicioRed`, `inicioSoftware`) y una regla `inicio` que agrupa las tres para la opción `Todas`. De este modo se reutilizan las reglas compartidas (`prioridad`, `usuario`, `contexto`, `notaTecnica`) y `probarGramatica()` valida todas las ramas en una sola pasada.

2. **¿Qué tarea de `tasks.md` tuviste que dividir o editar manualmente tras probarla con Live Server?**
   Se mantuvo la separación modular en 4 tareas independientes (gramática en `incidencias.js`, estructura en `index.html`, lógica de historial en `historial.js` y estilos en `styles.css`), verificando además la compatibilidad de sintaxis de etiquetas `<regla>` y métodos en español sobre `Aventura.js` v2.

3. **Si mañana quisieras añadir un botón "Copiar ticket al portapapeles", ¿qué archivos de `openspec/` actualizarías primero y por qué?**
   Se actualizarían primero `proposal.md` (para declarar la nueva capacidad o cambio de alcance), `specs/` (para definir los requisitos observables y escenarios `WHEN`/`THEN` del copiado al portapapeles y su feedback visual/manejo de errores), después `design.md` (decisión técnica con `navigator.clipboard.writeText`) y por último `tasks.md` (desglose de tareas implementables y verificables).
