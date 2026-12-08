# QZ-encor-62-json-yang — report

Quiz `content/encor/quizzes/62-json-yang.yaml`: 10 questions, 6.2.1 ×5 (Q2, Q4, Q6, Q7, Q8), 6.3.1 ×5 (Q1, Q3, Q5, Q9, Q10). Types: 6 single, 2 multi (Q6, Q10), 1 dragdrop (Q3), 1 ordering (Q8). Difficulty 1, 1, 2, 2, 2, then 3 ×5. `npx tsx factory/check-quiz.ts encor 62-json-yang`: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08)

RFC 8259, 7950, 7951, 8040, 8340, 8343 and 7224 (rfc-editor.org), Python `json` documentation (docs.python.org, 3.15.3), Cisco Programmability Configuration Guide IOS XE 17.17.x, NETCONF Protocol and RESTCONF Protocol pages. Reference titles of the RFC pages follow the form already used in the bank ("RFC nnnn: Title"): the rfc-editor HTML pages returned no `<title>` element to a plain download, so the title comes from the RFC itself.

## Points to check / doubts

- Q4 (list entry returned as a one-element array): the reply layout follows the RFC 8040 example (GET of `interface=eth1` returns `"example:interface": [ {...} ]`). The stem says R1 "follows RFC 8040"; I did not find a Cisco IOS XE example of a GET on an `ietf-interfaces` list entry, so the exhibit is not claimed to be IOS XE output.
- Q7 (`json.dumps()` writes `NaN` with the default `allow_nan=True`): stated on the Python page; the chapter only says Python's parser accepts `NaN` and `Infinity`, not that the encoder writes them. Suggest adding one line to the chapter's Python section (FIX-course).
- Q9 (identityref `iana-if-type:softwareLoopback`): rule from RFC 7951 §6.8, identity and prefix `ianaift` from the iana-if-type module as published in RFC 7224 (the current IANA-maintained revision was not fetched; the identity is unchanged in it as far as I know, not verified).
- Q10: the rejection reasons rest on RFC 7951 §6.3 (boolean literal) and RFC 7950 §8.1 (values must match range); the member order rule on RFC 7951 §5.4. I avoided duplicate list keys as a correct answer: RFC 7950 says entries are uniquely identified by their keys but I found no sentence that makes duplicate entries in one body an explicit error.
- Q5 mentions pyang only in the explanation (RFC 8340 names it as a generator); the chapter speaks of "tools" without naming one.

## Overlap with the mock exam and other quizzes

- Q4 uses `[0]` indexing like encor-6a-json-top-level-array (Catalyst Center top-level array) and the `TypeError` of a string index like the inventory drag-drop of quiz 61 (encor-qz-61-06); its decision is different (a YANG list with one entry is still an array, plus simple-versus-qualified child names).
- Q9 shares the "module name, not prefix" trap of encor-6b-yang-json-augment-member, but on an identityref value instead of an augmented member name.
- Q10 uses defaults as non-errors, like the distractor of encor-6b-yang-mandatory-leaf; its correct answers (string for a boolean, range violation) are not tested in the bank.

## Chapter remarks

- Chapter 62 is consistent with the fetched RFCs on every point used. Possible additions (FIX-course): the list of valid JSON escape sequences (`\d` is invalid), `json.dumps()` output for NaN, and RFC 7951 §6.8 (identityref values qualified with the identity's module name).
