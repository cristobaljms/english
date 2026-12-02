## 1. Tema oscuro único

- [x] 1.1 Mover los tokens oscuros a `:root` en `app/globals.css`, fijar `html { color-scheme: dark; }` y eliminar el bloque claro y los selectores `html[data-theme='dark']`
- [x] 1.2 Eliminar el script `theme-init` y `suppressHydrationWarning` de `app/layout.tsx`
- [x] 1.3 Eliminar `app/components/theme-toggle.tsx` y su uso en `app/components/app-header.tsx`
- [x] 1.4 Verificar con `grep` que no quedan referencias a `data-theme`, `english-guide-theme`, `prefers-color-scheme` ni `ThemeToggle`

## 2. Interfaz en inglés

- [x] 2.1 Cambiar `lang="es"` a `lang="en"` y traducir `metadata.description` en `app/layout.tsx`
- [x] 2.2 Traducir textos y ARIA labels de `app-header.tsx`, `practice-catalog.tsx`, `practice-module-cards.tsx`, `practice-runner.tsx` y `guide-chapter-nav.tsx`
- [x] 2.3 Traducir textos de `app/page.tsx`, `app/modules/[module]/page.tsx`, `app/practice/[slug]/page.tsx` y las páginas bajo `app/reference/guides/**`
- [x] 2.4 Traducir los mensajes de validación de `app/lib/guide-content.ts` y de los validadores en `app/lib/practice/`
- [x] 2.5 Traducir las instrucciones por defecto de `multipleChoice` y `textExercise` en `app/data/practice-builders.ts`
- [x] 2.6 Actualizar los tests de componentes y librerías que verifican textos en español

## 3. Slugs, archivos y redirecciones

- [x] 3.1 Renombrar con `git mv` los archivos Markdown de `content/` según el mapeo del design, conservando el prefijo numérico
- [x] 3.2 Actualizar `slug`, `file`, `title` y `description` de módulos y capítulos en `app/data/guide-manifest.ts`
- [x] 3.3 Crear `app/data/legacy-guide-slugs.ts` con el mapeo módulo + slug anterior → slug nuevo
- [x] 3.4 Generar en `next.config.ts` redirecciones permanentes desde los slugs anteriores y actualizar las redirecciones heredadas para que apunten directamente a los slugs nuevos
- [x] 3.5 Actualizar `chapterSlug` en todas las `LearningReference` de `app/data/practice-*.ts` y los slugs usados en tests (`guide-routes`, `guide-links`, `schemas`)
- [x] 3.6 Agregar un test que verifique que cada slug anterior del mapeo apunta a un capítulo existente del manifest

## 4. Traducción de guías y banco de práctica

- [x] 4.1 B1: traducir los capítulos de `content/b1`, actualizar overrides de anchors y traducir tópicos, secciones, referencias (incluido `anchorId`), instrucciones y explicaciones de `app/data/practice-b1.ts`
- [x] 4.2 B2: traducir los capítulos de `content/b2` (convertir el diccionario a definiciones en inglés) y actualizar `app/data/practice-b2.ts`
- [x] 4.3 C1: traducir los capítulos de `content/c1` y actualizar `app/data/practice-c1.ts`
- [x] 4.4 C2: traducir los capítulos de `content/c2` (respelling de pronunciación en inglés en el apéndice) y actualizar `app/data/practice-c2.ts`
- [x] 4.5 Software Engineering: traducir los capítulos de `content/software-engineering` (glosarios con significado en inglés) y actualizar `app/data/practice-se.ts`
- [x] 4.6 Traducir los textos en español restantes de `app/data/practice-content.ts`
- [x] 4.7 Por cada módulo, comparar antes/después el número de encabezados, filas de tablas y ejemplos para confirmar que no se perdió cobertura
- [x] 4.8 Confirmar que IDs, prompts, opciones, respuestas aceptadas y puntos de los ejercicios no cambiaron (diff limitado a campos en prosa)

## 5. Verificación de idioma

- [x] 5.1 Crear `app/lib/english-only.test.ts` que recorra el Markdown de `content/`, los strings del contenido estructurado y los literales de `.tsx` bajo `app/` (excluyendo tests y `legacy-guide-slugs.ts`)
- [x] 5.2 Detectar caracteres exclusivos del español y palabras funcionales de alta señal por palabra completa, reportando archivo y campo o línea
- [x] 5.3 Agregar una allowlist explícita para falsos positivos justificados y un test que demuestre que un texto en español es rechazado
- [x] 5.4 Corregir todos los hallazgos hasta que la verificación pase

## 6. Validación final

- [x] 6.1 Ejecutar `npm run lint`, `npm test` y `npm run build` sin errores
- [x] 6.2 Verificar en el navegador catálogo, módulo, sesión de práctica con feedback, resultado y un capítulo de cada módulo: todo en inglés y en tema oscuro
- [x] 6.3 Verificar en el navegador que una URL con slug en español redirige al capítulo en inglés y que los enlaces de referencia abren el anchor correcto
- [x] 6.4 Verificar que con `prefers-color-scheme: light` y una preferencia `light` almacenada la aplicación sigue en tema oscuro
