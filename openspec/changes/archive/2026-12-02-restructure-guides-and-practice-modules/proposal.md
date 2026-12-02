## Why

El catálogo actual mezcla nivel CEFR y tópico profesional en una lista plana, mientras las guías agrupan B1-B2 y C1-C2 en documentos extensos cuya navegación no coincide con la práctica. Se necesita una estructura común de cinco módulos, rutas teóricas estables y referencias profundas para que cada sección y ejercicio permita revisar exactamente la teoría que evalúa.

## What Changes

- Introducir cinco módulos principales de aprendizaje: B1, B2, C1, C2 y Software Engineering.
- Agrupar las secciones de práctica por módulo; los cuatro módulos CEFR contendrán secciones de su mismo nivel y Software Engineering admitirá secciones de distintos niveles.
- Crear un currículo inicial de secciones para los cinco módulos y autorar exactamente 10 ejercicios nuevos y únicos para cada sección nueva.
- Exigir variedad de interacciones, feedback explicativo y al menos una referencia teórica específica en cada ejercicio nuevo.
- **BREAKING**: ampliar el rango de niveles soportados para incluir B1 y sustituir el catálogo plano por navegación modular.
- Reorganizar las fuentes de teoría en `content/b1`, `content/b2`, `content/c1`, `content/c2` y `content/software-engineering`, conservando y reclasificando el contenido existente sin reescribirlo.
- Publicar una portada de guías, una ruta independiente por módulo y una ruta estable por capítulo.
- Mantener un navbar global y persistente en práctica y guías, complementado por navegación local del temario.
- Vincular cada sección con una o más referencias teóricas generales y cada ejercicio con las subsecciones específicas que explican el concepto evaluado.
- Añadir navegación bidireccional: desde la práctica hacia la teoría y desde cada capítulo teórico hacia las prácticas relacionadas.
- Conservar las URLs antiguas mediante redirecciones hacia las nuevas rutas cuando exista un destino equivalente.

## Capabilities

### New Capabilities

- `learning-modules`: Define los cinco módulos, sus reglas de nivel, orden, metadatos y relación con secciones y capítulos teóricos.
- `guide-navigation`: Define el centro de guías, las rutas independientes por módulo y capítulo, el navbar global persistente y la navegación local responsive.
- `practice-curriculum`: Define la cobertura inicial de secciones y el conjunto obligatorio de 10 ejercicios nuevos, variados, evaluables y referenciados por sección.

### Modified Capabilities

- `structured-learning-content`: Amplía los niveles a B1-C2, relaciona secciones con módulos y convierte las referencias en destinos teóricos profundos y validables.
- `practice-catalog`: Sustituye el catálogo plano por una entrada modular y filtros apropiados dentro de cada módulo.
- `contextual-reference`: Añade enlaces estables por capítulo y subsección, navegación bidireccional y conservación de rutas anteriores.
- `practice-session`: Hace accesibles las referencias generales de la sección y las referencias específicas de cada ejercicio sin perder el estado de la sesión.

## Impact

- Afecta el modelo y los esquemas de contenido de práctica, la carga y validación de Markdown, el catálogo, las páginas de guía, el runner y la navegación global.
- Requiere reclasificar los documentos de `content/b1-b2` y `content/c1-c2`, dividir capítulos con temas múltiples y mapear anchors estables sin alterar el texto pedagógico.
- Requiere autorar y revisar un volumen significativo de ejercicios nuevos para cada sección incorporada en B1, B2, C1, C2 y Software Engineering.
- Cambia las rutas públicas de guías y exige redirecciones para enlaces existentes.
- Requiere actualizar pruebas de esquemas, catálogo, navegación de guías, referencias y sesión.
- No añade autenticación, backend, persistencia de progreso ni nuevas dependencias obligatorias.
