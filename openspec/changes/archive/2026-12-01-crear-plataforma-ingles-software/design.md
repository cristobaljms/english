## Context

La aplicación actual es un proyecto Next.js que lee archivos Markdown desde `content/`, los transforma con un parser propio y presenta tres guías extensas. Este modelo funciona como referencia, pero el contenido no contiene metadatos suficientes para formar secciones de práctica, evaluar respuestas o calcular resultados.

El primer producto debe funcionar como web responsive, sin autenticación, backend ni progreso persistente. Aun así, el contenido y las reglas del dominio deben poder reutilizarse en una futura aplicación móvil y enviarse posteriormente a un backend sin rediseñar sus conceptos centrales.

## Goals / Non-Goals

**Goals:**

- Convertir el sitio en una experiencia de práctica especializada en inglés B2-C2 para profesionales de software.
- Definir modelos explícitos y validables para tópicos, secciones, referencias, ejercicios, intentos y resultados.
- Permitir que nuevos tópicos, secciones y ejercicios se incorporen como contenido, sin crear una página o flujo distinto para cada uno.
- Mantener la evaluación y la puntuación en funciones de dominio independientes de React y Next.js.
- Reutilizar y reorganizar progresivamente las guías existentes como referencias contextuales.
- Ofrecer una experiencia responsive, accesible y profesional.

**Non-Goals:**

- Implementar autenticación, perfiles, backend, sincronización o progreso histórico.
- Implementar vidas, corazones, monedas, rachas, ligas, rankings o tienda.
- Generar o evaluar ejercicios mediante IA.
- Construir una aplicación móvil en este cambio.
- Migrar toda la documentación existente antes de poder publicar las primeras secciones.

## Decisions

### Separar contenido de referencia y contenido evaluable

Las explicaciones seguirán siendo contenido de referencia, mientras que tópicos, secciones y ejercicios se almacenarán como datos estructurados. Cada ejercicio podrá enlazar referencias mediante identificadores estables.

La alternativa de inferir ejercicios directamente desde los encabezados y ejemplos Markdown se descarta porque las guías fueron escritas para lectura, no contienen respuestas inequívocas y cualquier cambio editorial podría alterar una evaluación.

### Usar un modelo de dominio independiente de la interfaz

Se definirán tipos para `Topic`, `Section`, `Reference`, `Exercise`, `PracticeSession`, `ExerciseAttempt` y `SessionResult`. Los ejercicios formarán una unión discriminada con cuatro variantes iniciales: selección de respuesta, completar espacios, corrección de errores y reescritura controlada.

Los identificadores no dependerán de títulos ni posiciones. Las relaciones utilizarán IDs y cada entidad de contenido tendrá una versión. Esto permite modificar títulos, reordenar ejercicios y trasladar posteriormente los datos a una API sin cambiar su identidad.

La alternativa de modelar el estado directamente dentro de cada componente se descarta porque acoplaría reglas de negocio a Next.js e impediría reutilizarlas en una aplicación móvil.

### Mantener contenido portable y validarlo antes de publicarlo

Las secciones y ejercicios se mantendrán en archivos de datos dentro del repositorio y se cargarán a través de un único módulo. Esquemas Zod comprobarán en desarrollo y durante el build los campos requeridos, IDs únicos, referencias existentes, opciones correctas y respuestas aceptadas.

La aplicación no ocultará contenido inválido ni lo convertirá en resultados vacíos: el build deberá fallar con un error que identifique la entidad y la regla incumplida.

Los módulos TypeScript con objetos sin validación adicional se descartan como única protección porque los errores entre archivos y las referencias rotas no quedan cubiertos por el tipado estático.

### Evaluar respuestas con funciones puras y reglas deterministas

Cada variante de ejercicio tendrá un evaluador puro que reciba la definición y la respuesta del usuario y devuelva corrección, puntos obtenidos y datos de feedback. Para campos textuales se aplicará una normalización explícita y después se comparará contra respuestas aceptadas; no se intentará interpretar semánticamente texto libre.

Cada ejercicio tendrá un único intento puntuable por sesión. Después de enviarlo, la respuesta quedará bloqueada y se mostrará la solución junto con su explicación. El usuario podrá repetir la sección como una sesión nueva desde el resultado.

La evaluación con modelos de lenguaje se descarta para el MVP por coste, latencia, variabilidad y dificultad para garantizar una puntuación explicable.

### Calcular resultados únicamente en memoria

El runner mantendrá en estado cliente la sesión y sus intentos. Al responder todos los ejercicios calculará puntos obtenidos, puntos máximos, porcentaje, cantidad de aciertos y desglose por etiquetas pedagógicas. El resultado no sobrevivirá a una recarga ni se asociará con una identidad.

Los contratos del dominio incluirán IDs de sesión, timestamps, intentos y resultado para que un backend futuro pueda persistirlos, pero no se crearán repositorios, APIs o adaptadores vacíos en este cambio.

### Organizar la navegación alrededor del catálogo

La experiencia principal mostrará secciones con nivel, tópico, descripción, objetivos, cantidad de ejercicios y duración estimada. El usuario podrá filtrar por nivel CEFR y tópico, abrir una sección, practicar y consultar su resultado.

Las guías actuales se conservarán como referencia y se reorganizarán gradualmente bajo rutas de referencia. No se bloquearán secciones ni se mostrará una ruta de progreso.

### Preparar portabilidad sin forzar reutilización visual

Los tipos, validadores, carga de contenido, evaluadores y cálculo de resultados no importarán APIs de Next.js, React ni del navegador. La web consumirá ese núcleo mediante componentes propios.

Una futura aplicación móvil podrá reutilizar el dominio y los datos, pero tendrá componentes nativos. No se introducirá un monorepo ni una biblioteca visual multiplataforma hasta que exista la aplicación móvil.

## Risks / Trade-offs

- [La creación manual de muchos ejercicios puede volverse costosa] → Definir plantillas, validación clara y ejemplos por tipo antes de ampliar el banco.
- [La comparación determinista puede rechazar respuestas lingüísticamente válidas] → Limitar la reescritura a consignas controladas, declarar variantes aceptadas y explicar el criterio esperado.
- [La documentación actual mezcla explicación, ejemplos y listas] → Migrar solo las referencias necesarias para las primeras secciones y mantener las rutas actuales durante la transición.
- [Un resultado en memoria se pierde al recargar] → Comunicar que no existe progreso guardado y mantener este comportamiento deliberadamente hasta incorporar backend.
- [Una taxonomía demasiado rígida dificultaría nuevos tópicos] → Mantener tópicos como datos identificables y usar etiquetas adicionales para competencias y gramática.
- [Diseñar anticipadamente para móvil puede producir abstracciones innecesarias] → Separar únicamente dominio, contenido y UI; posponer empaquetado y componentes compartidos.

## Migration Plan

1. Introducir los modelos, esquemas de validación y motor de evaluación sin alterar las guías existentes.
2. Crear un conjunto inicial pequeño de tópicos, referencias, secciones y ejercicios a partir del contenido actual.
3. Añadir catálogo, runner y resultado como rutas nuevas y validar el flujo completo.
4. Convertir la entrada principal en el catálogo y mover las guías a rutas de referencia, manteniendo redirecciones cuando corresponda.
5. Ampliar el banco de ejercicios únicamente después de validar las plantillas y el flujo.

La reversión consiste en retirar las rutas de práctica y restaurar las rutas actuales como navegación principal; el contenido Markdown original se conservará durante toda la migración.

## Open Questions

- La identidad visual y el nombre comercial definitivo se definirán fuera de este cambio.
- La selección exacta de secciones y cantidad total de ejercicios iniciales podrá ajustarse durante la curación de contenido, manteniendo los tópicos Agile, code review y arquitectura como punto de partida.
