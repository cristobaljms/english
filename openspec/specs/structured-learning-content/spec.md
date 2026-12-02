## Purpose

Definir el modelo estructurado y validable del contenido de aprendizaje.

## Requirements

### Requirement: Metadatos estructurados de sección
Cada sección publicada MUST tener un identificador estable, slug único, título, descripción, nivel CEFR B2-C2, tópico profesional, objetivos, duración estimada, versión y una lista no vacía de ejercicios.

#### Scenario: Cargar una sección válida
- **WHEN** el cargador procesa una sección que cumple el esquema y cuyas relaciones existen
- **THEN** la sección queda disponible para el catálogo y las sesiones de práctica

### Requirement: Tipos estructurados de ejercicio
Cada ejercicio MUST declarar un identificador estable, versión, sección, tipo, instrucción, datos de respuesta, explicación, puntos y etiquetas pedagógicas. El sistema SHALL admitir inicialmente selección de respuesta, completar espacios, corrección de errores y reescritura controlada.

#### Scenario: Cargar los tipos soportados
- **WHEN** el contenido contiene ejercicios válidos de cualquiera de los cuatro tipos soportados
- **THEN** el cargador produce definiciones discriminadas que el motor puede evaluar sin depender de la interfaz

### Requirement: Validación integral de contenido
El sistema MUST validar el contenido antes de publicarlo y MUST rechazar IDs duplicados, relaciones inexistentes, slugs duplicados, opciones correctas inválidas, listas de respuestas aceptadas vacías y campos obligatorios ausentes.

#### Scenario: Detectar una referencia rota
- **WHEN** una sección o ejercicio apunta a un identificador que no existe
- **THEN** la validación falla e identifica la entidad y la relación inválida

#### Scenario: Detectar un ejercicio no evaluable
- **WHEN** un ejercicio no define una respuesta correcta válida para su tipo
- **THEN** la validación falla antes de que la aplicación sea publicada

### Requirement: Extensión mediante contenido
El sistema SHALL permitir agregar un tópico, sección o ejercicio válido mediante archivos de contenido y metadatos, sin crear un flujo de interfaz específico para esa entidad.

#### Scenario: Agregar una nueva sección
- **WHEN** un autor incorpora una sección válida con ejercicios y referencias existentes
- **THEN** la sección aparece en el catálogo y puede ejecutarse con el runner genérico
