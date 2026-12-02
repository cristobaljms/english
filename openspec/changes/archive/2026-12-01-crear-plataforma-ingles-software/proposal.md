## Why

La documentación actual permite estudiar inglés, pero no practicar activamente situaciones reales del trabajo en software ni comprobar el dominio alcanzado. Existe la oportunidad de convertir ese conocimiento en una plataforma web especializada, fácil de compartir y capaz de crecer mediante contenido estructurado sin adoptar mecánicas infantiles ni depender inicialmente de cuentas o backend.

## What Changes

- Reorientar la experiencia principal hacia la práctica de inglés B2-C2 para profesionales de software.
- Organizar el contenido en secciones identificadas por nivel CEFR y tópico profesional, con objetivos, referencias y ejercicios asociados.
- Incorporar un catálogo responsive que permita descubrir y filtrar secciones de práctica.
- Incorporar sesiones de ejercicios con interacción sencilla, avance visible y feedback explicativo después de cada respuesta.
- Incluir inicialmente ejercicios de selección de respuesta, completar espacios, corrección de errores y reescritura controlada.
- Calcular al finalizar cada sesión una puntuación, precisión y desglose de fortalezas y aspectos por repasar, sin guardar progreso histórico.
- Reorganizar la documentación existente como contenido de referencia enlazable desde secciones y explicaciones.
- Definir un modelo de contenido validable y extensible, separado de la interfaz, para agregar tópicos, secciones y ejercicios y facilitar una futura aplicación móvil.
- Mantener fuera del MVP la autenticación, el backend, el progreso persistente, las vidas, corazones, monedas, rachas, ligas, rankings y tienda.

## Capabilities

### New Capabilities

- `practice-catalog`: Descubrimiento y filtrado de secciones de práctica por nivel CEFR y tópico profesional.
- `structured-learning-content`: Representación validable de niveles, tópicos, secciones, referencias y distintos tipos de ejercicios mediante identificadores estables.
- `practice-session`: Ejecución de los ejercicios de una sección, captura de respuestas y feedback inmediato con explicación contextual.
- `session-results`: Cálculo y presentación del resultado final de una sesión, incluyendo puntuación, precisión y desglose pedagógico, sin persistencia entre sesiones.
- `contextual-reference`: Consulta de explicaciones reorganizadas desde una sección, un ejercicio o el resultado de la práctica.

### Modified Capabilities

Ninguna.

## Impact

- Se reemplazará la navegación principal centrada únicamente en lectura por un catálogo y flujo de práctica, conservando las guías como referencia.
- Se añadirán modelos de dominio y contenido estructurado para secciones, ejercicios, intentos y resultados.
- Se reorganizará gradualmente el material de `content/` para separar referencias educativas y bancos de ejercicios.
- Se incorporará estado interactivo del lado del cliente, sin almacenamiento de progreso ni integración con servicios externos.
- La lógica de evaluación y puntuación deberá permanecer independiente de los componentes Next.js para permitir pruebas y reutilización futura.
- Será necesario ampliar los componentes, rutas y estilos responsive, además de añadir validación de contenido y pruebas del motor de práctica.
