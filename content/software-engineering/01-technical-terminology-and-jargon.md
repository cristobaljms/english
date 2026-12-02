# PART I: TECHNICAL TERMINOLOGY AND DEVELOPMENT JARGON

Score: 0.95

This is the most important block because it gathers the words that carry the technical meaning. In software engineering, a word like `deploy`, `rollback`, `merge conflict`, or `breaking change` can sum up an action, a risk, and a decision. If you understand the grammar but not these words, you understand the shape of the message, but not the work.

## 1. Essential vocabulary by category

| Term | Meaning | Example |
| --- | --- | --- |
| repository / repo | the storage location for a project's code and history | I pushed the changes to the repository. |
| branch | an independent line of development | Please create a new branch for this fix. |
| commit | a saved snapshot of changes | This commit updates the validation logic. |
| pull request / PR | a request to review and merge changes | I opened a PR for the login bug. |
| merge | to combine one branch into another | We can merge this once CI passes. |
| merge conflict | competing changes Git cannot combine automatically | There is a merge conflict in the config file. |
| deployment | releasing code to an environment | The deployment failed in staging. |
| rollback | returning to a previous version | We should roll back the release. |
| pipeline | the automated CI/CD sequence of steps | The pipeline is failing on the test step. |
| build | the compiled/packaged result of the code | The build is green now. |
| release | a version made available to users | The release is scheduled for Friday. |
| hotfix | an urgent fix, usually for production | We need a hotfix for production. |
| bug | a defect or error in the code | This bug affects checkout. |
| regression | something that used to work and broke again | The new change introduced a regression. |
| flaky test | a test that passes or fails unpredictably | This looks like a flaky test. |
| refactoring | restructuring code without changing behavior | This PR is mostly refactoring. |
| technical debt | the future cost of shortcuts in the code | This module has a lot of technical debt. |
| breaking change | a change that breaks existing clients or usage | This is a breaking change for API clients. |
| backward compatible | still works with older versions or clients | The new field is backward compatible. |
| endpoint | a URL/route that an API exposes | The endpoint returns a 403. |
| payload | the data sent in a request or response body | The payload is missing the user id. |
| schema | the structure definition of data | The database schema needs a migration. |
| migration | a scripted change to a database or system | The migration adds a nullable column. |
| cache | fast temporary storage for reused data | The cache is returning stale data. |
| race condition | a bug caused by the timing of concurrent operations | The failure may be caused by a race condition. |
| bottleneck | the slowest point that limits the whole system | The query is the main bottleneck. |
| outage | a period when a service is unavailable | We had a short outage after the deploy. |

## 2. High-frequency technical verbs

| Verb | Typical use | Example |
| --- | --- | --- |
| deploy | push code to an environment | We deployed the fix to production. |
| fetch | get data | The client fetches the user profile. |
| parse | interpret data | The service parses the JSON payload. |
| render | display UI | The component renders the empty state. |
| persist | save durably | We persist the session in Redis. |
| trigger | set off an action | This event triggers a notification. |
| validate | check that data is correct | The API validates the request body. |
| mock | simulate a dependency | We mock the payment provider in tests. |
| retry | try again | The job retries after five minutes. |
| throttle | limit frequency | We throttle requests from the same IP. |
| debounce | delay execution until input stops | The search input is debounced. |
| deprecate | mark as obsolete | We deprecated the old endpoint. |
| migrate | move to a new version or system | We migrated the service to Node 20. |
| reproduce | make a bug happen again on purpose | I cannot reproduce the bug locally. |
| investigate | look into a problem | I am investigating the root cause. |
| unblock | remove an obstacle | This change should unblock the release. |
| ship | deliver / launch | We can ship this behind a feature flag. |
| roll out | release gradually | We will roll it out to 10% of users first. |
| roll back | revert a deployment | We rolled back because errors spiked. |
| clean up | tidy up, remove leftovers | I cleaned up unused imports. |

## 3. Ready-to-use phrases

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

## 4. Phrase patterns by intent

| Intent | Pattern | Example |
| --- | --- | --- |
| Report status | X is passing/failing. | The pipeline is passing now. |
| Explain a cause | X fails because Y. | The build fails because the snapshot is outdated. |
| Explain impact | This affects X. | This affects users who sign in with Google. |
| Request action | Could you X? | Could you review the migration? |
| Reduce risk | We should X before Y. | We should test this in staging before production. |
| Propose an alternative | Another option is to X. | Another option is to cache the response. |
| Confirm scope | This only changes X. | This only changes the error message. |
| Signal uncertainty | It looks like X. | It looks like a caching issue. |

## 5. Complete technical messages

### Short bug report

The checkout endpoint returns a 500 when the cart contains a discounted item. I can reproduce it locally with the attached payload. The logs show a null reference in the pricing service. I think the discount field is missing from the mock response.

### PR update

This PR adds validation for the signup payload, updates the error messages, and adds unit tests for missing email and invalid password cases. There are no database changes. The pipeline is green and the change is backward compatible.

### Incident

After the latest deployment, error rates increased on the payment endpoint. We rolled back the release and the errors returned to normal. The likely cause is the new retry logic, which sends duplicate requests when the provider times out.

### Technical debt

The current implementation works, but it is difficult to extend because validation, parsing, and persistence are mixed in the same function. We should split the logic into smaller units before adding more payment methods.

## 6. Mini dictionary of common confusions

| Don't say | Say | Why |
| --- | --- | --- |
| I uploaded the code to production. | I deployed the code to production. | `Deploy` is the natural verb for production. |
| The test is red. | The test is failing. | `Red` is understood, but `failing` is clearer. |
| I made a PR. | I opened a PR. | `Open a PR` is the common collocation. |
| I will correct the bug. | I will fix the bug. | `Fix` is more natural in software. |
| The deploy broke production. | The deployment caused a production issue. | More professional and precise. |
| I have a doubt. | I have a question. | `Doubt` often sounds like distrust. |
| The page does not charge. | The page does not load. | `Charge` is about money or batteries; pages `load`. |
| I revised your code. | I reviewed your code. | Use `review` for code review. |
| The code has debts. | The code has technical debt. | It is a fixed phrase. |
| I will actualize the package. | I will update the package. | `Actualize` means "make real"; use `update` for new versions. |
