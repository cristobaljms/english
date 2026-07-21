# English Guide

Aplicación Next.js para consultar guías de inglés organizadas por nivel.

## Estructura del contenido

El contenido vive en `content/` y está dividido en capítulos numerados:

- `content/b1-b2/`: guía para pasar de B1 a B2.
- `content/c1-c2/`: guía avanzada para C1 y C2.

La numeración de los archivos define el orden en el que se renderizan dentro de la app. Para agregar o reordenar capítulos, crea o renombra archivos Markdown en la carpeta correspondiente.

## Rutas

- `/`: guía B1-B2.
- `/advanced`: guía C1-C2.

## Desarrollo

```bash
npm run dev
```

Abre `http://localhost:3000` en el navegador.

## Validación

```bash
npm run lint
npm run build
```
