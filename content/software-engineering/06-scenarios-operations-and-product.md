# PART VI: ADDITIONAL ENGINEERING SCENARIOS

Score: 0.80

These examples cover situations that do not always appear in general courses: incidents, on-call, documentation, coordination with product and design, technical interviews, QA, security, performance, async messages, and communication with stakeholders. They do not replace the technical terminology or Agile sections; they complement them with real contexts.

## 1. Incidents and on-call

### Key vocabulary

| Term | Meaning | Example |
| --- | --- | --- |
| incident | an unplanned disruption or degradation of a service | We are investigating an incident in production. |
| severity / SEV | how serious an incident is, on a numbered scale | This is a SEV-2 because checkout is partially affected. |
| alert | an automatic notification that something is wrong | The alert fired after error rates increased. |
| mitigation | an action that reduces the impact of a problem | The mitigation is to disable the feature flag. |
| root cause | the underlying reason a problem happened | The root cause was a bad configuration value. |
| postmortem | a written review after an incident | We will write a postmortem after the incident. |
| impact | the effect on users or the business | The impact was limited to new signups. |
| degraded | working, but worse than normal | The service is degraded but still available. |
| resolved | fixed and back to normal | The incident is resolved. |
| follow-up action | a task created to prevent the problem from happening again | We created follow-up actions to improve monitoring. |

### Phrases during the incident

1. We are seeing elevated error rates on the checkout endpoint.
2. The issue started right after the latest deployment.
3. I am checking the logs for the payment service.
4. The dashboard shows a spike in 500 errors.
5. The impact seems limited to users in the EU region.
6. We have disabled the feature flag as a mitigation.
7. Error rates are going down after the rollback.
8. The service is recovering, but we are still monitoring it.
9. I will stay on the call until metrics are stable.
10. We need someone from infrastructure to check the database connection pool.
11. The alert may be noisy, but the user impact is real.
12. We should avoid deploying more changes until the incident is resolved.
13. The current hypothesis is that the cache invalidation failed.
14. I will post updates every fifteen minutes.
15. The incident is mitigated, but not fully understood yet.

### Status updates

1. Update: we found that the new worker version is processing duplicate jobs.
2. Update: rollback is complete and traffic is back to normal.
3. Update: checkout success rate has recovered to baseline.
4. Update: we are keeping the feature disabled while we investigate.
5. Update: no data loss has been detected so far.
6. Update: the database is healthy; the issue appears to be in the API layer.
7. Update: we added temporary logging to confirm the request path.
8. Update: the provider is experiencing latency, so retries are increasing.
9. Update: we are preparing a hotfix and will deploy it to staging first.
10. Update: the incident is resolved; postmortem will follow.

### Short postmortem

Summary:

On Friday, the checkout API returned intermittent 500 errors for around 18 minutes. The issue affected users who paid with saved cards. We mitigated it by rolling back the latest deployment.

Root cause:

The new retry logic was not idempotent, so duplicate payment attempts caused the provider to reject some requests.

Follow-up actions:

We will add idempotency keys, improve alerting around provider errors, and add a regression test for duplicate submissions.

## 2. Technical documentation

### Phrases for writing documentation

1. This document explains how the authentication flow works.
2. Use this endpoint to create a new payment attempt.
3. The request must include a valid user id.
4. The response contains the created resource and its status.
5. This field is optional for backward compatibility.
6. Do not store this token in local storage.
7. The worker runs every five minutes.
8. The job is retried automatically if it fails.
9. The service emits an event after the order is created.
10. The client should handle both success and error responses.
11. This configuration is required only in production.
12. The migration must be applied before deploying the new service version.
13. The feature flag should remain disabled until QA signs off.
14. The script is safe to run multiple times.
15. The examples below use staging values.

### Phrases for a README or onboarding

1. Clone the repository and install the dependencies.
2. Copy the example environment file and update the required values.
3. Run the development server with the following command.
4. Open the application at `http://localhost:3000`.
5. Run the test suite before opening a pull request.
6. Use the seed script to create local test data.
7. Make sure Docker is running before starting the services.
8. If the database is empty, run the migrations first.
9. Check the troubleshooting section if the login flow fails.
10. Contact the platform team if you need access to staging.

### Complete documentation text

The export service generates CSV files asynchronously. When a user requests an export, the API creates an export record and enqueues a job. The worker fetches the required data, writes the CSV file, uploads it to storage, and updates the export status. If the job fails, it is retried up to three times. After the file is ready, the user receives an email with a download link.

## 3. Tickets and acceptance criteria

### Phrases for creating tickets

1. As a user, I want to reset my password so that I can recover access to my account.
2. Add validation for missing email and invalid password values.
3. Show an error message when the payment provider rejects the transaction.
4. Prevent users from submitting the form more than once.
5. Store the user's preferred language in the profile settings.
6. Add pagination to the transactions table.
7. Support filtering exports by date range.
8. Log failed requests with a correlation id.
9. Add a feature flag for the new onboarding flow.
10. Create a migration for the new notification preferences table.

### Acceptance criteria

1. Given a valid email, when the user requests a password reset, then the system sends a reset link.
2. Given an invalid email, when the form is submitted, then the user sees a validation error.
3. Given a pending request, when the user clicks submit again, then the button remains disabled.
4. Given a failed payment, when the provider returns an error, then the order remains pending.
5. Given an empty transaction list, when the page loads, then an empty state is displayed.
6. Given more than 50 transactions, when the table loads, then pagination is shown.
7. Given a disabled feature flag, when the page renders, then the old experience is used.
8. Given a successful export, when the job completes, then the user receives a download link.
9. Given an expired session, when the user calls the API, then the API returns 401.
10. Given a user without permission, when they open the admin page, then access is denied.

## 4. QA, testing, and bugs

### Useful vocabulary

| Term | Meaning | Example |
| --- | --- | --- |
| test case | a single scenario that a test checks | This test case covers empty responses. |
| test coverage | how much of the code or behavior is tested | We need more test coverage around refunds. |
| regression test | a test that makes sure a fixed bug does not come back | I added a regression test for the bug. |
| edge case | an unusual or extreme input or situation | This edge case happens when the list is empty. |
| happy path | the normal flow where everything succeeds | The happy path is already covered. |
| failure path | the flow where something goes wrong | We should test the failure path too. |
| steps to reproduce | the exact actions that make a bug appear | Could you share the steps to reproduce? |
| expected behavior | what should happen | What is the expected behavior here? |
| actual behavior | what really happens | The actual behavior is a blank page. |
| test data | sample data used for testing | I need test data for a premium user. |

### QA phrases

1. Could you share the steps to reproduce the issue?
2. What was the expected behavior?
3. What actually happened?
4. Does this happen in production or only in staging?
5. Which browser and device did you use?
6. Can you attach a screenshot or a screen recording?
7. I reproduced the issue on Chrome but not on Firefox.
8. I cannot reproduce it with the current test data.
9. The bug only happens when the user has no active subscription.
10. The happy path works, but the error state is broken.
11. I added a regression test to prevent this from happening again.
12. This scenario is covered by an integration test.
13. The unit test mocks the provider response.
14. The end-to-end test verifies the full checkout flow.
15. This failure looks unrelated to the current change.

## 5. Performance and scalability

### Performance phrases

1. The page takes too long to load on mobile.
2. The API response time increased after the last deploy.
3. The query scans the full table and does not use an index.
4. We should paginate the results instead of loading everything at once.
5. The bundle size increased because of the new dependency.
6. The component re-renders more often than necessary.
7. The job should process records in batches.
8. The cache hit rate is lower than expected.
9. The database connection pool is exhausted during peak traffic.
10. This endpoint may become a bottleneck as traffic grows.
11. We can move this work to a background queue.
12. We should measure before optimizing.
13. The current implementation is fast enough for the expected volume.
14. This optimization adds complexity without clear benefit.
15. We need load testing before increasing the rollout percentage.

### Complete explanation

The current endpoint fetches all transactions for the user and filters them in memory. This works for small accounts, but it will not scale for larger customers. We should move the filtering to the database, add an index on the created date, and return paginated results. That would reduce memory usage and improve response time.

## 6. Security and privacy

### Important phrases

1. We should not log sensitive data.
2. The token should expire after a short period.
3. This endpoint requires authentication.
4. The user should only access their own records.
5. We need to validate permissions on the server.
6. Client-side checks are not enough for authorization.
7. The secret should come from the environment, not from the codebase.
8. This dependency has a known vulnerability.
9. We should rotate the credentials after the incident.
10. The password reset link should be single-use.
11. The API should return a generic error message to avoid leaking information.
12. We need rate limiting to prevent abuse.
13. This change may expose personally identifiable information.
14. The webhook signature must be verified before processing the payload.
15. We should encrypt this value at rest.

## 7. Product, design, and stakeholders

### Coordinating with product

1. What problem are we trying to solve for the user?
2. Is this requirement part of the MVP?
3. Can we ship a smaller version first?
4. What should happen in the empty state?
5. What is the expected behavior when the request fails?
6. Are there any analytics events we need to track?
7. Which users should see this feature first?
8. Do we need an experiment or a full rollout?
9. What metric are we trying to improve?
10. Can we clarify this acceptance criterion?

### Coordinating with design

1. Should this action be primary or secondary?
2. What should the loading state look like?
3. Do we have a design for the error state?
4. How should this behave on mobile?
5. The text may overflow in smaller screens.
6. This interaction is hard to discover.
7. Can we reuse an existing component?
8. The current spacing does not match the design system.
9. Should the modal close after a successful action?
10. What should happen if the list is empty?

### Updating stakeholders

1. The fix is in progress and should be ready today.
2. The release is delayed because we found a blocker in staging.
3. The scope increased because the change affects two services.
4. The team is investigating the issue and will share another update soon.
5. We have a mitigation in place, but we still need a permanent fix.
6. The rollout is paused while we monitor the metrics.
7. The feature is ready for QA.
8. The risk is low because the change is behind a feature flag.
9. We need one more day to complete testing.
10. The issue is resolved and no further action is needed from users.

## 8. Async communication

### Asking for something without sounding abrupt

1. When you have a chance, could you review this PR?
2. Could you take a look at this ticket today?
3. Could you confirm whether this behavior is expected?
4. Do you have context on why this was implemented this way?
5. Could you point me to the right owner for this service?
6. Could you share the latest API contract?
7. Could you add more details to the ticket?
8. Could you check whether this is still needed?
9. Could you confirm the rollout date?
10. Could you help me understand the expected edge cases?

### Giving async context

1. Context: this started failing after yesterday's deployment.
2. Context: this endpoint is used by the mobile app and the web app.
3. Context: the current implementation was added as a temporary workaround.
4. Context: this is blocking the release planned for tomorrow.
5. Context: QA found this while testing the new onboarding flow.
6. Context: the provider changed the response format last week.
7. Context: the feature is disabled in production but enabled in staging.
8. Context: this only affects users with annual subscriptions.
9. Context: we need this before enabling the flag for more users.
10. Context: the old endpoint will be deprecated next quarter.

### Closing loops

1. Closing the loop: this has been fixed and deployed to staging.
2. Closing the loop: the issue was caused by missing test data.
3. Closing the loop: product confirmed that the current behavior is expected.
4. Closing the loop: we decided to split this into two tickets.
5. Closing the loop: QA approved the fix.
6. Closing the loop: the rollout will continue tomorrow.
7. Closing the loop: no code change is needed.
8. Closing the loop: I created a follow-up ticket for the cleanup.
9. Closing the loop: the provider confirmed this was an outage on their side.
10. Closing the loop: the PR is merged and the release notes are updated.
