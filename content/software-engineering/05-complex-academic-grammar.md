# PART V: COMPLEX ACADEMIC GRAMMAR

Score: 0.15

This topic is already covered extensively in the general syllabus. For software engineering, the recommendation is not to study it as a high priority: direct clarity is usually more valuable than grammatical sophistication. A technically precise message with a few minor mistakes works better than a complex sentence that hides the intent.

## Links to the existing syllabus

- <a href="/reference/guides/b1/basic-verb-tenses">Verb Tenses B1-B2</a>
- <a href="/reference/guides/b1/basic-modals">Modals B1-B2</a>
- <a href="/reference/guides/b1/basic-conditionals">Conditionals B1-B2</a>
- <a href="/reference/guides/b1/basic-relative-clauses">Relative Clauses B1-B2</a>
- <a href="/reference/guides/b2/reported-speech">Reported Speech B1-B2</a>
- <a href="/reference/guides/c1/advanced-structures">Advanced Structures C1-C2</a>
- <a href="/reference/guides/c1/advanced-modals">Advanced Modals C1-C2</a>
- <a href="/reference/guides/c2/register-and-style">Register and Style C1-C2</a>

## Which grammar to prioritize for software

| Need | Structure | Example |
| --- | --- | --- |
| Current state | Present simple / present continuous | The endpoint returns 500. I am investigating it. |
| Finished work | Present perfect | I have fixed the failing test. |
| Immediate plan | Going to / will | I am going to deploy this to staging. |
| Conditions | If + present / modal | If CI passes, we can merge it. |
| Recommendations | should / could / might | We should add a regression test. |
| Cause | because / due to | The build failed because the snapshot changed. |
| Uncertainty | seems / looks like / may / might | It looks like a caching issue. |
| Useful passive voice | is deployed / was introduced | The bug was introduced in the last release. |

## Rewriting: complex vs clear

| Avoid if it adds nothing | Better for work |
| --- | --- |
| Having been previously deployed, the service started exhibiting unexpected behavior. | After the deployment, the service started failing. |
| It would appear that the implementation might not be entirely aligned with the desired outcome. | The implementation does not match the expected behavior. |
| The aforementioned endpoint is currently presenting intermittent unavailability. | The endpoint is intermittently unavailable. |
| Provided that the pipeline were to complete successfully, the branch could then be merged. | If the pipeline passes, we can merge the branch. |
| The issue could potentially have been caused by an incorrectly configured environment variable. | The issue may be caused by a wrong environment variable. |

## Simple phrases that cover most of the work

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

## Rule of thumb

Before using a complex structure, ask yourself:

1. Does it make the message clearer?
2. Does it reduce technical ambiguity?
3. Is it normal in Slack, PRs, tickets, or engineering documentation?

If the answer is no, use a more direct sentence.

## Recommended priority

| Priority | Topic | Reason |
| --- | --- | --- |
| High | Technical vocabulary + daily/PR/review phrases | Critical daily communication |
| Medium | Connectors, conditionals, modals for suggestions | Explaining systems and decisions |
| Low | Advanced academic grammar | Useful for precision, but not urgent |
