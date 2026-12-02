# english-immersion Specification

## Purpose
Garantizar la inmersión total en inglés: interfaz, contenido de práctica, guías e identificadores públicos sin español, protegidos por una verificación automatizada.

## Requirements
### Requirement: Interfaz exclusivamente en inglés
El sistema MUST presentar en inglés todo texto de interfaz visible o anunciado al usuario, incluidos navegación, botones, etiquetas, ARIA labels, estados vacíos, feedback, resultados, títulos y descripciones de página, y MUST declarar el documento con `lang="en"`.

#### Scenario: Navegar por la aplicación
- **WHEN** el usuario abre el catálogo, un módulo, una sesión de práctica, un resultado o una guía
- **THEN** todas las etiquetas, controles y mensajes visibles están en inglés

#### Scenario: Usar tecnologías de asistencia
- **WHEN** un lector de pantalla anuncia controles, regiones de navegación o el idioma del documento
- **THEN** los nombres accesibles están en inglés y el documento se identifica como inglés

### Requirement: Contenido de práctica exclusivamente en inglés
El sistema MUST presentar en inglés las descripciones de tópicos, los metadatos y objetivos de secciones, las instrucciones de ejercicios, las explicaciones de feedback y los títulos y resúmenes de referencias, sin alterar los identificadores, opciones, respuestas aceptadas ni puntuación de los ejercicios.

#### Scenario: Recibir feedback de un ejercicio
- **WHEN** el usuario responde un ejercicio de cualquier módulo
- **THEN** la instrucción, la explicación y la referencia asociada se muestran en inglés

#### Scenario: Evaluación sin cambios
- **WHEN** el usuario envía una respuesta que antes era correcta
- **THEN** el sistema la sigue evaluando como correcta con la misma puntuación

### Requirement: Guías exclusivamente en inglés
El sistema MUST presentar en inglés el título, la prosa, los encabezados, las tablas y las notas de cada capítulo de guía, y MUST expresar equivalencias, definiciones y pronunciaciones sin recurrir al español.

#### Scenario: Leer un glosario
- **WHEN** el usuario abre un capítulo con tabla de vocabulario o terminología
- **THEN** cada término se acompaña de una definición o explicación en inglés en lugar de una traducción al español

#### Scenario: Consultar pronunciación
- **WHEN** el usuario consulta la tabla de contracciones y reducciones
- **THEN** la pronunciación aproximada usa un respelling en inglés con la sílaba tónica identificada

### Requirement: Identificadores públicos en inglés
El sistema MUST usar slugs de capítulo, nombres de archivo de guía y anchors públicos en inglés.

#### Scenario: Abrir un capítulo
- **WHEN** el usuario abre cualquier capítulo desde la navegación
- **THEN** la URL resultante, incluido el anchor de subsección, contiene únicamente identificadores en inglés

### Requirement: Verificación automatizada del idioma
El sistema MUST incluir una verificación automatizada que falle cuando el contenido Markdown de las guías, el contenido estructurado de práctica o los textos de interfaz contengan caracteres exclusivos del español o palabras funcionales españolas de alta señal, y MUST permitir excepciones únicamente mediante una allowlist explícita.

#### Scenario: Reintroducir texto en español
- **WHEN** un autor agrega una explicación de ejercicio en español
- **THEN** la verificación falla e identifica el archivo o campo afectado

#### Scenario: Excepción justificada
- **WHEN** un término legítimo en inglés coincide con el patrón y figura en la allowlist
- **THEN** la verificación no lo reporta

