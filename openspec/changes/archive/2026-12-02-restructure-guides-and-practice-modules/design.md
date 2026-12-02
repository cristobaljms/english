## Context

La aplicación carga actualmente tópicos, secciones, ejercicios y referencias desde un único módulo TypeScript. Las secciones declaran un nivel B2-C2 y un tópico profesional, mientras el catálogo presenta todas las secciones en una lista filtrable. Las guías se leen desde tres directorios Markdown, se concatenan por colección y se renderizan mediante una cabecera propia que reemplaza la navegación global.

El cambio cruza el modelo de contenido, la validación, las rutas de Next.js, la navegación responsive y el runner. Debe conservar el texto pedagógico existente, seguir funcionando sin backend ni autenticación y mantener las reglas de negocio independientes de la interfaz.

## Goals / Non-Goals

**Goals:**

- Representar B1, B2, C1, C2 y Software Engineering como módulos explícitos.
- Alinear el catálogo de práctica y el centro de guías con esos cinco módulos.
- Crear un currículo inicial de secciones con exactamente 10 ejercicios nuevos por cada sección nueva.
- Publicar cada capítulo teórico en una ruta corta, estable y enlazable.
- Permitir referencias muchos-a-muchos desde secciones y ejercicios hacia capítulos o subsecciones.
- Validar módulos, niveles, capítulos, anchors y relaciones antes de publicar contenido.
- Mantener una navegación global consistente y una navegación local usable en escritorio y móvil.
- Migrar el contenido existente mediante clasificación y movimiento, sin reescribir sus explicaciones o ejemplos.

**Non-Goals:**

- Reescribir o ampliar la teoría existente para completar posibles lagunas de B1 o C2.
- Añadir cuentas, historial, sincronización o progreso persistente.
- Cambiar la evaluación, puntuación o tipos de ejercicio existentes.
- Incorporar un CMS, base de datos o dependencia externa para procesar Markdown.
- Garantizar que la primera migración tenga la misma cantidad de capítulos o secciones en todos los módulos.

## Decisions

### 1. Módulo como entidad de primer nivel

Se añadirá `LearningModule` con identificador, slug, título, descripción, orden, tipo (`cefr` o `domain`) y nivel opcional. Los módulos CEFR declararán su nivel; Software Engineering será de tipo `domain` y no fijará uno.

`PracticeSection` incorporará `moduleId` y conservará `level`. El cargador exigirá que una sección de un módulo CEFR tenga el mismo nivel que el módulo. Software Engineering aceptará B1-C2.

Se conservará el concepto de tópico como clasificación secundaria, generalizándolo para que pueda representar tanto categorías gramaticales como profesionales. Esto evita introducir simultáneamente otra relación y permite filtrar dentro de un módulo.

Alternativa descartada: derivar el módulo directamente de `level`. No permite representar Software Engineering como módulo mixto ni otorgar al módulo metadatos y orden propios.

### 2. Cinco fuentes de teoría alineadas con los módulos

Las fuentes se organizarán en `content/b1`, `content/b2`, `content/c1`, `content/c2` y `content/software-engineering`. Cada archivo Markdown será un capítulo y conservará texto y ejemplos trasladados desde las colecciones actuales.

Los archivos combinados se dividirán por encabezados cuando contengan material de distintos niveles o temas. La migración moverá fragmentos de forma literal; cualquier edición pedagógica posterior será otro cambio.

Alternativa descartada: mantener `b1-b2` y `c1-c2`. Reduce trabajo inicial, pero mantiene una navegación distinta de los módulos de práctica y dificulta expresar referencias de nivel precisas.

### 3. Rutas uniformes por módulo y capítulo

Se usarán las rutas:

- `/reference/guides`
- `/reference/guides/[module]`
- `/reference/guides/[module]/[chapter]`

La portada mostrará los cinco módulos. La ruta de módulo mostrará su descripción y capítulos. La ruta de capítulo renderizará un solo archivo y su tabla de contenidos.

Los slugs de módulo y capítulo serán metadatos estables, no títulos de presentación. Los enlaces antiguos con destino inequívoco redirigirán a la nueva ruta; las antiguas colecciones combinadas llevarán a una página de transición o al centro de guías con acceso explícito a ambos módulos.

Alternativa descartada: continuar concatenando todos los capítulos en una sola página. Produce documentos largos, anchors propensos a colisión y navegación móvil poco manejable.

### 4. Manifest de guías y anchors estables

Un manifest estructurado describirá cada capítulo: módulo, slug, archivo fuente, título de navegación, orden y anchors públicos. Los anchors públicos tendrán identificadores estables y únicos dentro del capítulo, independientes del texto visible del encabezado.

El parser continuará generando HTML desde Markdown, pero aplicará el manifest para asignar los anchors publicados. El cargador verificará que cada entrada del manifest corresponda a un archivo y encabezado existentes, y que no haya slugs o anchors duplicados.

Alternativa descartada: generar todos los anchors únicamente desde el título. Un cambio editorial menor rompería referencias guardadas en ejercicios.

### 5. Referencias como destinos teóricos, no copias de teoría

`LearningReference` dejará de almacenar el artículo completo y declarará un destino compuesto por `moduleId`, `chapterSlug` y `anchorId` opcional, además de título y resumen. La URL se derivará mediante una función compartida.

Las referencias de una sección representarán la teoría general recomendable antes o durante la sesión. Las referencias de un ejercicio apuntarán al concepto exacto usado en su feedback. Una referencia podrá ser reutilizada por múltiples secciones y ejercicios.

El cargador resolverá cada destino contra el manifest de guías. Una referencia a un módulo, capítulo o anchor inexistente impedirá publicar el contenido.

Alternativa descartada: guardar URLs libres en cada ejercicio. Sería fácil introducir enlaces rotos y duplicaría conocimiento sobre el esquema de rutas.

### 6. Navegación bidireccional derivada

Las páginas teóricas calcularán sus prácticas relacionadas invirtiendo las relaciones existentes en `referenceIds`; no se mantendrá una segunda lista manual. Esto evita inconsistencias entre “revisar teoría” y “practicar este tema”.

La página de sección mostrará sus referencias generales antes del runner. Durante una sesión, el feedback mostrará las referencias específicas del ejercicio. Estas se abrirán en un contexto no destructivo, como una nueva pestaña, para conservar la sesión en memoria de la pestaña original.

### 7. Shell global y navegación local separadas

`AppHeader` será parte del shell compartido para todas las rutas y permanecerá visible al desplazarse. Las guías no crearán una cabecera global alternativa.

Cada página de guía añadirá debajo:

- breadcrumbs;
- navegación entre capítulos del módulo;
- tabla de contenidos del capítulo actual;
- prácticas relacionadas.

En escritorio, capítulo y tabla de contenidos podrán ser sticky bajo el navbar. En móvil se presentarán mediante controles colapsables, evitando una fila horizontal de numerosas tarjetas.

### 8. Migración compatible y validación incremental

Primero se introducirá el nuevo modelo y manifest manteniendo el contenido actual consumible. Después se clasificará y moverá el Markdown, se habilitarán las rutas nuevas y finalmente se retirará el renderizado de colecciones concatenadas.

Las redirecciones y pruebas de enlaces se incorporarán antes de retirar las rutas anteriores. La migración se considerará completa cuando todas las referencias se resuelvan y no queden secciones sin módulo.

### 9. Currículo inicial con conjuntos fijos de ejercicios

Cada sección nueva publicada por este cambio tendrá exactamente 10 ejercicios nuevos con identificadores propios. No se compartirán instancias de ejercicio entre secciones, aunque puedan evaluar conceptos relacionados.

Cada conjunto utilizará al menos tres de los cuatro tipos soportados (`multiple-choice`, `fill-blank`, `error-correction` y `rewrite`) para evitar secciones compuestas por una sola interacción. Todos los ejercicios conservarán evaluación determinista, feedback explicativo, etiquetas pedagógicas y al menos una referencia profunda al concepto teórico evaluado.

Los capítulos teóricos podrán declarar si forman parte del currículo práctico inicial. Cada capítulo marcado para práctica deberá estar cubierto por al menos una sección del módulo correspondiente. Esta marca permite conservar capítulos introductorios, resúmenes o diccionarios sin obligarlos artificialmente a tener una sección propia.

Alternativa descartada: definir solamente secciones vacías o reutilizar los ejercicios profesionales actuales como cobertura de los módulos CEFR. Eso no satisface el objetivo de practicar tiempos verbales, modales, voz pasiva y el resto del temario por nivel.

## Risks / Trade-offs

- [La separación C1/C2 puede ser pedagógicamente ambigua] → Mantener un inventario explícito de subsecciones, clasificar antes de mover y no completar lagunas inventando contenido.
- [Los enlaces profundos pueden romperse al cambiar encabezados] → Usar anchors públicos estables definidos en el manifest y validarlos contra el Markdown.
- [La división de archivos puede perder o duplicar texto] → Comparar el inventario de encabezados y bloques antes y después de la migración y probar que cada fuente antigua tenga un destino.
- [Una referencia puede abrir demasiados enlaces durante la sesión] → Mostrar referencias generales agrupadas y limitar el feedback a las referencias declaradas para el ejercicio actual.
- [El navbar sticky puede competir con sidebars sticky] → Definir una altura compartida y offsets consistentes, y validar breakpoints móviles y de escritorio.
- [Generalizar tópicos puede dejar nombres profesionales en APIs] → Mantener compatibilidad interna inicialmente y tratar un renombrado completo como refactor posterior si no aporta comportamiento.
- [Las rutas combinadas antiguas no siempre tienen un destino único] → Usar una página de transición para B1-B2 y C1-C2 en lugar de redirigir silenciosamente al nivel incorrecto.

## Migration Plan

1. Añadir módulos, B1 y las nuevas relaciones al modelo y al validador, conservando temporalmente el catálogo actual.
2. Crear el manifest de guías y registrar todos los capítulos y anchors actuales.
3. Inventariar y clasificar las subsecciones de B1-B2 y C1-C2; documentar las que no tengan asignación inequívoca.
4. Crear los cinco directorios y mover el contenido de forma literal a capítulos específicos.
5. Implementar las rutas de centro, módulo y capítulo, junto con el shell global.
6. Migrar referencias embebidas a destinos del manifest y validar todas las relaciones.
7. Definir las secciones del currículo inicial y autorar 10 ejercicios nuevos, variados y referenciados para cada sección.
8. Cambiar el catálogo a navegación modular y mostrar referencias en sección, feedback y capítulos.
9. Añadir compatibilidad para URLs anteriores y retirar el renderizado concatenado.
10. Ejecutar pruebas de esquema, currículo, rutas, catálogo, runner y navegación responsive.

Para rollback, las rutas y el modelo anteriores se mantendrán hasta que las nuevas referencias y rutas estén verificadas. Los movimientos de Markdown deben realizarse en commits o pasos reversibles sin eliminar las fuentes anteriores antes de completar la comparación.

## Open Questions

- La clasificación exacta de subsecciones compartidas entre C1 y C2 deberá resolverse durante el inventario editorial.
- La cantidad final de secciones por módulo dependerá de los capítulos que el inventario marque para práctica y no tiene que ser uniforme entre módulos.
- Las prácticas relacionadas podrían mostrarse al final del capítulo o en una columna lateral; la decisión final dependerá de la validación responsive.
