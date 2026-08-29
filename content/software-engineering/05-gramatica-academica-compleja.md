# PARTE V: GRAMÁTICA ACADÉMICA COMPLEJA

Puntuación: 0.15

Este tema ya está ampliamente cubierto en el temario general. Para ingeniería de software, la recomendación es no estudiarlo como prioridad alta: la claridad directa suele ser más valiosa que la sofisticación gramatical. Un mensaje técnicamente preciso con pequeños errores menores funciona mejor que una frase compleja que oculta la intención.

## Enlaces al temario existente

- <a href="/#parte-i-tiempos-verbales">Tiempos Verbales B1-B2</a>
- <a href="/#parte-ii-modales">Modales B1-B2</a>
- <a href="/#parte-iv-condicionales">Condicionales B1-B2</a>
- <a href="/#parte-v-relative-clauses">Relative Clauses B1-B2</a>
- <a href="/#parte-vi-reported-speech">Reported Speech B1-B2</a>
- <a href="/advanced#parte-i-estructuras-avanzadas">Estructuras Avanzadas C1-C2</a>
- <a href="/advanced#parte-ii-modales-avanzados">Modales Avanzados C1-C2</a>
- <a href="/advanced#parte-ix-registro-y-estilo">Registro y Estilo C1-C2</a>

## Qué gramática sí priorizar para software

| Necesidad | Estructura | Ejemplo |
| --- | --- | --- |
| Estado actual | Present simple / present continuous | The endpoint returns 500. I am investigating it. |
| Trabajo terminado | Present perfect | I have fixed the failing test. |
| Plan inmediato | Going to / will | I am going to deploy this to staging. |
| Condiciones | If + present / modal | If CI passes, we can merge it. |
| Recomendaciones | should / could / might | We should add a regression test. |
| Causa | because / due to | The build failed because the snapshot changed. |
| Incertidumbre | seems / looks like / may / might | It looks like a caching issue. |
| Voz pasiva útil | is deployed / was introduced | The bug was introduced in the last release. |

## Reescritura: complejo vs claro

| Evita si no aporta | Mejor para el trabajo |
| --- | --- |
| Having been previously deployed, the service started exhibiting unexpected behavior. | After the deployment, the service started failing. |
| It would appear that the implementation might not be entirely aligned with the desired outcome. | The implementation does not match the expected behavior. |
| The aforementioned endpoint is currently presenting intermittent unavailability. | The endpoint is intermittently unavailable. |
| Provided that the pipeline were to complete successfully, the branch could then be merged. | If the pipeline passes, we can merge the branch. |
| The issue could potentially have been caused by an incorrectly configured environment variable. | The issue may be caused by a wrong environment variable. |

## Frases simples que cubren la mayoría del trabajo

1. The issue happens when the user clicks the button twice.
2. The endpoint returns an empty response.
3. The fix is ready for review.
4. I added tests for the edge case.
5. I am still investigating the root cause.
6. The deployment failed in staging.
7. We should roll back the release.
8. This change is backward compatible.
9. This may affect existing users.
10. The migration should run before the new code is deployed.
11. If the provider times out, we retry the request.
12. If the payload is invalid, the API returns 400.
13. The bug was introduced in the last refactor.
14. The service is currently unavailable.
15. We can merge this after QA signs off.
16. I need more context before estimating this.
17. The task is larger than expected.
18. The current approach works, but it is hard to maintain.
19. We should split this into smaller tickets.
20. I will follow up after checking the logs.

## Regla práctica

Antes de usar una estructura compleja, pregúntate:

1. ¿Hace el mensaje más claro?
2. ¿Reduce ambigüedad técnica?
3. ¿Es normal en Slack, PRs, tickets o documentación de ingeniería?

Si la respuesta es no, usa una frase más directa.

## Prioridad recomendada

| Prioridad | Tema | Motivo |
| --- | --- | --- |
| Alta | Vocabulario técnico + frases de daily/PR/review | Comunicación diaria crítica |
| Media | Conectores, condicionales, modales de sugerencia | Explicar sistemas y decisiones |
| Baja | Gramática académica avanzada | Útil para precisión, pero poco urgente |
