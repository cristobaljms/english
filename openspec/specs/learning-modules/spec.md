## Purpose

Definir los módulos editoriales de aprendizaje y su consistencia con los niveles CEFR.

## Requirements

### Requirement: Cinco módulos principales
El sistema MUST definir exactamente los módulos B1, B2, C1, C2 y Software Engineering con identificadores y slugs estables, título, descripción, orden y tipo de módulo.

#### Scenario: Consultar módulos disponibles
- **WHEN** el sistema carga contenido válido
- **THEN** expone los cinco módulos en el orden editorial definido

### Requirement: Consistencia entre módulo y nivel
El sistema MUST exigir que cada sección de un módulo CEFR tenga el mismo nivel del módulo y SHALL permitir que Software Engineering contenga secciones de cualquier nivel B1-C2.

#### Scenario: Cargar sección del nivel correspondiente
- **WHEN** una sección B2 pertenece al módulo B2
- **THEN** la relación queda disponible para catálogo y práctica

#### Scenario: Rechazar nivel incompatible
- **WHEN** una sección C1 declara pertenecer al módulo B2
- **THEN** la validación falla e identifica la sección, el módulo y los niveles incompatibles

#### Scenario: Cargar nivel mixto profesional
- **WHEN** secciones B1, B2, C1 o C2 pertenecen al módulo Software Engineering
- **THEN** todas pueden publicarse si cumplen el resto del esquema

### Requirement: Orden de contenido modular
El sistema SHALL mantener un orden editorial determinista para módulos, capítulos y secciones sin derivarlo del texto visible.

#### Scenario: Mostrar contenido ordenado
- **WHEN** el usuario abre el centro de práctica o de guías
- **THEN** los módulos y sus elementos aparecen según su orden editorial
