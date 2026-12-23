# QZ-spri-41-ldp-lsp-faults — end-of-chapter quiz (2026-12-23)

10 questions in `content/spri/quizzes/41-ldp-lsp-faults.yaml`: single 8, multi 1, dragdrop 1. Objectives: 4.1.1 (6), 4.1.2 (4). `check-quiz.ts`: 0 problem, 0 warning. The correct answer is the longest option in 1 of the 8 `single` questions (the four numbers of question 03 excluded); positions b, d, b, a, c, d, b, c.

## Sources read

- IOS XR: LDP and OAM chapters of the ASR 9000 MPLS guide 26.x; command references MPLS LDP, forwarding and OAM (ASR 9000), LDP 4.3 (XR 12000, second part, for `show mpls ldp igp sync`).
- RFC 3032, 5036, 5443, 8029 (`curl`).

## Doubts

1. The exhibits are composed by hand from the fields of the references. Questions 04, 06, 09 and 10 use tables of facts, not full outputs.
2. Question 04: the explanation of "Not ready" with "Deferred" is in the XR 12000 reference (release 4.3); the ASR 9000 reference shows "Sync status: Deferred" in an example only.
3. Question 07: the legend gives `Q` as "request not sent". That a missing LSP on the first router is the usual reason comes from the chapter; the stem excludes the missing IP route with a normal ping that succeeds.
4. Question 08: the equality of the two sides follows from RFC 5443 (maximum cost, link kept as a last resort). 65535 against 65535 + 10 was recomputed.
5. The option names `label local allocate for`, `label local advertise` and `label remote accept` are those of the chapter; the ASR 9000 reference titles these entries `label allocate`, `label advertise` and `label accept`.

## Chapter to complete / correct

No error found in `41-ldp-lsp-faults`. The additions listed in the report Q-spri-4a stay valid.

## Access and rules

- Every www.cisco.com fetch of this quiz was alone in its message. No `curl` to www.cisco.com.
- No refusal (401, 403, 429). No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
