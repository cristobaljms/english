## MODIFIED Requirements

### Requirement: Inicio de sesión de práctica
El sistema SHALL crear una sesión temporal al iniciar una sección y SHALL presentar sus referencias teóricas generales, sus ejercicios en el orden definido, el avance actual y el total.

#### Scenario: Comenzar una sección
- **WHEN** el usuario inicia una sección disponible
- **THEN** el sistema presenta sus referencias generales y el primer ejercicio e indica su posición dentro de la sesión

### Requirement: Feedback inmediato y explicativo
Después de enviar una respuesta, el sistema MUST indicar si es correcta, mostrar la solución esperada, presentar una explicación relacionada con el contexto profesional o lingüístico y mostrar las referencias específicas declaradas por el ejercicio.

#### Scenario: Enviar una respuesta incorrecta
- **WHEN** el usuario envía una respuesta incorrecta
- **THEN** el sistema muestra el error, la respuesta esperada, una explicación útil y las referencias aplicables antes de permitir continuar

#### Scenario: Enviar una respuesta correcta
- **WHEN** el usuario envía una respuesta correcta
- **THEN** el sistema confirma el acierto, muestra la explicación y referencias aplicables y acredita los puntos del ejercicio

## ADDED Requirements

### Requirement: Consulta no destructiva de teoría
El sistema MUST permitir abrir una referencia durante una sesión sin modificar el intento registrado, la posición ni la puntuación de la sesión activa.

#### Scenario: Revisar teoría durante el feedback
- **WHEN** el usuario abre una referencia del ejercicio evaluado y regresa a la práctica
- **THEN** encuentra el mismo feedback, avance e intento registrado
