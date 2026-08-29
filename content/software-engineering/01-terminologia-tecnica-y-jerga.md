# PARTE I: TERMINOLOGÍA TÉCNICA Y JERGA DE DESARROLLO

Puntuación: 0.95

Este es el bloque más importante porque concentra las palabras que llevan el significado técnico. En ingeniería de software, una palabra como `deploy`, `rollback`, `merge conflict` o `breaking change` puede resumir una acción, un riesgo y una decisión. Si entiendes la gramática pero no estas palabras, entiendes la forma del mensaje, pero no el trabajo.

## 1. Vocabulario esencial por categoría

| Inglés | Español práctico | Ejemplo |
| --- | --- | --- |
| repository / repo | repositorio | I pushed the changes to the repository. |
| branch | rama | Please create a new branch for this fix. |
| commit | commit / cambio guardado | This commit updates the validation logic. |
| pull request / PR | solicitud de cambios | I opened a PR for the login bug. |
| merge | fusionar | We can merge this once CI passes. |
| merge conflict | conflicto de merge | There is a merge conflict in the config file. |
| deployment | despliegue | The deployment failed in staging. |
| rollback | reversión | We should roll back the release. |
| pipeline | pipeline de CI/CD | The pipeline is failing on the test step. |
| build | compilación / build | The build is green now. |
| release | lanzamiento / versión | The release is scheduled for Friday. |
| hotfix | arreglo urgente | We need a hotfix for production. |
| bug | error | This bug affects checkout. |
| regression | regresión | The new change introduced a regression. |
| flaky test | test inestable | This looks like a flaky test. |
| refactoring | refactorización | This PR is mostly refactoring. |
| technical debt | deuda técnica | This module has a lot of technical debt. |
| breaking change | cambio incompatible | This is a breaking change for API clients. |
| backward compatible | compatible hacia atrás | The new field is backward compatible. |
| endpoint | endpoint | The endpoint returns a 403. |
| payload | cuerpo de datos | The payload is missing the user id. |
| schema | esquema | The database schema needs a migration. |
| migration | migración | The migration adds a nullable column. |
| cache | caché | The cache is returning stale data. |
| race condition | condición de carrera | The failure may be caused by a race condition. |
| bottleneck | cuello de botella | The query is the main bottleneck. |
| outage | caída del servicio | We had a short outage after the deploy. |

## 2. Verbos técnicos de alta frecuencia

| Verbo | Uso típico | Ejemplo |
| --- | --- | --- |
| deploy | subir a un entorno | We deployed the fix to production. |
| fetch | obtener datos | The client fetches the user profile. |
| parse | interpretar datos | The service parses the JSON payload. |
| render | mostrar UI | The component renders the empty state. |
| persist | guardar de forma duradera | We persist the session in Redis. |
| trigger | disparar | This event triggers a notification. |
| validate | validar | The API validates the request body. |
| mock | simular | We mock the payment provider in tests. |
| retry | reintentar | The job retries after five minutes. |
| throttle | limitar frecuencia | We throttle requests from the same IP. |
| debounce | retrasar ejecución | The search input is debounced. |
| deprecate | marcar como obsoleto | We deprecated the old endpoint. |
| migrate | migrar | We migrated the service to Node 20. |
| reproduce | reproducir | I cannot reproduce the bug locally. |
| investigate | investigar | I am investigating the root cause. |
| unblock | desbloquear | This change should unblock the release. |
| ship | entregar / lanzar | We can ship this behind a feature flag. |
| roll out | desplegar gradualmente | We will roll it out to 10% of users first. |
| roll back | revertir despliegue | We rolled back because errors spiked. |
| clean up | limpiar | I cleaned up unused imports. |

## 3. Frases listas para usar

1. I pushed the latest changes to the feature branch.
2. The PR is ready for review.
3. The build is failing because one unit test is broken.
4. CI is green now, so this should be safe to merge.
5. I rebased my branch on top of main.
6. There is a merge conflict in the package lock file.
7. The deployment to staging completed successfully.
8. The production deploy failed during the migration step.
9. We need to roll back the release until we understand the issue.
10. This is a small refactor with no behavior changes.
11. This change introduces a new required field.
12. That would be a breaking change for existing clients.
13. The endpoint returns stale data because of caching.
14. The payload is missing a required property.
15. The database migration is backward compatible.
16. The test is flaky; it fails only on CI.
17. I cannot reproduce the issue locally.
18. The logs show a timeout when calling the payment service.
19. The root cause seems to be a race condition.
20. We should add a retry with exponential backoff.
21. This module is hard to maintain because of technical debt.
22. We can hide the feature behind a feature flag.
23. The API contract should not change without versioning.
24. The query is slow because it does not use an index.
25. The UI renders the loading state correctly.
26. The service persists the token after login.
27. The worker processes jobs in batches.
28. The cache invalidation logic needs more tests.
29. The fix is deployed to staging and ready for QA.
30. I added logging to make the failure easier to diagnose.

## 4. Patrones de frase por intención

| Intención | Patrón | Ejemplo |
| --- | --- | --- |
| Reportar estado | X is passing/failing. | The pipeline is passing now. |
| Explicar causa | X fails because Y. | The build fails because the snapshot is outdated. |
| Explicar impacto | This affects X. | This affects users who sign in with Google. |
| Pedir acción | Could you X? | Could you review the migration? |
| Reducir riesgo | We should X before Y. | We should test this in staging before production. |
| Proponer alternativa | Another option is to X. | Another option is to cache the response. |
| Confirmar alcance | This only changes X. | This only changes the error message. |
| Marcar incertidumbre | It looks like X. | It looks like a caching issue. |

## 5. Mensajes técnicos completos

### Bug report corto

The checkout endpoint returns a 500 when the cart contains a discounted item. I can reproduce it locally with the attached payload. The logs show a null reference in the pricing service. I think the discount field is missing from the mock response.

### Actualización de PR

This PR adds validation for the signup payload, updates the error messages, and adds unit tests for missing email and invalid password cases. There are no database changes. The pipeline is green and the change is backward compatible.

### Incidente

After the latest deployment, error rates increased on the payment endpoint. We rolled back the release and the errors returned to normal. The likely cause is the new retry logic, which sends duplicate requests when the provider times out.

### Deuda técnica

The current implementation works, but it is difficult to extend because validation, parsing, and persistence are mixed in the same function. We should split the logic into smaller units before adding more payment methods.

## 6. Mini diccionario de confusiones comunes

| No digas | Di | Por qué |
| --- | --- | --- |
| I uploaded the code to production. | I deployed the code to production. | `Deploy` es el verbo natural para producción. |
| The test is red. | The test is failing. | `Red` se entiende, pero `failing` es más claro. |
| I made a PR. | I opened a PR. | `Open a PR` es la colocación común. |
| I will correct the bug. | I will fix the bug. | `Fix` es más natural en software. |
| The deploy broke production. | The deployment caused a production issue. | Más profesional y preciso. |
| I have a doubt. | I have a question. | `Doubt` suele sonar a desconfianza. |
| The page does not charge. | The page does not load. | `Load`, no `charge`. |
| I revised your code. | I reviewed your code. | `Review` para code review. |
| The code has debts. | The code has technical debt. | Es una frase fija. |
| I will actualize the package. | I will update the package. | `Update`, no `actualize`. |
