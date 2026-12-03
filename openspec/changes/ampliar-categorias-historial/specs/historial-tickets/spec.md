# Spec Delta: historial-tickets

## Purpose

Mantiene un historial visible en pantalla con los últimos 5 tickets generados para facilitar su consulta durante la sesión de soporte técnico.

## ADDED Requirements

### Requirement: Límite de 5 tickets en el historial
The system SHALL store and display at most the 5 most recently generated tickets, ordered from newest to oldest.

#### Scenario: Se supera el límite de 5 tickets
- **WHEN** el usuario genera un sexto ticket teniendo ya 5 tickets en el historial
- **THEN** el ticket más reciente se inserta al principio de la lista y el ticket más antiguo se elimina, manteniendo exactamente 5 elementos

### Requirement: Limpieza del historial
The system SHALL provide a "Limpiar historial" action that clears all entries from the visible history list.

#### Scenario: Pulsar el botón Limpiar historial
- **WHEN** el usuario pulsa el botón "Limpiar historial"
- **THEN** la lista del historial queda vacía y muestra un mensaje indicando que no hay tickets en el historial
