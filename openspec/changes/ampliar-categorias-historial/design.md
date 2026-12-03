# Design

## Context

El proyecto base consta de `index.html`, `aventura.js` e `incidencias.js`, con una gramática única (`gramaticaIncidencias`) evaluada mediante `new Aventura("es")`, `fijarGramatica(...)`, `probarGramatica(...)` y `expandirGramatica(...)`. Véase `proposal.md` para la motivación del cambio.

## Goals / Non-Goals

**Goals:**
- Mantener JavaScript vanilla y una arquitectura modular sin dependencias externas adicionales.
- Organizar las reglas de Aventura.js por categoría dentro de una única gramática coherente (`inicio`, `inicioHardware`, `inicioRed`, `inicioSoftware`).
- Separar la lógica de historial en un módulo dedicado (`historial.js`) desacoplado de la gramática.
- Diferenciar visualmente el ticket actual, el nivel de prioridad y el historial mediante `styles.css`.

**Non-Goals:**
- Persistencia en `localStorage` o backend (el historial vive en memoria durante la sesión).
- Edición manual de tickets o exportación a CSV/PDF.

## Decisions

1. **Subreglas en una sola gramática vs. tres gramáticas separadas:**
   Se opta por una única `gramaticaIncidencias` con puntos de entrada por categoría (`inicioHardware`, `inicioRed`, `inicioSoftware` e `inicio`).
   *Alternativa descartada:* Crear tres objetos de gramática independientes, lo que duplicaría reglas compartidas (`prioridad`, `usuario`, `contexto`, `notaTecnica`).
   Con una única gramática, `probarGramatica()` valida todas las ramas en una sola llamada y `expandirGramatica(reglaInicio)` selecciona la categoría de forma directa.

2. **Módulo `historial.js` separado de `incidencias.js`:**
   La gestión del array acotado a 5 elementos (`unshift` + `slice(0, 5)`) y el renderizado del DOM (`#historial-lista`) se encapsulan en `historial.js` exponiendo funciones simples (`agregarAlHistorial`, `limpiarHistorial`, `obtenerHistorial`).
   *Alternativa descartada:* Mezclar el estado del historial dentro de `incidencias.js`, lo que acoplaría la gramática con la manipulación de la lista HTML.

3. **Estilos dedicados en `styles.css`:**
   Se añade una hoja de estilos limpia con badges de prioridad (`BAJA`, `MEDIA`, `ALTA`, `CRÍTICA`) y tarjetas para el ticket actual y el historial.

## Risks / Trade-offs

- [Etiquetas sin definir en subreglas nuevas] → Mitigación: Ejecutar `probarGramatica()` al inicializar y verificar todas las categorías (`Todas`, `Hardware`, `Red`, `Software`) mediante pruebas en Node.js y navegador.
- [Acoplamiento de scripts globales sin bundler] → Mitigación: Cargar en `index.html` en orden explícito (`aventura.js` → `historial.js` → `incidencias.js`) y proteger las referencias al DOM cuando no exista `document`.
