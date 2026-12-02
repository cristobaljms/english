## Purpose

Definir el acceso contextual a referencias y la conservación de las guías existentes.
## Requirements
### Requirement: Referencias vinculadas
El sistema SHALL permitir que una sección enlace una o más referencias teóricas generales y que cada ejercicio enlace una o más referencias específicas mediante identificadores estables resueltos a módulo, capítulo y subsección.

#### Scenario: Consultar una referencia desde una sección
- **WHEN** el usuario selecciona una referencia asociada a la sección
- **THEN** el sistema abre el capítulo o subsección teórica correspondiente sin depender de la posición del contenido en un archivo combinado

#### Scenario: Consultar una referencia después de responder
- **WHEN** el feedback de un ejercicio incluye una referencia
- **THEN** el usuario puede abrir la explicación específica sin perder el estado de la sesión activa

### Requirement: Presentación navegable del contenido
El sistema SHALL presentar cada capítulo con título, breadcrumbs, navegación del módulo, tabla de contenidos, secciones, ejemplos y tablas en un formato legible y responsive.

#### Scenario: Leer una referencia en pantalla pequeña
- **WHEN** el usuario abre una referencia desde un viewport móvil
- **THEN** el contenido permanece legible, la navegación local es accesible y los elementos anchos permiten desplazamiento controlado

### Requirement: Conservación de las guías durante la migración
El sistema MUST conservar la cobertura pedagógica completa de las guías existentes (reglas, ejemplos, tablas y notas) expresada en inglés dentro de B1, B2, C1, C2 y Software Engineering, y MUST mantener acceso compatible desde sus URLs anteriores.

#### Scenario: Abrir contenido reorganizado
- **WHEN** el usuario sigue una URL anterior cuyo contenido ya tiene un destino nuevo inequívoco
- **THEN** el sistema lo dirige al capítulo equivalente sin perder el acceso al contenido

#### Scenario: Abrir colección dividida
- **WHEN** una URL anterior representa contenido ahora distribuido entre dos módulos
- **THEN** el sistema presenta una transición que permite elegir cualquiera de los destinos aplicables

#### Scenario: Leer un capítulo traducido
- **WHEN** el usuario abre un capítulo que antes estaba en español
- **THEN** encuentra en inglés las mismas reglas, ejemplos y tablas que cubría la versión anterior

### Requirement: Navegación bidireccional entre teoría y práctica
El sistema SHALL mostrar en cada capítulo las secciones de práctica que lo referencian y SHALL derivar esa relación de las referencias declaradas por secciones y ejercicios.

#### Scenario: Consultar prácticas relacionadas
- **WHEN** el usuario lee un capítulo referenciado por secciones publicadas
- **THEN** puede abrir las prácticas relacionadas con su módulo y nivel visibles

### Requirement: Anchors públicos estables
El sistema MUST resolver referencias profundas mediante anchors públicos únicos en inglés que no dependan exclusivamente del texto visible del encabezado.

#### Scenario: Cambiar un título visible
- **WHEN** cambia el título de una subsección sin cambiar su anchor público
- **THEN** las referencias existentes continúan abriendo la misma subsección

#### Scenario: Resolver referencia tras la traducción
- **WHEN** un ejercicio enlaza una subsección de un capítulo traducido
- **THEN** el enlace usa un anchor en inglés que existe en el capítulo renderizado

