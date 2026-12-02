## 1. Fundamentos del dominio y validación

- [x] 1.1 Añadir Zod para validación de contenido y configurar el runner de pruebas unitarias siguiendo las convenciones del proyecto.
- [x] 1.2 Definir los tipos independientes de UI para niveles, tópicos, secciones, referencias y la unión discriminada de los cuatro tipos de ejercicios.
- [x] 1.3 Definir los tipos de sesión, intento, evaluación y resultado con identificadores y versiones estables.
- [x] 1.4 Implementar esquemas Zod y validaciones cruzadas para campos obligatorios, IDs y slugs únicos, relaciones, opciones correctas y respuestas aceptadas.
- [x] 1.5 Implementar un cargador único que valide el banco completo y produzca errores explícitos con la entidad y regla incumplidas.
- [x] 1.6 Añadir pruebas del cargador para contenido válido, IDs duplicados, relaciones rotas y ejercicios no evaluables.

## 2. Motor de práctica y puntuación

- [x] 2.1 Implementar la normalización configurable de respuestas textuales sin depender de React, Next.js ni APIs del navegador.
- [x] 2.2 Implementar evaluadores puros para selección de respuesta, completar espacios, corrección de errores y reescritura controlada.
- [x] 2.3 Implementar la creación de sesiones temporales, el registro de un único intento por ejercicio y la detección de finalización.
- [x] 2.4 Implementar el cálculo de puntos, porcentaje, aciertos y desglose por etiquetas pedagógicas.
- [x] 2.5 Añadir pruebas unitarias para cada evaluador, variantes aceptadas, bloqueo de segundos intentos y cálculo de resultados.

## 3. Contenido inicial

- [x] 3.1 Crear la taxonomía inicial de Agile communication, code review y software architecture con niveles B2 y C1.
- [x] 3.2 Reorganizar las explicaciones necesarias de las guías actuales como referencias identificables, conservando el contenido Markdown original.
- [x] 3.3 Crear al menos dos secciones por tópico, con objetivos, nivel, duración, referencias y un mínimo de diez ejercicios por sección.
- [x] 3.4 Asegurar que el banco inicial cubra los cuatro tipos de ejercicio y contenga explicaciones útiles para respuestas correctas e incorrectas.
- [x] 3.5 Ejecutar la validación integral del banco y corregir todas las relaciones o respuestas inválidas antes de conectarlo a la interfaz.

## 4. Catálogo de práctica

- [x] 4.1 Crear la ruta principal de catálogo con tarjetas de sección que muestren nivel, tópico, descripción, cantidad de ejercicios y duración.
- [x] 4.2 Implementar filtros combinables por nivel CEFR y tópico profesional, incluyendo limpieza de filtros y estado sin resultados.
- [x] 4.3 Crear una ruta estable por slug para presentar los objetivos y referencias de una sección antes de comenzar.
- [x] 4.4 Añadir pruebas de componentes para listado, filtros combinados, estado vacío y navegación a una sección compartida.

## 5. Experiencia de sesión

- [x] 5.1 Crear un runner cliente que mantenga la sesión únicamente en memoria y muestre posición actual, total y avance.
- [x] 5.2 Crear controles accesibles para responder los cuatro tipos de ejercicio mediante el modelo discriminado.
- [x] 5.3 Conectar el runner con los evaluadores y bloquear cada respuesta después del primer envío puntuable.
- [x] 5.4 Mostrar feedback inmediato con estado correcto o incorrecto, solución, explicación y referencia relacionada antes de continuar.
- [x] 5.5 Completar la sesión solo después de responder todos los ejercicios y sustituir el runner por el resultado calculado.
- [x] 5.6 Añadir pruebas del flujo de respuesta, feedback, avance, bloqueo de intentos y finalización.

## 6. Resultados y repetición

- [x] 6.1 Crear el resumen final con puntos obtenidos, puntos máximos, porcentaje, aciertos y total de ejercicios.
- [x] 6.2 Mostrar fortalezas y aspectos por repasar a partir del desglose por etiquetas pedagógicas.
- [x] 6.3 Implementar la repetición como una sesión nueva sin respuestas ni puntuación anterior.
- [x] 6.4 Verificar que recargar o abandonar no restaura sesiones ni presenta progreso histórico.
- [x] 6.5 Añadir pruebas del resumen, desglose, repetición y ausencia de persistencia.

## 7. Referencias y migración de navegación

- [x] 7.1 Crear rutas responsive para referencias estructuradas con soporte legible para títulos, ejemplos y tablas.
- [x] 7.2 Permitir abrir una referencia desde la introducción de sección y desde el feedback, preservando un retorno claro a la práctica.
- [x] 7.3 Mover las guías B1-B2, C1-C2 y software engineering bajo rutas de referencia sin eliminar sus archivos fuente.
- [x] 7.4 Actualizar enlaces y añadir las redirecciones necesarias para conservar acceso a las rutas de guía existentes.
- [x] 7.5 Actualizar el README con la nueva navegación, estructura de contenido, validación y procedimiento para agregar tópicos, secciones y ejercicios.

## 8. Validación integral

- [x] 8.1 Revisar catálogo, sección, runner, feedback, resultados y referencias en viewports móviles y de escritorio.
- [x] 8.2 Verificar navegación por teclado, foco visible, etiquetas, anuncios de feedback y contraste en temas claro y oscuro.
- [x] 8.3 Ejecutar las pruebas focalizadas, lint y build de producción, y corregir todos los fallos relacionados con el cambio.
- [x] 8.4 Recorrer manualmente una sección de cada tópico y confirmar puntuación, referencias, repetición y ausencia de persistencia.
