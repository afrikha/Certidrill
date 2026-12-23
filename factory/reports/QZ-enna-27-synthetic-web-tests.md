# QZ-enna-27-synthetic-web-tests — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/27-synthetic-web-tests.yaml`: 10 questions on 2.5.1 (6 single, 3 multi, 1 dragdrop). Check: 0 problem, 0 warning. Single answers: c a d b c b; the right option is the longest in 2 of 6, both times tied with another option.

## Sources

Pages of `docs.thousandeyes.com`, read with curl: browser synthetics, test types, comparison with other tests, when to use a transaction test, when to use a page load test, web-layer tests, getting started with transactions, optimizing scripts, screenshots, information transmitted, secure credentials, round robin scheduling, transaction test view, Cloud Agents. No refusal; one guessed address (screenshots) returned 404 and was replaced by the address given in the site's links. No `www.cisco.com` page was needed. The pages carry a pointer for AI tools: ignored.

## Doubts

- 05: the page gives the rule for the page load itself; the stem quotes it, and says "of the page load" to separate it from the HTTP server timeout.
- 06: the scripts and results are invented. The getting started page says that a location can land on another site; it doesn't mention translated links.
- 07: 10 captures in the failed run, below the limit of 12, because no page says what happens beyond 12 in a failed run.
- 08: the message about an existing connection is invented; the round robin page gives concurrent logins as a use case.
- 09: the console logs are a wrong choice because the design doesn't need them and because they are sent to the platform. The page doesn't say that a page always writes its data there.
- 10: figures recalculated (outside the markers: 3.0, 12.4, 3.3 and 12.9 seconds).

## Chapter to complete / correct

- Nothing found wrong in chapter 27.
- Section `implementation`, table "Element / Role / Good practice": could add that a selector based on a visible text fails when the site is translated for the agent's country. Source: https://docs.thousandeyes.com/product-documentation/getting-started/getting-started-with-transactions ("Agent Location").
