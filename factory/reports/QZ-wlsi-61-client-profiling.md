# QZ-wlsi-61-client-profiling — report (2026-12-23)

`content/wlsi/quizzes/61-client-profiling.yaml`: 10 questions on 6.1.1 (single 6, multi 2, dragdrop 1, ordering 1). Difficulty 1, 1, 2, 2, 2, then 3. The right answer is the longest option in 2 of the 6 `single` questions (once tied). Check: 0 problem, 0 warning.

## Sources read

- 17.18 guide, Native Profiling; note 215661; note 221050. WebFetch gives extracts and paraphrases: compare a quote with the page before copying it.

## Doubts

- **Question 9**: the guide says not to configure `aaa-override` in the policy profile of native profiling. The question asks to respect this restriction. The page doesn't say what happens to a client for which AAA returns nothing.
- **Question 10**: "the first rule that matches" is in note 215661 ("If multiple policies are defined, the first match is used"). The stem gives this rule, and the exhibit is a simplified table, not a command output.
- **Question 8**: the findings follow the troubleshooting steps of note 221050. That the attributes are missing in ISE when the RADIUS probe is off follows from its configuration steps; the symptom isn't described word by word.
- Not tested: whether TLV caching is mandatory, the CLI of the parameter map, RADIUS profiling with FlexConnect local authentication, the order of priority between OUI, DHCP and HTTP (see below).

## Chapter to complete / correct

- `61-client-profiling.en.md`, section "What the controller looks at": "The order of priority is OUI, then DHCP, then HTTP. A client that was classified with a richer combination, for example DHCP and HTTP, keeps its result." The extracts of note 215661 and of the native profiling chapter read today give no order of priority. Find the source or remove the two sentences. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/215661-in-depth-look-into-client-profiling-on-9.html
- Same chapter, section "Native profiling: a policy without ISE": to add, with several policies, the first match is used (same note).
- Same chapter, section "Local mode and FlexConnect", row "standalone": to add, the note also says that no new client can connect in this state (same note).

## Access

- Every www.cisco.com WebFetch was alone in its message. No refusal, no instruction addressed to an AI, no git.
