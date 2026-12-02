## MODIFIED Requirements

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

### Requirement: Anchors públicos estables
El sistema MUST resolver referencias profundas mediante anchors públicos únicos en inglés que no dependan exclusivamente del texto visible del encabezado.

#### Scenario: Cambiar un título visible
- **WHEN** cambia el título de una subsección sin cambiar su anchor público
- **THEN** las referencias existentes continúan abriendo la misma subsección

#### Scenario: Resolver referencia tras la traducción
- **WHEN** un ejercicio enlaza una subsección de un capítulo traducido
- **THEN** el enlace usa un anchor en inglés que existe en el capítulo renderizado
