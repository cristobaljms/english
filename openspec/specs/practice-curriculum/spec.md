## Purpose

Definir la cobertura y los requisitos mínimos del currículo inicial de práctica.

## Requirements

### Requirement: Currículo inicial en los cinco módulos
El sistema MUST publicar secciones de práctica en B1, B2, C1, C2 y Software Engineering, y MUST cubrir con al menos una sección cada capítulo teórico marcado para práctica en el manifest.

#### Scenario: Cubrir un capítulo practicable
- **WHEN** un capítulo del manifest está marcado para práctica
- **THEN** existe al menos una sección publicada del módulo correspondiente que referencia ese capítulo

#### Scenario: Conservar capítulo exclusivamente teórico
- **WHEN** un capítulo introductorio, resumen o diccionario no está marcado para práctica
- **THEN** puede publicarse sin crear una sección artificial para él

### Requirement: Diez ejercicios nuevos por sección
Cada sección nueva creada por este cambio MUST contener exactamente 10 ejercicios nuevos, únicos y ordenados que pertenezcan exclusivamente a esa sección.

#### Scenario: Cargar una sección nueva completa
- **WHEN** una sección nueva declara 10 ejercicios con identificadores únicos y relaciones válidas
- **THEN** queda disponible para el catálogo y las sesiones de práctica

#### Scenario: Rechazar una sección nueva incompleta
- **WHEN** una sección nueva declara menos o más de 10 ejercicios
- **THEN** la validación falla e identifica la sección y la cantidad encontrada

#### Scenario: Rechazar un ejercicio compartido
- **WHEN** dos secciones nuevas intentan utilizar la misma instancia o identificador de ejercicio
- **THEN** la validación falla antes de publicar el currículo

### Requirement: Variedad de interacción por sección
Cada sección nueva MUST utilizar al menos tres de los tipos de ejercicio soportados: selección de respuesta, completar espacios, corrección de errores y reescritura controlada.

#### Scenario: Validar variedad suficiente
- **WHEN** los 10 ejercicios de una sección incluyen al menos tres tipos soportados
- **THEN** el conjunto cumple la variedad mínima del currículo

#### Scenario: Rechazar sección monótona
- **WHEN** los ejercicios de una sección utilizan menos de tres tipos soportados
- **THEN** la validación falla e identifica los tipos presentes

### Requirement: Ejercicios explicativos y vinculados
Cada ejercicio nuevo MUST incluir respuesta evaluable, explicación útil, puntos, etiquetas pedagógicas y al menos una referencia profunda al capítulo o subsección que explica el concepto evaluado.

#### Scenario: Revisar teoría de un ejercicio nuevo
- **WHEN** el usuario responde un ejercicio nuevo
- **THEN** el feedback muestra la evaluación, explicación y al menos un enlace válido a su teoría específica

#### Scenario: Rechazar ejercicio sin teoría
- **WHEN** un ejercicio nuevo no declara ninguna referencia teórica válida
- **THEN** la validación falla antes de publicar la sección

### Requirement: Adecuación al módulo y nivel
Los enunciados, respuestas y explicaciones de cada ejercicio nuevo MUST corresponder al objetivo de su sección, al nivel CEFR declarado y, en Software Engineering, al escenario profesional declarado.

#### Scenario: Validar ejercicio CEFR
- **WHEN** un ejercicio pertenece a una sección B1, B2, C1 o C2
- **THEN** sus etiquetas y referencia teórica corresponden al tema y nivel de la sección

#### Scenario: Validar ejercicio profesional
- **WHEN** un ejercicio pertenece a Software Engineering
- **THEN** evalúa inglés dentro del escenario profesional y nivel declarados por la sección
