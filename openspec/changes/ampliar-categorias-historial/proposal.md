# Proposal

## Why

El generador actual de incidencias de soporte técnico produce tickets aleatorios sin posibilidad de filtrar por área técnica ni de consultar los últimos tickets generados. Ampliar el panel con filtrado por categoría e historial visible convierte el prototipo en una herramienta útil para un equipo de CAU/Helpdesk sin romper la gramática existente basada en Aventura.js.

## What Changes

- Añadir un selector de categoría de incidencia (`Todas`, `Hardware`, `Red`, `Software`) en la interfaz y subreglas específicas en `incidencias.js` (`inicioHardware`, `inicioRed`, `inicioSoftware` e `inicio`).
- Mantener la compatibilidad completa con `new Aventura("es")`, `fijarGramatica(...)`, `probarGramatica(...)` y `expandirGramatica(...)`.
- Añadir un historial visible en pantalla con los últimos 5 tickets generados (mostrando el más reciente en la parte superior) y un botón para limpiar dicho historial.
- Añadir estilos en `styles.css` para diferenciar visualmente el ticket actual, las etiquetas de prioridad y la lista del historial.

## Capabilities

### New Capabilities

- `filtro-categorias`: Permite elegir la categoría de la incidencia generada (`Todas`, `Hardware`, `Red`, `Software`) mediante subreglas dedicadas en la gramática de Aventura.js.
- `historial-tickets`: Mantiene y muestra en pantalla los últimos 5 tickets generados (ordenados del más reciente al más antiguo) con un botón para limpiar el historial.

### Modified Capabilities

<!-- Ninguna capacidad previa registrada en openspec/specs/ -->

## Impact

- `incidencias.js`: Ampliación modular de la gramática con subreglas por categoría y función de generación parametrizada por categoría.
- `index.html`: Incorporación del selector `<select>` de categoría, contenedor del historial (`<ul>`) y botón de limpiar historial, además del enlace a `styles.css`.
- `historial.js`: Nuevo módulo en JavaScript vanilla para gestionar la cola acotada de los últimos 5 tickets y su renderizado en el DOM.
- `styles.css`: Nueva hoja de estilos para el panel de CAU/Helpdesk.
