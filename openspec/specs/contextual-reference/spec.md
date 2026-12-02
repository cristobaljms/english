## Purpose

Definir el acceso contextual a referencias y la conservación de las guías existentes.

## Requirements

### Requirement: Referencias vinculadas
El sistema SHALL permitir que una sección y sus ejercicios enlacen contenido de referencia mediante identificadores estables.

#### Scenario: Consultar una referencia desde una sección
- **WHEN** el usuario selecciona una referencia asociada a la sección
- **THEN** el sistema abre la explicación correspondiente sin depender de la posición del contenido en un archivo

#### Scenario: Consultar una referencia después de responder
- **WHEN** el feedback de un ejercicio incluye una referencia
- **THEN** el usuario puede abrir la explicación relacionada y regresar a su contexto de práctica

### Requirement: Presentación navegable del contenido
El sistema SHALL presentar las referencias con títulos, secciones, ejemplos y tablas en un formato legible y responsive.

#### Scenario: Leer una referencia en pantalla pequeña
- **WHEN** el usuario abre una referencia desde un viewport móvil
- **THEN** el contenido permanece legible y los elementos anchos ofrecen una navegación accesible

### Requirement: Conservación de las guías durante la migración
El sistema MUST conservar acceso al contenido de las guías existentes mientras sus explicaciones se reorganizan como referencias estructuradas.

#### Scenario: Abrir contenido todavía no migrado
- **WHEN** el usuario navega a una guía existente que aún no tiene una referencia estructurada equivalente
- **THEN** el sistema continúa mostrando su contenido completo
