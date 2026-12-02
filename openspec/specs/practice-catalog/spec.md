## Purpose

Definir el catálogo navegable y filtrable de secciones de práctica.

## Requirements

### Requirement: Catálogo de secciones
El sistema SHALL presentar primero los módulos B1, B2, C1, C2 y Software Engineering y, al abrir uno, SHALL mostrar sus secciones con título, nivel CEFR, tópico, descripción, cantidad de ejercicios, duración estimada y referencias teóricas disponibles.

#### Scenario: Consultar los módulos disponibles
- **WHEN** el usuario abre el catálogo de práctica
- **THEN** el sistema muestra los cinco módulos con una acción para consultar sus secciones

#### Scenario: Consultar las secciones de un módulo
- **WHEN** el usuario abre un módulo disponible
- **THEN** el sistema muestra únicamente sus secciones válidas con metadatos y una acción para comenzar

### Requirement: Filtrado por módulo, nivel y tópico
El sistema SHALL fijar el módulo como contexto principal, SHALL permitir filtrar sus secciones por tópico y SHALL ofrecer filtro de nivel cuando el módulo admita más de un nivel.

#### Scenario: Filtrar un módulo CEFR
- **WHEN** el usuario abre B2 y selecciona el tópico modal verbs
- **THEN** el sistema muestra únicamente las secciones B2 de ese tópico

#### Scenario: Filtrar Software Engineering por nivel
- **WHEN** el usuario abre Software Engineering y selecciona el nivel C1
- **THEN** el sistema muestra únicamente sus secciones C1

#### Scenario: No existen coincidencias
- **WHEN** la combinación de filtros no coincide con ninguna sección del módulo
- **THEN** el sistema muestra un estado vacío informativo y permite limpiar los filtros

### Requirement: Acceso directo a una sección
El sistema SHALL permitir abrir una sección identificada por una URL estable y comenzar su práctica sin depender de autenticación o progreso previo.

#### Scenario: Abrir una sección compartida
- **WHEN** una persona abre la URL de una sección publicada
- **THEN** el sistema muestra sus objetivos y permite iniciar sus ejercicios
