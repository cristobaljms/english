## Purpose

Definir el catálogo navegable y filtrable de secciones de práctica.

## Requirements

### Requirement: Catálogo de secciones
El sistema SHALL mostrar las secciones de práctica disponibles con su título, nivel CEFR, tópico profesional, descripción, cantidad de ejercicios y duración estimada.

#### Scenario: Consultar las secciones disponibles
- **WHEN** el usuario abre el catálogo
- **THEN** el sistema muestra cada sección válida con sus metadatos y una acción para comenzar

### Requirement: Filtrado por nivel y tópico
El sistema SHALL permitir filtrar las secciones por nivel CEFR y tópico profesional, de forma independiente o combinada.

#### Scenario: Combinar filtros
- **WHEN** el usuario selecciona el nivel C1 y el tópico software architecture
- **THEN** el sistema muestra únicamente las secciones que cumplen ambos criterios

#### Scenario: No existen coincidencias
- **WHEN** la combinación de filtros no coincide con ninguna sección
- **THEN** el sistema muestra un estado vacío informativo y permite limpiar los filtros

### Requirement: Acceso directo a una sección
El sistema SHALL permitir abrir una sección identificada por una URL estable y comenzar su práctica sin depender de autenticación o progreso previo.

#### Scenario: Abrir una sección compartida
- **WHEN** una persona abre la URL de una sección publicada
- **THEN** el sistema muestra sus objetivos y permite iniciar sus ejercicios
