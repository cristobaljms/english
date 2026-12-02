# PART III: DESCRIBING ARCHITECTURE AND LOGICAL FLOWS

Score: 0.75

This topic builds on content that already exists in the guide: <a href="/reference/guides/b2/connectors">Linking Words / Connectors B1-B2</a> and <a href="/reference/guides/c1/discourse-markers-and-advanced-connectors">Discourse Markers and Advanced Connectors C1-C2</a>. Here the focus is on applying them to systems: data flows, architecture, requests, events, jobs, queues, caching, deployments, and failures.

## 1. Connectors for explaining systems

| Function | Connectors | Technical example |
| --- | --- | --- |
| Sequence | first, then, next, after that, finally | First, the client sends a request. Then, the API validates the payload. |
| Cause | because, since, due to, as a result of | The job failed because the token expired. |
| Result | therefore, so, as a result, this means that | The cache was stale, so users saw old prices. |
| Contrast | however, although, whereas, on the other hand | The API is fast; however, the database query is slow. |
| Condition | if, unless, as long as, provided that | If the payment fails, the order remains pending. |
| Purpose | to, in order to, so that | We added retries so that temporary failures do not break the flow. |
| Example | for example, such as, including | The worker handles async tasks, such as exports and notifications. |
| Emphasis | especially, mainly, in particular | This affects mobile users in particular. |

## 2. Verbs for architecture

| Verb | Example |
| --- | --- |
| receive | The API receives a request from the client. |
| validate | The service validates the payload before processing it. |
| authenticate | The gateway authenticates the user. |
| authorize | The backend authorizes the action based on the user's role. |
| transform | The mapper transforms the response into a UI model. |
| enqueue | The service enqueues a background job. |
| consume | The worker consumes messages from the queue. |
| publish | The service publishes an event after the order is created. |
| subscribe | The notification service subscribes to order events. |
| persist | The repository persists the entity in the database. |
| invalidate | The API invalidates the cache after an update. |
| hydrate | The client hydrates the page with server data. |
| stream | The server streams updates to the client. |
| aggregate | The service aggregates data from multiple sources. |
| expose | The service exposes a REST endpoint. |

## 3. Formulas for explaining flows

1. When X happens, Y triggers Z.
2. The client sends X to Y.
3. The API validates X before Y.
4. If X is valid, the service does Y.
5. If X fails, the system returns Y.
6. After X completes, the worker does Y.
7. The service stores X in Y.
8. The system reads X from Y.
9. The component renders X based on Y.
10. The job runs every X minutes.
11. The event is published after X.
12. The queue decouples X from Y.
13. The cache prevents repeated calls to X.
14. The feature flag controls whether X is enabled.
15. The migration adds X without breaking Y.

## 4. Examples of architecture explanations

### Synchronous request

First, the client sends a POST request to the checkout endpoint. Then, the API validates the payload and checks whether the cart is still available. If the payload is valid, the payment service charges the customer. Finally, the order service persists the order and returns a confirmation id.

### Asynchronous flow with a queue

When a user requests an export, the API creates an export record and enqueues a background job. The worker consumes the job from the queue, fetches the required data, generates the CSV file, and uploads it to storage. After that, the notification service sends an email with the download link.

### Event-driven architecture

After an order is created, the order service publishes an `OrderCreated` event. The billing service subscribes to that event and creates an invoice. At the same time, the notification service sends a confirmation email. This keeps the services decoupled because the order service does not call them directly.

### Cache

The product service reads product details from the database and stores the response in cache. On the next request, the API returns the cached value instead of querying the database again. When a product is updated, the service invalidates the cache so users do not see stale data.

### Feature flags

The new recommendation widget is behind a feature flag. If the flag is enabled, the frontend fetches recommendations from the new endpoint. If the flag is disabled, the page keeps using the existing layout. This allows us to roll out the feature gradually and roll it back quickly if metrics get worse.

## 5. Phrases for explaining problems

1. The issue happens when the user submits the form twice.
2. The failure occurs only when the cache is empty.
3. The timeout happens because the provider does not respond within ten seconds.
4. The UI gets stuck because the loading state is never reset.
5. The worker fails when the payload does not include an email address.
6. The endpoint returns 403 because the user does not have the required permission.
7. The data is stale because the cache is not invalidated after updates.
8. The migration fails because one existing row violates the new constraint.
9. The test fails because it depends on the current date.
10. The release is risky because the change affects checkout.
11. The bug is hard to reproduce because it depends on timing.
12. The query is slow because it scans the full table.
13. The component re-renders too often because the state is updated inside a loop.
14. The request fails silently because the error is swallowed.
15. The service crashes because the response body is empty.

## 6. Phrases for explaining solutions

1. We can add validation before calling the service.
2. We should return early if the payload is invalid.
3. We can move this logic to a background job.
4. We should add a database index to speed up the query.
5. We can cache the response for five minutes.
6. We should invalidate the cache after updating the product.
7. We can add a feature flag to reduce rollout risk.
8. We should make the migration backward compatible.
9. We can retry the request when the provider times out.
10. We should avoid retrying non-idempotent operations.
11. We can add structured logs around the failing step.
12. We should split the function into validation, transformation, and persistence.
13. We can add a guard for empty arrays.
14. We should handle the error explicitly instead of swallowing it.
15. We can add a regression test for this edge case.

## 7. Mini technical presentations

### Presenting a solution

The main goal of this change is to make the checkout flow more reliable. The current implementation sends the payment request directly from the API handler. If the provider times out, the user sees an error even when the payment may still succeed later. The proposed solution is to create a payment attempt, enqueue a background job, and let the worker handle retries. This makes the flow more resilient and gives us better observability.

### Explaining trade-offs

This approach is simpler and faster to ship, but it couples the frontend to the provider response. The alternative is to add a backend abstraction first. That would take longer, but it would make future provider changes easier. I recommend the backend abstraction because payments are a high-risk area.

### Explaining a migration

The migration adds a nullable column first, so it is safe to deploy before the application starts writing to it. After the new code is deployed, we can backfill the existing records. Once the backfill is complete, we can add the not-null constraint in a separate migration.
