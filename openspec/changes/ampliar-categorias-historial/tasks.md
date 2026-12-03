# Tasks

## 1. Módulo de gramática por categorías (`incidencias.js`)

- [x] 1.1 Ampliar `incidencias.js` con subreglas por categoría (`inicioHardware`, `inicioRed`, `inicioSoftware`, además de `inicio` para "Todas"), manteniendo `new Aventura("es")`, `fijarGramatica(...)`, `probarGramatica(...)` y `expandirGramatica(...)`, y verificar con Node.js que todas las categorías expanden sin referencias rotas.

## 2. Módulo de interfaz HTML (`index.html`)

- [x] 2.1 Actualizar `index.html` con el selector de categoría (`<select id="select-categoria">` con opciones `Todas`, `Hardware`, `Red`, `Software`), el contenedor del historial (`#historial-lista`), el botón `#btn-limpiar` y los enlaces a `styles.css` y `historial.js`, verificando la estructura DOM válida.

## 3. Módulo de lógica de historial (`historial.js` + integración)

- [x] 3.1 Implementar en `historial.js` la lógica modular de historial (máximo 5 elementos, el más reciente arriba, botón limpiar historial) e integrarla con el selector de categoría en `incidencias.js`, verificando con Node.js el límite de 5 elementos, la preservación del historial al cambiar categoría y la limpieza.

## 4. Módulo de estilos (`styles.css`) y verificación integral

- [x] 4.1 Añadir estilos limpios en `styles.css` para diferenciar visualmente el ticket actual, los badges de prioridad (`BAJA`, `MEDIA`, `ALTA`, `CRÍTICA`) y el historial, y verificar la carga completa en servidor local/navegador sin errores de consola.
