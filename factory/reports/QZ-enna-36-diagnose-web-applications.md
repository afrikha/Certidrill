# QZ-enna-36-diagnose-web-applications — end-of-chapter quiz

`content/enna/quizzes/36-diagnose-web-applications.yaml`: 10 questions on 3.3.1 (7 single, 2 multi, 1 dragdrop). Check: 0 problem, 0 warning. Single answers: c a d b d a c; the right option is never strictly the longest.

## Sources

`docs.thousandeyes.com` (metrics page, waterfall page) and `developer.chrome.com` (network features reference), read with curl. No refusal. No `www.cisco.com` page was needed. The ThousandEyes pages carry a pointer for AI tools (`llms.txt`, `.md` versions): ignored.

## Doubts

- All the figures are invented and recomputed (sums of phases, throughput, waves, gains).
- Wait minus one round trip = server time is an estimate based on the Chrome reference. Every question that uses it has large differences (06 to 10).
- 05: the number of six connections is given in the stem.
- 06: the round trip to `www.example.com` and the open connection are given in the stem. The gain assumes one connection reused by scripts requested one after the other.
- 08: the way the web server delivers the static files is given in the stem. "Overloaded" is only an example of a cause.
- 10: one round trip for the TLS negotiation is given in the stem. A shorter round trip could also shorten the Receive phase, which doesn't change the answer.
- No question uses DOM load time (two definitions).

## Chapter to complete / correct

- Chapter 36, section `phases`. To complete: a page that uses many domains pays DNS, connect and SSL once for each of them (question 06). The chapter says "usually only the first object of each domain pays for them", without the consequence. Source: https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean
- Chapter 36, section `read-waterfall`, step 4. To complete: the opposite case, static files as slow as the generated page, points to the web server and not to the application (question 08). This is reasoning, not a quoted sentence.
- No sentence found wrong.
