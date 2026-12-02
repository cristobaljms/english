## 1. Modelo modular y validación

- [x] 1.1 Añadir B1, `LearningModule`, `moduleId` y metadatos de orden a los tipos de contenido de práctica
- [x] 1.2 Extender los esquemas para validar los cinco módulos, sus slugs únicos y la compatibilidad entre módulo CEFR y nivel de sección
- [x] 1.3 Generalizar los tópicos para clasificar secciones lingüísticas y profesionales dentro de un módulo
- [x] 1.4 Actualizar las pruebas de esquemas con casos B1, módulos mixtos válidos y relaciones de nivel inválidas

## 2. Manifest y procesamiento de guías

- [x] 2.1 Definir el manifest tipado de módulos, capítulos, archivos fuente, orden y anchors públicos
- [x] 2.2 Adaptar el parser Markdown para cargar un capítulo individual y asignar anchors estables desde el manifest
- [x] 2.3 Validar archivos ausentes, capítulos o anchors duplicados y metadatos que no correspondan con los encabezados Markdown
- [x] 2.4 Añadir pruebas unitarias del manifest, parser, anchors estables y fallos de validación

## 3. Reorganización editorial del contenido

- [x] 3.1 Inventariar encabezados y bloques de `content/b1-b2` y clasificarlos como B1 o B2 sin alterar su texto pedagógico
- [x] 3.2 Inventariar encabezados y bloques de `content/c1-c2` y resolver explícitamente la clasificación C1 o C2 antes de moverlos
- [x] 3.3 Inventariar los capítulos de Software Engineering y separar los archivos que contienen varios escenarios enlazables
- [x] 3.4 Crear `content/b1`, `content/b2`, `content/c1`, `content/c2` y reorganizar el texto existente según los inventarios
- [x] 3.5 Reorganizar `content/software-engineering` en capítulos específicos conservando explicaciones y ejemplos
- [x] 3.6 Verificar que cada bloque de contenido anterior tenga un destino nuevo y que no existan pérdidas o duplicados involuntarios

## 4. Rutas y navegación de guías

- [x] 4.1 Crear la portada `/reference/guides` con tarjetas para los cinco módulos
- [x] 4.2 Crear la ruta de módulo `/reference/guides/[module]` con descripción y capítulos ordenados
- [x] 4.3 Crear la ruta `/reference/guides/[module]/[chapter]` con contenido de un capítulo, breadcrumbs y tabla de contenidos
- [x] 4.4 Integrar `AppHeader` en un shell compartido y hacerlo persistente sin duplicarlo en las páginas existentes
- [x] 4.5 Implementar navegación local de capítulos y subsecciones usable en escritorio y mediante controles colapsables en móvil
- [x] 4.6 Añadir rutas de transición o redirecciones para las URLs anteriores B1-B2, C1-C2 y Software Engineering
- [x] 4.7 Añadir pruebas de generación de rutas, recursos inexistentes, compatibilidad anterior y navegación responsive (pruebas unitarias de rutas; 404 y redirecciones verificados con build y servidor; navegación responsive verificada en navegador)

## 5. Catálogo modular de práctica

- [x] 5.1 Registrar los módulos y asignar `moduleId` a todas las secciones profesionales existentes
- [x] 5.2 Reemplazar la entrada plana del catálogo por las cinco tarjetas de módulo y una vista de secciones del módulo seleccionado
- [x] 5.3 Mantener filtro por tópico dentro de cada módulo y mostrar filtro de nivel solamente en módulos mixtos
- [x] 5.4 Actualizar textos, badges, estados vacíos y metadatos para incluir B1 y la nueva jerarquía
- [x] 5.5 Actualizar pruebas del catálogo para módulos CEFR, Software Engineering mixto, filtros y acceso directo a sección

## 6. Referencias profundas y bidireccionales

- [x] 6.1 Cambiar `LearningReference` de contenido embebido a destino estructurado de módulo, capítulo y anchor opcional
- [x] 6.2 Implementar una función compartida para resolver URLs teóricas y validar cada destino contra el manifest
- [x] 6.3 Migrar las referencias actuales de secciones y ejercicios a los capítulos y anchors reorganizados
- [x] 6.4 Mostrar referencias generales en la página de sección antes de iniciar la sesión
- [x] 6.5 Mostrar las referencias específicas del ejercicio dentro del feedback y abrirlas sin destruir el estado de la sesión
- [x] 6.6 Derivar y mostrar las prácticas relacionadas en cada capítulo a partir de los `referenceIds`
- [x] 6.7 Añadir pruebas de enlaces profundos, referencias rotas, estado de sesión conservado y relación bidireccional

## 7. Contenido inicial por módulo

- [x] 7.1 Marcar en el manifest los capítulos que forman parte del currículo práctico inicial y validar que cada uno tenga al menos una sección
- [x] 7.2 Definir las secciones B1 y autorar exactamente 10 ejercicios nuevos y únicos por sección
- [x] 7.3 Definir las secciones B2 y autorar exactamente 10 ejercicios nuevos y únicos por sección
- [x] 7.4 Definir las secciones C1 y autorar exactamente 10 ejercicios nuevos y únicos por sección
- [x] 7.5 Definir secciones C2 para todos los temas con teoría suficiente y autorar exactamente 10 ejercicios nuevos y únicos por sección
- [x] 7.6 Conservar las secciones existentes de Software Engineering, completar sus referencias y autorar exactamente 10 ejercicios para cada sección profesional nueva
- [x] 7.7 Distribuir en cada sección nueva al menos tres tipos de ejercicio soportados con evaluación determinista y feedback explicativo
- [x] 7.8 Validar que cada ejercicio nuevo tenga etiquetas pedagógicas y al menos una referencia profunda al concepto evaluado
- [x] 7.9 Añadir pruebas que rechacen secciones nuevas con una cantidad distinta de 10, variedad insuficiente, ejercicios compartidos o referencias ausentes

## 8. Verificación integral

- [x] 8.1 Ejecutar las pruebas unitarias y de componentes relacionadas con esquemas, parser, catálogo, runner y guías
- [x] 8.2 Ejecutar lint, type-check y build de producción para verificar contenido y parámetros estáticos
- [ ] 8.3 Recorrer en escritorio y móvil los cinco módulos, capítulos, anchors, enlaces de práctica y navegación sticky
- [x] 8.4 Comprobar las URLs anteriores, los destinos no encontrados y que ninguna referencia publicada produzca un enlace roto
