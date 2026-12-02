## Why

DevLingo mezcla explicaciones, instrucciones, guías y etiquetas de interfaz en español con el inglés que se practica, lo que rompe la inmersión y obliga al usuario a traducir en lugar de pensar en inglés. Además, mantener dos temas visuales agrega superficie de mantenimiento sin valor de producto; un único tema oscuro mantiene la interfaz enfocada y consistente.

## What Changes

- Traducir al inglés todo el texto visible para el usuario: navegación, botones, etiquetas, ARIA labels, estados vacíos, feedback, resultados, metadatos de página y el atributo `<html lang>`.
- Traducir al inglés todo el banco de práctica: descripciones de tópicos, metadatos de secciones, títulos y resúmenes de referencias, instrucciones de ejercicios, instrucciones por defecto de los builders y explicaciones de cada ejercicio.
- Traducir al inglés todos los capítulos Markdown de `content/b1`, `content/b2`, `content/c1`, `content/c2` y `content/software-engineering`, conservando su cobertura pedagógica, ejemplos y tablas.
- Sustituir las columnas de equivalencias en español (diccionario y glosarios técnicos) por definiciones en inglés, y la pronunciación aproximada para hispanohablantes por un respelling fonético en inglés.
- **BREAKING**: renombrar al inglés los slugs de capítulos, nombres de archivos Markdown, anchors públicos y títulos de capítulos (por ejemplo `tiempos-verbales-basicos` → `basic-verb-tenses`).
- Agregar redirecciones permanentes desde cada URL de capítulo en español hacia su equivalente en inglés y actualizar las redirecciones heredadas existentes para que apunten a los nuevos slugs.
- Traducir los mensajes de error de validación de contenido que emiten los loaders de guías y práctica.
- Agregar una verificación automatizada que falle cuando aparezca texto en español en el contenido o la interfaz visible para el usuario.
- **BREAKING**: eliminar el modo claro y el control de tema; la aplicación siempre renderiza la paleta oscura, ignora cualquier preferencia almacenada y deja de consultar `prefers-color-scheme`.
- Fuera de alcance: la documentación para desarrolladores (`README.md`, `openspec/config.yaml`, specs de OpenSpec) y los archivos de trabajo en la raíz (`guide.md`, `prompt-diseno-app-movil.md`) permanecen en español.

## Capabilities

### New Capabilities
- `english-immersion`: toda la interfaz, el contenido de práctica, las referencias y las guías visibles para el usuario se presentan exclusivamente en inglés, con una verificación automatizada que lo garantiza.
- `dark-theme`: la aplicación renderiza un único tema visual oscuro, sin cambio de tema.

### Modified Capabilities
- `guide-navigation`: la navegación global deja de incluir el control de tema; la compatibilidad de rutas anteriores incluye los slugs de capítulos en español.
- `contextual-reference`: la conservación de las guías exige traducciones al inglés del contenido pedagógico, y los anchors públicos pasan a ser identificadores en inglés.

## Impact

- **UI**: `app/layout.tsx`, `app/components/*` (header, catálogo, tarjetas de módulo, runner, navegación de capítulo), `app/page.tsx`, `app/practice/[slug]/page.tsx`, `app/modules/[module]/page.tsx`, `app/reference/guides/**`.
- **Tema**: eliminar `app/components/theme-toggle.tsx`; quitar el script `theme-init`; reducir `app/globals.css` a tokens oscuros.
- **Datos de contenido**: `app/data/practice-*.ts`, `app/data/practice-builders.ts`, `app/data/guide-manifest.ts`.
- **Guías**: todos los archivos Markdown bajo `content/` (traducidos y renombrados).
- **Rutas**: redirecciones en `next.config.ts` para slugs en español y rutas heredadas.
- **Librerías y tests**: mensajes de `app/lib/guide-content.ts`; tests que verifican textos, slugs o comportamiento de tema en español; nuevo test de regresión de idioma.
- **Enlaces externos**: las URLs de capítulos guardadas siguen funcionando mediante redirección, pero los deep links a anchors en español aterrizan al inicio del capítulo.
- Sin dependencias nuevas.
