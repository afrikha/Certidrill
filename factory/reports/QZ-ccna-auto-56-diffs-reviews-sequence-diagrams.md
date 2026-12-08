# QZ-ccna-auto-56-diffs-reviews-sequence-diagrams — report

Quiz `content/ccna-auto/quizzes/56-diffs-reviews-sequence-diagrams.yaml`: 10 questions, English only, `status: draft`.

| # | Objective | Type | Difficulty | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 5.12.1 | single | 1 | `git diff -U<n>` for more context (default 3) |
| 2 | 5.14.1 | single | 1 | meaning of an `opt` frame (vs `loop`, `par`) |
| 3 | 5.13.1 | single | 2 | open a pull request early to get design feedback, keep pushing to it |
| 4 | 5.14.1 | single | 2 | count the requests of a diagram with `loop` and a nested `opt` (opt runs once per iteration, responses are not requests) |
| 5 | 5.12.1 | single | 2 | build the hunk header: counts include context lines, start = first line shown |
| 6 | 5.13.1 | dragdrop | 3 | which check catches which problem: formatter/linter, unit tests, secret scanner, human reviewer (intent and design) |
| 7 | 5.12.1 | multi (3 of 6) | 3 | rename with edits: `rename from/to`, similarity index = unchanged lines, mode 100644 unchanged, copy vs rename |
| 8 | 5.14.1 | ordering (5 of 7) | 3 | from Python code to sequence diagram: token, device lookup, then RESTCONF PATCH sent by the script to the router with the device credentials |
| 9 | 5.14.1 | multi (2 of 5) | 3 | RESTCONF PUT in a diagram: 204 = existing resource replaced, the IPv4 address not in the body is gone (PUT replaces, PATCH merges) |
| 10 | 5.12.1 | single | 3 | header of a second hunk: new start line shifted by the net growth of the first hunk |

Check: `npx tsx factory/check-quiz.ts ccna-auto 56-diffs-reviews-sequence-diagrams` gives 0 problems and 0 warnings, run again after the candidate reread.

## Overlap with the mock exam

I read the 45 mock questions of 5.12.1, 5.13.1 and 5.14.1 (`ccnaauto-5d-diff-*`, `-cr-*`, `-sd-*`), plus the related questions in other objectives: `2d-cc-token-*`, `6c-conn-proxy-407`, `1c-git-diff-staged`, the pagination ones. None of these decisions is repeated. In particular I dropped my first ideas on `git diff --staged`/`HEAD`, a 407 from a proxy lifeline and Catalyst Center token expiry, because other questions already test them. Q7 is close in subject to the mock dragdrop `diff-headers-match`, which has a 100% rename. Q7 tests a rename with edits, the meaning of the similarity percentage, and the difference between copy and rename. Q10 is close in skill to `diff-new-line-number`, but it asks for a hunk header across two hunks, not for a line number inside one hunk.

## Sources fetched (2026-12-08)

- git-scm.com `git-diff`: `-U<n>`, default 3 (`diff.context`), extended headers (old/new mode, rename from/to, copy from/to, similarity index = percentage of unchanged lines, rounded down), index line with mode, what `git diff`, `--staged` and `HEAD` compare.
- Cisco tech note "Use Catalyst Center APIs with Python": POST `/dna/system/api/v1/auth/token` with Basic auth, `Token` field, `X-Auth-Token`, `network-device` with `serialNumber` and `managementIpAddress` parameters.
- RFC 8040: PUT creates or replaces the target resource (201 for create, 204 for replace), and plain-patch PATCH merges.
- RFC 9110: 401 and 407 definitions. In the end I did not use them in the quiz.
- OWASP Secure Code Review Cheat Sheet: manual review complements automated tools, CI-triggered checks, no hard-coded secrets.
- Pro Git "GitHub - Contributing to a Project": a PR is opened early and iterated on, a push updates it, it keeps the context of decisions.

## Doubts and unverified points

1. **GNU diffutils "Detailed Unified" could not be fetched.** www.gnu.org answered 429 to every attempt. The hunk-header semantics (start line and count, context lines included in counts) are therefore not backed by a page I fetched. They match the chapter, the diffutils page cited by quiz 13, and above all the real `diff -u` output I generated in my scratch folder for Q5, Q7 and Q10. All three hunks, with their headers and counts, come from real `diff -u` runs. Q5 and Q10 cite only the git-diff page, which does not describe the two-way hunk header. Suggestion: add the diffutils reference to Q5 and Q10 after a successful fetch.
2. **Q7 git-specific lines were not produced by Git**, since this task allows no git commands. The order of the extended headers (similarity index, rename from, rename to, then index), the function-context text after `@@` (Git's default rule: the last earlier line that starts with a letter, `_` or `$`, here the `AUTH = ...` line), the blob IDs and the value `87%` are written from knowledge of Git's output format. Git computes similarity on content, not exactly on lines, so 87% is plausible for 2 changed lines out of 18 but was not measured. No option depends on the exact value.
3. **No accepted source defines UML sequence-diagram notation** (`opt`, `loop`, `par`, solid and dashed arrows). The mock-exam report notes the same gap. Q2 and Q4 rely on the chapter and general UML usage, and their references cover the APIs drawn: Catalyst Center and RESTCONF.
4. **Catalyst Center:** the fetched tech note does not say which status an expired token returns (the chapter and other questions say 401). I avoided that point. The tech note's own sample code omits `/dna` in the token URL, but its prose gives `/dna/system/api/v1/auth/token`, which the quiz uses. The `"response"` list wrapper of `network-device` comes from the chapter and is consistent with the tech note's `json.loads` handling, but the tech note does not show it verbatim.
5. **Q9** relies on RFC 8040 PUT semantics, as the stem states (it says R2 implements RESTCONF as RFC 8040 defines it). Real IOS XE behaviour on PUT of an interface entry was not checked. The `ietf-ip:ipv4` augment structure follows RFC 8344 from memory, as the mock questions do. The question does not depend on it beyond "the body has no ipv4 container".
6. **Fictional APIs:** the chat API (Q2) and the ITSM API (Q4) are generic fictional services. They are named as such and have no host or vendor name. No Cisco API path was invented. The Catalyst Center async-task API was not used.
7. **Code review forms** (pair programming, walkthrough, formal inspection), which the chapter teaches, are covered by no page on an accepted host. I left them out, as the mock-exam batch did.
8. Chapter remark, not an error: the chapter's Python example in "Anatomy of a unified diff" shows a hunk header with function context `def get_devices(base_url, token):`. That is consistent with Git's default rule when the `def` line precedes the hunk.
