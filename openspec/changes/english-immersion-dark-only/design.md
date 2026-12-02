## Context

La aplicación tiene texto en español en cuatro capas:

1. **Interfaz**: etiquetas, botones, ARIA labels, feedback y metadatos en `app/components/*`, `app/page.tsx`, `app/modules/**`, `app/practice/**`, `app/reference/guides/**` y `app/layout.tsx` (`lang="es"`, `description`).
2. **Banco de práctica**: ~8.300 líneas en `app/data/practice-*.ts`. Las opciones, prompts y respuestas aceptadas ya están en inglés; el español está en descripciones de tópicos, metadatos de secciones, títulos/resúmenes de referencias, instrucciones y explicaciones. La instrucción por defecto de `multipleChoice` y `textExercise` vive en `app/data/practice-builders.ts`.
3. **Guías**: ~35 capítulos Markdown en `content/` con prosa en español, nombres de archivo y slugs en español (`guide-manifest.ts`), anchors derivados de encabezados en español y tablas con columnas de equivalencias en español o pronunciación para hispanohablantes.
4. **Mensajes de validación**: `app/lib/guide-content.ts` y validadores de práctica.

El tema se resuelve con un script `beforeInteractive` en `app/layout.tsx` que lee `localStorage` y `prefers-color-scheme`, un `ThemeToggle` en `app/components/app-header.tsx` y dos juegos de tokens CSS en `app/globals.css` (`:root` claro y `html[data-theme='dark']`).

Ya existen tests que resuelven cada `LearningReference` contra el Markdown cargado (`app/lib/guide-links.test.ts`) y validan el manifest (`app/lib/guide-content.test.ts`), lo que protege anchors y archivos durante el renombrado.

## Goals / Non-Goals

**Goals:**

- Cero texto en español visible para el usuario en interfaz, práctica, referencias y guías.
- Slugs, archivos y anchors públicos en inglés, con redirección desde las URLs de capítulo anteriores.
- Conservar la cobertura pedagógica: cada regla, ejemplo, tabla y explicación sigue existiendo en inglés.
- Un único tema oscuro sin parpadeo ni dependencia de preferencias del sistema.
- Una verificación automatizada que impida reintroducir español.

**Non-Goals:**

- Traducir `README.md`, `openspec/**`, `guide.md` o `prompt-diseno-app-movil.md`.
- Cambiar IDs de ejercicios, secciones, tópicos o referencias, respuestas aceptadas, opciones o puntuación.
- Agregar internacionalización (i18n) o un selector de idioma.
- Redirigir fragmentos (`#anchor`) en español hacia anchors en inglés.
- Rediseñar la paleta oscura actual.

## Decisions

### 1. Traducción directa en el código, sin capa i18n

Los textos se reemplazan en su lugar (componentes, datos y Markdown). Un sistema i18n (por ejemplo `next-intl`) solo tiene sentido con más de un idioma, y el objetivo explícito es eliminar el español.

*Alternativa descartada*: catálogo de mensajes con locale `en` único; agrega indirección y dependencias sin beneficio.

### 2. Alcance de la traducción del banco de práctica

Se traducen únicamente campos en prosa: `Topic.description`, `title`/`description`/`objectives` de secciones, `LearningReference.title`/`summary`, `instruction` y `explanation` de ejercicios, y los defaults de los builders. No se modifican `id`, `slug` de secciones y tópicos, `prompt`, `options`, `acceptedAnswers`, `correctOptionId`, `points` ni `tags`. Las explicaciones se reescriben como explicaciones naturales en inglés (no traducción literal), conservando la regla que justifica la respuesta correcta. Se incrementa `version` solo si el validador o tests lo requieren; el cambio no altera la evaluación.

### 3. Contenido dependiente del español

- **Diccionario B2 y glosarios técnicos** (`Inglés | Español | Notas`): la columna de español se reemplaza por una definición en inglés (`Term | Meaning | Notes`/`Example`), estilo diccionario monolingüe. Las notas de corrección ortográfica se conservan en inglés ("Common misspelling: …").
- **Falsos amigos**: se explican en inglés sin citar la palabra española (por ejemplo, "*compliment* means praise, not *complement*").
- **Pronunciación** en el apéndice C2: la aproximación para hispanohablantes (`jíiz`) se reemplaza por un respelling en inglés con la sílaba tónica en mayúsculas (`HEEZ`), y la nota introductoria se traduce.

*Alternativa descartada*: IPA; es más precisa pero menos legible para el público objetivo y más costosa de producir de forma consistente.

### 4. Mapeo de slugs y archivos

Cada capítulo conserva su prefijo numérico de orden y cambia slug, archivo y título al inglés. Slugs ya en inglés (`reported-speech`, `wish-if-only`, `small-talk`) no cambian.

| Módulo | Slug anterior | Slug nuevo |
| --- | --- | --- |
| b1, c1, software-engineering | `introduccion-e-indice` | `introduction-and-index` |
| b1 | `tiempos-verbales-basicos` | `basic-verb-tenses` |
| b1 | `modales-basicos` | `basic-modals` |
| b1 | `voz-pasiva` | `passive-voice` |
| b1 | `condicionales-basicos` | `basic-conditionals` |
| b1 | `relative-clauses-basicas` | `basic-relative-clauses` |
| b1 | `gerundios-e-infinitivos-basicos` | `basic-gerunds-and-infinitives` |
| b2 | `tiempos-verbales-avanzados` | `advanced-verb-tenses` |
| b2, c1 | `modales-avanzados` | `advanced-modals` |
| b2 | `condicionales-avanzados` | `advanced-conditionals` |
| b2, c1 | `relative-clauses-avanzadas` | `advanced-relative-clauses` |
| b2, c1 | `gerundios-e-infinitivos-avanzados` | `advanced-gerunds-and-infinitives` |
| b2 | `conectores` | `connectors` |
| b2 | `tablas-comparativas-y-referencia-rapida` | `comparison-tables-and-quick-reference` |
| b2 | `errores-comunes` | `common-mistakes` |
| b2 | `diccionario` | `vocabulary` |
| b2, c2 | `resumen-final` | `final-summary` |
| c1 | `estructuras-avanzadas` | `advanced-structures` |
| c1 | `reported-speech-avanzado` | `advanced-reported-speech` |
| c1 | `discourse-markers-y-conectores-avanzados` | `discourse-markers-and-advanced-connectors` |
| c2 | `phrasal-verbs-avanzados` | `advanced-phrasal-verbs` |
| c2 | `idioms-y-expresiones` | `idioms-and-expressions` |
| c2 | `registro-y-estilo` | `register-and-style` |
| c2 | `errores-comunes-c1-c2` | `common-mistakes-c1-c2` |
| c2 | `apendice-contracciones-conexiones-y-reducciones` | `appendix-contractions-linking-and-reductions` |
| software-engineering | `terminologia-tecnica-y-jerga` | `technical-terminology-and-jargon` |
| software-engineering | `comunicacion-agile` | `agile-communication` |
| software-engineering | `arquitectura-y-flujos-logicos` | `architecture-and-logical-flows` |
| software-engineering | `gramatica-academica-compleja` | `complex-academic-grammar` |
| software-engineering | `escenarios-operaciones-y-producto` | `scenarios-operations-and-product` |
| software-engineering | `escenarios-entrevistas-y-frases` | `scenarios-interviews-and-phrases` |

Los archivos se renombran con `git mv` (por ejemplo `01-tiempos-verbales-basicos.md` → `01-basic-verb-tenses.md`) para preservar historial.

### 5. Redirecciones desde slugs en español

El mapeo anterior → nuevo vive en un único módulo de datos de compatibilidad (`app/data/legacy-guide-slugs.ts`) consumido por `next.config.ts`, que genera redirecciones `permanent: true` para `/reference/guides/<module>/<slug-anterior>`. Las redirecciones heredadas existentes (`/reference/agile-status-updates`, etc.) se actualizan para apuntar directamente a los slugs nuevos, evitando cadenas de redirección. Este módulo es la única excepción permitida de identificadores en español y queda excluido de la verificación de idioma.

*Alternativa descartada*: mantener slugs en español; contradice el objetivo de inmersión total porque las URLs son visibles.

### 6. Anchors

Los anchors se derivan del texto del encabezado (o de overrides en `anchors` del manifest). Al traducir los encabezados se generan anchors en inglés; se actualizan todos los `anchorId` de `LearningReference` (~150) y los overrides del manifest. `guide-links.test.ts` garantiza que cada referencia resuelve a un anchor existente. Los fragmentos en español de enlaces externos no se redirigen (el servidor no recibe el fragmento); aterrizan al inicio del capítulo correcto.

*Alternativa descartada*: renderizar `<span id>` alias con los anchors antiguos; reintroduce identificadores en español en el DOM y el manifest a cambio de un beneficio marginal.

### 7. Verificación automatizada de idioma

Un test Vitest (`app/lib/english-only.test.ts`) recorre:

- todos los archivos Markdown bajo `content/`;
- todos los valores string de tópicos, secciones, ejercicios y referencias cargados desde `app/data/practice-content.ts` y `guide-manifest.ts`;
- los literales de texto de los archivos `.tsx` bajo `app/` (excluyendo tests).

Falla si encuentra caracteres exclusivos del español (`á é í ó ú ñ ü ¿ ¡`) o palabras funcionales de alta señal y baja ambigüedad (`que`, `para`, `los`, `las`, `del`, `una`, `porque`, `cuando`, `pero`, `también`, `ejemplo`, `usa`, …) como palabras completas. Admite una allowlist explícita y pequeña para falsos positivos justificados (por ejemplo nombres propios o préstamos como *café*). Reporta archivo, campo o línea para facilitar la corrección.

*Alternativa descartada*: detección de idioma con una librería; agrega dependencia y es poco fiable en fragmentos cortos.

### 8. Tema oscuro único

- `app/globals.css`: los valores oscuros pasan a `:root`, `html { color-scheme: dark; }`, y se eliminan el bloque claro y los selectores `html[data-theme='dark']`.
- `app/layout.tsx`: se elimina el script `theme-init` y `suppressHydrationWarning` (que existía por la mutación de `data-theme`); `lang="en"`.
- Se elimina `app/components/theme-toggle.tsx` y su uso en `AppHeader`.
- La clave `english-guide-theme` en `localStorage` de usuarios existentes queda sin uso; no se limpia porque no afecta el render.

*Alternativa descartada*: conservar `data-theme="dark"` fijo; mantiene una indirección sin propósito.

## Risks / Trade-offs

- [Volumen de traducción (~12.000 líneas) introduce errores o pérdida de contenido] → Traducir por módulo en lotes revisables, comparar conteo de encabezados, ejemplos y filas de tablas antes/después, y apoyarse en tests de anchors y validación de contenido.
- [Traducción literal produce explicaciones poco naturales] → Reescribir explicaciones como un docente nativo, conservando la regla gramatical y el motivo de la respuesta correcta.
- [Falsos positivos en la verificación de idioma] → Lista de palabras de alta señal, coincidencia por palabra completa y allowlist explícita y revisada.
- [Enlaces externos con anchors en español pierden la subsección] → Aceptado; la redirección de capítulo conserva el destino principal.
- [Usuarios que preferían el modo claro] → Decisión de producto explícita; la paleta oscura actual ya cumple contraste.
- [Cambios de texto rompen tests existentes que buscan etiquetas en español] → Actualizar tests a las nuevas etiquetas en inglés como parte del mismo cambio.

## Migration Plan

1. Eliminar el tema claro (cambio aislado y verificable).
2. Traducir la interfaz y mensajes de validación; actualizar tests de componentes.
3. Renombrar archivos, slugs y títulos en el manifest y agregar redirecciones.
4. Traducir guías y banco de práctica módulo por módulo (B1, B2, C1, C2, Software Engineering), actualizando `anchorId` en cada lote.
5. Agregar la verificación de idioma y corregir los hallazgos restantes.
6. Ejecutar `npm run lint`, `npm test` y `npm run build`; verificar manualmente rutas antiguas y nuevas en el navegador.

Rollback: revertir el cambio completo con git; no hay datos persistentes ni backend afectados.

## Open Questions

- Ninguna bloqueante. El formato del respelling de pronunciación puede ajustarse durante la implementación si resulta poco claro.
