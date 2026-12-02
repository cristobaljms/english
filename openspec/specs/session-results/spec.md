## Purpose

Definir el cálculo, presentación y alcance temporal de los resultados de una sesión.

## Requirements

### Requirement: Cálculo determinista del resultado
Al completar una sesión, el sistema MUST calcular puntos obtenidos, puntos máximos, porcentaje, respuestas correctas y total de ejercicios a partir de los intentos registrados.

#### Scenario: Calcular una sesión completada
- **WHEN** todos los ejercicios tienen un intento registrado
- **THEN** el resultado contiene la suma de puntos obtenidos, la suma de puntos posibles y un porcentaje derivado de ambas

### Requirement: Resumen pedagógico
El sistema SHALL mostrar el resultado con la precisión y un desglose por etiquetas pedagógicas que permita reconocer fortalezas y aspectos por repasar.

#### Scenario: Mostrar desempeño por competencia
- **WHEN** una sesión completada contiene ejercicios con distintas etiquetas
- **THEN** el sistema agrupa el desempeño por etiqueta y diferencia los grupos dominados de los que requieren repaso

### Requirement: Repetición sin historial
El sistema SHALL permitir repetir la sección mediante una sesión nueva y MUST comenzar sin respuestas ni puntuación de la sesión anterior.

#### Scenario: Repetir una sección
- **WHEN** el usuario selecciona repetir desde el resultado
- **THEN** el sistema inicia la misma sección con todos los ejercicios pendientes y puntuación inicial de cero

### Requirement: Resultado no persistente
El sistema MUST mantener intentos y resultados únicamente durante la sesión activa y MUST NOT asociarlos con una cuenta o historial.

#### Scenario: Abandonar la sesión
- **WHEN** el usuario recarga o abandona la experiencia sin un mecanismo futuro de persistencia
- **THEN** el sistema no presenta la sesión anterior como progreso guardado
