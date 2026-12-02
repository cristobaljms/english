# Fluent Engineer

Aplicación Next.js para practicar inglés B2-C1 en situaciones reales de software engineering. Incluye sesiones sin autenticación ni progreso persistente, feedback inmediato, puntuación final y guías de referencia.

## Experiencia

- Catálogo filtrable por nivel CEFR y tópico profesional.
- Secciones de Agile communication, code review y software architecture.
- Ejercicios de selección, completar, corregir y reescribir.
- Resultado por sesión con puntuación y desglose por competencia.
- Sin vidas, rachas, rankings ni cuentas.

## Estructura del contenido

El banco estructurado vive en `app/data/practice-content.ts`. Cada sección declara:

- Un ID y slug estables.
- Nivel, tópico, objetivos y duración.
- IDs de ejercicios y referencias.
- Una versión para facilitar migraciones futuras.

Los tipos, validadores y motor portable viven en `app/lib/practice/`. Zod valida IDs, relaciones y respuestas durante la carga y el build. Para agregar contenido:

1. Agrega o reutiliza un tópico y una referencia.
2. Crea ejercicios con IDs únicos y respuestas deterministas.
3. Crea la sección y relaciona sus ejercicios y referencias.
4. Ejecuta `npm test` y `npm run build`; el contenido inválido hace fallar la validación.

Las guías Markdown originales permanecen en `content/`:

- `content/b1-b2/`: guía para pasar de B1 a B2.
- `content/c1-c2/`: guía avanzada para C1 y C2.
- `content/software-engineering/`: inglés aplicado al trabajo en software.

La numeración define el orden de los capítulos. Las referencias de ejercicios son contenido estructurado separado para que una edición de la guía no cambie accidentalmente una evaluación.

## Rutas

- `/`: catálogo de práctica.
- `/practice/[slug]`: introducción, sesión y resultado temporal.
- `/reference/[slug]`: referencia contextual estructurada.
- `/reference/guides/b1-b2`: guía B1-B2.
- `/reference/guides/c1-c2`: guía C1-C2.
- `/reference/guides/software-engineering`: guía para software engineering.

Las rutas históricas `/advanced` y `/software-engineering` redirigen a las nuevas guías.

## Desarrollo

```bash
npm run dev
```

Abre `http://localhost:3000` en el navegador.

## Validación

```bash
npm run lint
npm test
npm run build
```
