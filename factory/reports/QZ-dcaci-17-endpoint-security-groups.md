# QZ-dcaci-17-endpoint-security-groups — report

File: `content/dcaci/quizzes/17-endpoint-security-groups.yaml`, 10 questions, objective 1.6.7. Difficulty 1, 1, 1, 2, 2, 3 (x5). Types: 5 single, 3 multi, 1 dragdrop, 1 ordering. Checker: 0 problem, 0 warning.

## Sources

Read with WebFetch: APIC Security Configuration Guide 6.2(x), Endpoint Security Groups pages (selectors, precedence, Layer 2 limitation, contracts, guidelines, migration, endpoint tracker, GUI, tags in the REST API), the same chapter in 6.1(x), and the ESG Design Guide. WebFetch returned summaries with short quotes, not the full text of the pages. A direct download with curl was refused (HTTP 403).

## Points avoided

External EPG in an ESG, contract labels, prerequisites for the selection of a VM by name (C-dcaci-2, doubts 1 to 3), route leaking between VRFs, releases.

## Deduced points, for the reviewer

- 7: the result of a MAC tag combined with an IP subnet selector is deduced from the precedence tables. Cisco gives no quarantine example with both.
- 9: the case "both tags added in one request" applies the documented rule "several selectors match before any is active". The page does not describe the request itself.
- 10: the permitted connections combine documented rules (override of the preferred group setting, inherited contracts, open communication inside an ESG). Cisco has no example with the same groups. The exhibit is composed, not an APIC output.
- 8: the two verification steps come from the migration page. The page also allows other groupings of the EPGs; the stem fixes this one.

## Closest mock-exam questions

- 6 and 7 / `dcaci-1c-esg-selector-precedence`: same precedence table; here, five lookups (switched and routed) and the correction of an incomplete quarantine.
- 8 / `dcaci-1c-esg-replace-shared-contract`: the new contract is one step of the full sequence.

## Chapter and mock exam

No error found in chapter 17 or in the nine questions of 1.6.7. Optional addition to the chapter: the 6.1(x) and 6.2(x) guides ask for an EPG selector on the EPG of the VM before a selection by VM name (already in C-dcaci-2, doubt 2).
