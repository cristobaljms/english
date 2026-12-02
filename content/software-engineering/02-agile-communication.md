# PART II: COMMUNICATION IN TEAM RITUALS / AGILE

Score: 0.85

This block shows up in meetings, chats, tickets, and pull requests. The goal is not to talk a lot, but to communicate status, risk, blockers, and next steps precisely. In international teams, a short, clear sentence is worth more than a perfect paragraph.

## 1. Daily standup

Useful structure:

1. Yesterday, I worked on X.
2. Today, I am going to Y.
3. I am blocked by Z / No blockers from my side.

### Phrases to say what you did yesterday

1. Yesterday, I worked on the login flow.
2. I fixed the validation bug in the checkout form.
3. I added unit tests for the pricing service.
4. I investigated the timeout issue in staging.
5. I reviewed the PR for the new dashboard.
6. I updated the API client to handle empty responses.
7. I reproduced the bug locally and found the root cause.
8. I paired with Ana on the migration script.
9. I cleaned up the feature flag logic.
10. I deployed the fix to staging.

### Phrases to say what you will do today

1. Today, I will finish the remaining tests.
2. I am going to address the review comments.
3. I will start working on the export endpoint.
4. I plan to validate the fix with QA.
5. I will update the documentation for the new field.
6. I am going to split the PR into smaller changes.
7. I will check the production logs after the deployment.
8. I plan to refactor the shared helper.
9. I will sync with design about the empty state.
10. I am going to investigate why CI is flaky.

### Phrases for blockers

1. I am blocked by missing credentials for the staging environment.
2. I need access to the production logs to continue.
3. I am waiting for the API contract to be confirmed.
4. The task is blocked until the design is finalized.
5. I need a review on the migration before I can merge.
6. I cannot reproduce the issue without more details.
7. CI is failing on an unrelated flaky test.
8. The external provider sandbox is currently down.
9. I need clarification on the expected behavior.
10. No blockers from my side.

### Complete dailies

Yesterday, I fixed the validation issue in the signup form and added tests for the error states. Today, I will address the review comments and deploy the change to staging. No blockers from my side.

Yesterday, I investigated the payment timeout in staging. The logs suggest the retry logic is sending duplicate requests. Today, I will add a guard and test it with the provider sandbox. I am blocked by intermittent sandbox failures, but I can continue with mocks for now.

Yesterday, I worked on the database migration for user preferences. Today, I will ask for a review and update the rollout plan. I need confirmation from backend before merging because the new column affects two services.

## 2. Pull request descriptions

A good structure:

1. What changed?
2. Why?
3. How was it tested?
4. Risk / rollout notes.

### Template

Summary:

This PR updates X to support Y.

Why:

We need this because Z.

Testing:

I tested A, B, and C.

Risk:

Low/medium/high. The main risk is X.

### PR examples

1. This PR adds server-side validation for the signup payload. It prevents invalid emails from reaching the user service. I added unit tests for missing email, invalid email, and weak password cases.
2. This PR refactors the checkout summary component without changing behavior. The goal is to separate formatting logic from rendering. I tested the existing checkout flows manually and updated the snapshot tests.
3. This PR adds a feature flag for the new recommendations widget. The flag is disabled by default, so the rollout can happen gradually.
4. This PR fixes a production bug where users could submit the payment form twice. The button is now disabled while the request is pending.
5. This PR updates the database migration to make the new column nullable. This keeps the change backward compatible during deployment.
6. This PR improves error logging around the payment provider. It includes request ids but does not log sensitive data.
7. This PR removes unused code from the legacy onboarding flow. There should be no user-facing behavior changes.
8. This PR adds retry logic to the export job. Failed jobs will retry up to three times with a delay.
9. This PR updates the API client to handle 204 responses correctly. Previously, the client tried to parse an empty body as JSON.
10. This PR fixes the broken mobile layout in the settings page. I tested it on desktop and mobile viewports.

## 3. Code review feedback

Useful feedback is usually specific, actionable, and respectful. Avoid sounding absolute when you are not sure.

### Requesting changes

1. Could we rename this variable to make the intent clearer?
2. Could you add a test for the empty response case?
3. I think this function is doing two things. Could we split it?
4. Could we handle the error explicitly here?
5. This may fail when the array is empty. Could you add a guard?
6. Could we move this logic to the shared helper?
7. This looks duplicated from the billing module. Could we reuse that implementation?
8. Could you add a short note to the PR description about rollout risk?
9. Could we avoid logging the full payload here?
10. Could you check whether this change is backward compatible?

### Giving soft suggestions

1. Maybe we can simplify this by returning early.
2. One option is to extract this into a helper.
3. It might be safer to validate this on the server as well.
4. I wonder if this should live closer to the API layer.
5. This could be easier to test if we inject the dependency.
6. We may want to avoid coupling this to the UI state.
7. It might be worth adding a regression test.
8. I would consider making this field optional for now.
9. This reads a bit like business logic. Should it be in the service layer?
10. We could make the error message more specific.

### Approving or recognizing good work

1. Looks good to me.
2. Nice cleanup. The flow is easier to follow now.
3. Thanks for adding the regression test.
4. This makes the edge case much clearer.
5. The rollout plan looks reasonable.
6. I left one small comment, but the approach looks good.
7. Great catch on the null response.
8. The new structure is easier to maintain.
9. Approved from my side.
10. Thanks for splitting the PR; it is much easier to review now.

## 4. Sprint planning and refinement

| Situation | Useful phrase |
| --- | --- |
| Ask about scope | What is included in the scope of this ticket? |
| Ask for acceptance criteria | What are the acceptance criteria? |
| Point out a dependency | This depends on the API contract being finalized. |
| Split a task | We should split this into backend and frontend work. |
| Estimate under uncertainty | The estimate is uncertain because we have not investigated the provider behavior yet. |
| Propose a spike | We may need a spike before estimating this accurately. |
| Clarify an edge case | What should happen if the user has no active subscription? |
| Flag a risk | The risky part is the migration, not the UI change. |
| Reduce scope | Could we ship the basic flow first and add filters later? |
| Confirm the output | The output should be a CSV file with one row per transaction. |

## 5. Retrospectives

1. What went well was the early QA involvement.
2. We caught the integration issue before production.
3. The main pain point was unclear ownership.
4. We lost time because the ticket did not include acceptance criteria.
5. The deployment checklist helped us avoid mistakes.
6. We should document the rollout process.
7. We need better alerts for this type of failure.
8. Pairing helped us unblock the migration quickly.
9. The PR was too large and hard to review.
10. Next time, we should split the work earlier.

## 6. Professional chat

1. Quick update: the fix is ready, but CI is still running.
2. I will be offline for 30 minutes, then I will finish the review.
3. Could you share the logs for the failed request?
4. I am checking this now.
5. I need a bit more context before I can estimate this.
6. This is more complex than expected because it touches two services.
7. I found the issue and I am working on a fix.
8. I pushed a small update addressing your comments.
9. I will create a follow-up ticket for the cleanup.
10. I think this is ready for QA.
