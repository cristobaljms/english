# PART VI: ADDITIONAL ENGINEERING SCENARIOS

## 9. Technical interviews in English

### Explaining your experience

1. I have mostly worked on backend services, APIs, and data processing pipelines.
2. My recent work has focused on improving reliability and observability.
3. I have experience building React applications and integrating them with REST APIs.
4. I usually work across the stack, but I am strongest on the backend.
5. I have led migrations from legacy systems to more maintainable architectures.
6. I care about writing code that is easy to test and easy to change.
7. I enjoy debugging production issues because they force you to understand the system deeply.
8. I have worked closely with product and design to clarify requirements.
9. I am comfortable reviewing code and giving constructive feedback.
10. I have experience with CI/CD pipelines and cloud deployments.

### Solving a problem out loud

1. Let me clarify the requirements first.
2. I want to make sure I understand the input and output.
3. I will start with a simple solution and then optimize it.
4. The brute-force approach would be to check every pair.
5. This works, but the time complexity is not ideal.
6. We can improve this by using a hash map.
7. The edge cases are an empty input, duplicate values, and invalid data.
8. I will walk through an example to verify the logic.
9. The time complexity is $O(n)$ and the space complexity is $O(n)$.
10. If memory is a concern, we could consider a different trade-off.

### Talking about trade-offs

1. The simpler solution is easier to maintain, but less flexible.
2. The scalable solution requires more upfront work.
3. I would choose this approach because it keeps the API stable.
4. The main trade-off is performance versus complexity.
5. This design reduces coupling between services.
6. This approach may be overkill for the current scale.
7. I would avoid premature optimization here.
8. I would add monitoring before changing the architecture.
9. The risk is acceptable if we roll it out gradually.
10. I would validate this assumption with load testing.

## 10. Phrases for when you do not know something

1. I am not sure yet, but I can investigate and follow up.
2. I do not have enough context to answer that confidently.
3. I would need to check the logs before making a conclusion.
4. I have not worked with that tool directly, but I understand the concept.
5. I might be missing some context here.
6. I do not want to guess; let me verify it first.
7. I can look into it and share an update later today.
8. I understand the problem, but I need more details about the constraints.
9. I have seen a similar pattern, but not this exact implementation.
10. My initial hypothesis is X, but I need to validate it.

## 11. Phrases for technical disagreements

1. I see your point, but I am concerned about the migration risk.
2. I agree with the goal, but I think the implementation could be simpler.
3. I would push back on adding this dependency right now.
4. I am not convinced this belongs in the frontend.
5. Could we compare this with the existing approach before deciding?
6. My concern is that this makes the API harder to evolve.
7. I think we should optimize for maintainability here.
8. I would prefer to keep this change smaller.
9. That approach works, but it may be harder to test.
10. Can we document the decision so future maintainers understand the trade-off?

## 12. Complete messages to copy and adapt

### Asking for technical help

Hi, I am debugging an issue in the export worker. The job fails when the user has more than 10,000 transactions, but only in staging. I checked the logs and it looks like the query times out before the CSV is generated. Do you know if there is a limit on query duration in this environment?

### Async progress update

Quick update: I reproduced the bug locally and found that the error happens when the response body is empty. I am adding a guard in the API client and a regression test for the 204 response case. I expect to open the PR later today.

### Technical proposal

I suggest we split this into two phases. In the first phase, we add the feature flag and ship the basic flow to staging. In the second phase, we add analytics and improve the empty state. This keeps the initial PR smaller and reduces rollout risk.

### Release risk

I am concerned about releasing this today because the migration affects a high-traffic table and we have not tested the rollback path. I recommend deploying it to staging first, running the backfill with production-like data, and releasing tomorrow if the metrics look stable.

### Summary for a non-technical stakeholder

We found the issue that caused some users to see an error during checkout. The team has deployed a fix to staging and QA is validating it now. If testing goes well, we will release the fix to production later today. No action is needed from users.
