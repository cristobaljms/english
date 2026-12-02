## Purpose

Definir el flujo temporal de resolución y evaluación de una sesión de práctica.

## Requirements

### Requirement: Inicio de sesión de práctica
El sistema SHALL crear una sesión temporal al iniciar una sección y SHALL presentar sus referencias teóricas generales, sus ejercicios en el orden definido, el avance actual y el total.

#### Scenario: Comenzar una sección
- **WHEN** el usuario inicia una sección disponible
- **THEN** el sistema presenta sus referencias generales y el primer ejercicio e indica su posición dentro de la sesión

### Requirement: Respuesta compatible con cada ejercicio
El sistema SHALL capturar respuestas mediante una interacción apropiada para selección de respuesta, completar espacios, corrección de errores y reescritura controlada.

#### Scenario: Responder un ejercicio de selección
- **WHEN** el usuario elige una opción y envía la respuesta
- **THEN** el sistema evalúa el identificador de la opción elegida contra la opción correcta

#### Scenario: Responder un ejercicio textual
- **WHEN** el usuario envía texto en un ejercicio de completar, corregir o reescribir
- **THEN** el sistema normaliza la entrada según la configuración y la compara con las respuestas aceptadas

### Requirement: Feedback inmediato y explicativo
Después de enviar una respuesta, el sistema MUST indicar si es correcta, mostrar la solución esperada, presentar una explicación relacionada con el contexto profesional o lingüístico y mostrar las referencias específicas declaradas por el ejercicio.

#### Scenario: Enviar una respuesta incorrecta
- **WHEN** el usuario envía una respuesta incorrecta
- **THEN** el sistema muestra el error, la respuesta esperada, una explicación útil y las referencias aplicables antes de permitir continuar

#### Scenario: Enviar una respuesta correcta
- **WHEN** el usuario envía una respuesta correcta
- **THEN** el sistema confirma el acierto, muestra la explicación y referencias aplicables y acredita los puntos del ejercicio

### Requirement: Un intento puntuable por ejercicio
El sistema MUST registrar una sola respuesta puntuable por ejercicio en cada sesión y MUST bloquear su modificación después de mostrar feedback.

#### Scenario: Intentar modificar una respuesta evaluada
- **WHEN** el usuario ya envió la respuesta del ejercicio actual
- **THEN** el sistema mantiene el resultado registrado y permite únicamente continuar al siguiente ejercicio

### Requirement: Finalización completa
El sistema SHALL completar una sesión únicamente cuando todos sus ejercicios tengan un intento registrado.

#### Scenario: Responder el último ejercicio
- **WHEN** el usuario envía la respuesta del último ejercicio pendiente
- **THEN** el sistema completa la sesión y presenta su resultado final

### Requirement: Consulta no destructiva de teoría
El sistema MUST permitir abrir una referencia durante una sesión sin modificar el intento registrado, la posición ni la puntuación de la sesión activa.

#### Scenario: Revisar teoría durante el feedback
- **WHEN** el usuario abre una referencia del ejercicio evaluado y regresa a la práctica
- **THEN** encuentra el mismo feedback, avance e intento registrado
