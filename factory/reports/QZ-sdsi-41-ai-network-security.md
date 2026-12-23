# QZ-sdsi-41-ai-network-security — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/41-ai-network-security.yaml`: 10 questions (6 single, 3 multi, 1 dragdrop), all on 4.1.1. Check: 0 problem, 0 warning. Single answers: c b a d b d; the right option is never the longest.

## Sources

- Read with curl and searched by keyword: NIST SP 800-94, AI 100-1.
- `www.cisco.com`, by WebFetch, each alone in its message, extracts only: Encrypted Visibility Engine (10.x), Manage Policy Lifecycle in Secure Workload (4.0, first 100,000 characters). The full title of the first page comes from questions already in the repository.
- No refusal. No instruction addressed to an AI was seen in the parts read.

## Doubts

- 02: "classification isn't authentication" is the wording of the chapter; AI 100-1 and SP 800-94 support only the uncertain nature of the result.
- 03: the function is described in the stem without a product name; its behavior is that of the Encrypted Visibility Engine.
- 06, 07, 10: design practice; the requirements or the weakness in the question decide.
- 08: invented figures, recomputed: 45 malicious and 999.98 legitimate connections reported, 4.3 %.
- 09: the Secure Workload page asks for a period that contains periodic traffic, for exclusion of unwanted flows and for a review before enforcement. The connections are invented.

## Chapter to complete / correct

- Chapter 41, no sentence found wrong. The points of `Q-sdsi-4a.md` stay open.
- To complete, chapter 41, row "Write segmentation rules for hundreds of applications | Propose rules from observed traffic | Learns bad flows too": add that a proposal also misses the traffic that didn't occur during the observation (monthly or quarterly jobs). Source: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
