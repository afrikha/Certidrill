# QZ-ssca-36-secure-workload-policy-lifecycle: end-of-chapter quiz

Quiz `content/ssca/quizzes/36-secure-workload-policy-lifecycle.yaml`: 10 questions, 4 on 3.7.4 and 6 on 3.7.5 (6 single, 2 multi, 1 dragdrop, 1 ordering). `npx tsx factory/check-quiz.ts ssca 36-secure-workload-policy-lifecycle`: 0 problems, 0 warnings. The right answer is the longest option in 2 of the 6 single questions; positions a, b, c and d are all used.

## Sources (read 2026-12-22, WebFetch extracts, not raw pages)

`OP` = `https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/`

- `OP`manage-policy-lifecycle-in-secure-workload.html, offsets 0, 90,000 (twice) and 188,000. All the references of the quiz point to this page.
- The same page of the SaaS guide (m-segmentation.html), offsets 0, 170,000 and 205,000. The text that the tool returns ends before the enforcement sections there too.

## Not repeated from the mock exam

The 35 `ssca-3d-` questions of 3.7.4 and 3.7.5 were read first. Closest pairs: question 7 and `ssca-3d-ancestor-not-analyzed` (here, the scope of the provider and the secondary workspaces matter too), question 8 and `ssca-3d-approved-but-replaced` (here, a cluster is corrected first), question 9 and `ssca-3d-analysis-tool-match` (here, the version and the duration of the experiment).

## Doubts

- Enforcement: the sections of the 4.0 guide on the wizard, on earlier versions and on the enforcement status can't be read with the tool. No question depends on them, nor on the names `v*` and `p*`.
- Question 4: the page says that a low-confidence policy may contain inappropriate ports or protocols. The remark on a reversed direction is given as a possibility only.
- Question 5: the page says that redundant policy removal exists only for a branch of the scope tree, so the stem names a branch. The word "Aggressive" for the compression setting is ours, after the wording of the page.
- Question 6: each dropped flow is also denied by the policies. The case "dropped by the network, allowed by the policies" isn't used.
- Question 7: the page asks to analyze the other relevant workspaces. The two correct ones follow from the rules on parent scopes and on the side of the provider.

## Chapter to complete / correct

- Chapter 36, section "Automatic policy discovery", table row "Policy compression": add **redundant policy removal**, which exists only for a branch, and the advice to turn both off to see the conversations behind the detailed policies (question 5). Source: `OP`manage-policy-lifecycle-in-secure-workload.html
- Chapter 36, same section, "An approved cluster keeps its query.": add that discovery must run again after a change of the members of a cluster (question 8). Same source.
- Chapter 36, section "Validating with live policy analysis", "Start it once the policies are reviewed, before enforcement.": add that the other relevant workspaces must be analyzed too (question 7). Same source.
