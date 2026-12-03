# Spec Delta: filtro-categorias

## Purpose

Permite al técnico de soporte filtrar la generación de incidencias por categoría técnica (`Todas`, `Hardware`, `Red`, `Software`) manteniendo el motor de gramáticas libres de contexto de Aventura.js.

## ADDED Requirements

### Requirement: Selector de categoría de incidencia
The system SHALL provide a category selector with options `Todas`, `Hardware`, `Red`, and `Software`, defaulting to `Todas`.

#### Scenario: Generación en categoría específica
- **WHEN** el usuario selecciona `Hardware`, `Red` o `Software` y pulsa el botón de nueva incidencia
- **THEN** el sistema genera un ticket utilizando exclusivamente la subregla correspondiente a la categoría seleccionada

#### Scenario: Generación en categoría Todas
- **WHEN** el usuario selecciona `Todas` y pulsa el botón de nueva incidencia
- **THEN** el sistema genera un ticket utilizando la regla general que combina todas las categorías

### Requirement: Cambio de categoría sin pérdida de estado
The system SHALL preserve the existing ticket history when the user changes the selected category.

#### Scenario: Cambio de categoría tras generar tickets
- **WHEN** el usuario cambia el selector de `Todas` a `Red` después de haber generado tickets previos
- **THEN** el historial existente permanece intacto hasta que el usuario genere un nuevo ticket o limpie el historial
