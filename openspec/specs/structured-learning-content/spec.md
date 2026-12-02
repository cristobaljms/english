## Purpose

Definir el modelo estructurado y validable del contenido de aprendizaje.

## Requirements

### Requirement: Metadatos estructurados de sección
Cada sección publicada MUST tener un identificador estable, slug único, título, descripción, nivel CEFR B1-C2, módulo, tópico, objetivos, duración estimada, versión y una lista no vacía de ejercicios.

#### Scenario: Cargar una sección válida
- **WHEN** el cargador procesa una sección que cumple el esquema y cuyas relaciones de módulo, tópico, ejercicios y referencias existen
- **THEN** la sección queda disponible dentro de su módulo para el catálogo y las sesiones de práctica

### Requirement: Tipos estructurados de ejercicio
Cada ejercicio MUST declarar un identificador estable, versión, sección, tipo, instrucción, datos de respuesta, explicación, puntos y etiquetas pedagógicas. El sistema SHALL admitir inicialmente selección de respuesta, completar espacios, corrección de errores y reescritura controlada.

#### Scenario: Cargar los tipos soportados
- **WHEN** el contenido contiene ejercicios válidos de cualquiera de los cuatro tipos soportados
- **THEN** el cargador produce definiciones discriminadas que el motor puede evaluar sin depender de la interfaz

### Requirement: Validación integral de contenido
El sistema MUST validar el contenido antes de publicarlo y MUST rechazar IDs duplicados, relaciones inexistentes, slugs duplicados, niveles incompatibles con el módulo, destinos teóricos inexistentes, opciones correctas inválidas, listas de respuestas aceptadas vacías y campos obligatorios ausentes.

#### Scenario: Detectar una referencia rota
- **WHEN** una sección o ejercicio apunta a un módulo, capítulo, anchor o identificador que no existe
- **THEN** la validación falla e identifica la entidad y la relación inválida

#### Scenario: Detectar un ejercicio no evaluable
- **WHEN** un ejercicio no define una respuesta correcta válida para su tipo
- **THEN** la validación falla antes de que la aplicación sea publicada

#### Scenario: Detectar módulo incompatible
- **WHEN** una sección de un módulo CEFR declara un nivel distinto al nivel del módulo
- **THEN** la validación falla antes de publicar la sección

### Requirement: Extensión mediante contenido
El sistema SHALL permitir agregar un módulo, tópico, capítulo teórico, referencia, sección o ejercicio válido mediante contenido y metadatos, sin crear un flujo de interfaz específico para esa entidad.

#### Scenario: Agregar una nueva sección
- **WHEN** un autor incorpora una sección válida con módulo, ejercicios y referencias existentes
- **THEN** la sección aparece dentro de su módulo y puede ejecutarse con el runner genérico

#### Scenario: Agregar un capítulo teórico
- **WHEN** un autor incorpora un archivo y manifest de capítulo válidos a un módulo existente
- **THEN** el capítulo aparece en la guía del módulo y puede recibir referencias profundas

### Requirement: Destinos teóricos estructurados
Cada referencia de aprendizaje MUST identificar un módulo y capítulo existentes, MAY identificar un anchor estable del capítulo y MUST incluir título, resumen y versión.

#### Scenario: Resolver referencia a subsección
- **WHEN** el contenido declara una referencia a un anchor válido de un capítulo
- **THEN** el sistema produce la URL profunda correspondiente sin almacenar una URL libre

### Requirement: Manifest de capítulos y anchors
El sistema MUST mantener metadatos estructurados para módulos, capítulos, archivos fuente, orden y anchors públicos, y MUST asegurar que esos metadatos correspondan al contenido Markdown disponible.

#### Scenario: Detectar anchor duplicado
- **WHEN** dos subsecciones del mismo capítulo declaran el mismo anchor público
- **THEN** la validación rechaza el capítulo antes de publicarlo

#### Scenario: Detectar archivo ausente
- **WHEN** un capítulo registrado apunta a un archivo Markdown inexistente
- **THEN** la validación falla e identifica el capítulo y archivo ausente
