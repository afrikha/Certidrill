# QZ-autocor-45-evaluating-ai-recommendations — report

Quiz: `content/autocor/quizzes/45-evaluating-ai-recommendations.yaml`, 10 questions (5 single, 3 multi, 1 dragdrop, 1 ordering), all `status: draft`, objective 4.5.1. Check: 0 problem(s), 0 warning(s).

All 4e mock-exam questions (4.5.1) were read first. Decisions tested here: source for a statement about the present state (01), groundedness (02), evidence older than a change (03), proof that a RESTCONF path exists (04), rejections caused by a missing tool (05), confirmed / contradicted / not settled statements (06), scoring script based on a substring test (07), check that passes on filtered-out or missing data (08), order of ACL lines in a generated task (09), PATCH on a leaf that holds a whole VLAN list (10).

## Checked

- 07 and 08: both exhibits were run. 07 prints `4/6 correct`; 08 gives True for SW1 to SW4 and False for SW5. The `any()` and `upper()` variants of 08 were run too.
- 09: a simulation of first-match evaluation tried every ordered choice of 5 lines out of 7. Only the expected sequence meets the policy on the sampled traffic (jump host, other hosts of the /24, hosts of the /16 inside and outside 10.1.0.0 to 10.1.3.255, external host; SSH and other traffic). The YAML exhibit parses.
- 10: the container and leaf names come from the IOS XE 17.18.1 module `Cisco-IOS-XE-switch.yang` (YangModels), displayed as a tree with pyang: `trunk/allowed/vlan-v2/vlan-choices/vlans`, type string. RFC 8040 section 4.6.1 and RFC 7950 section 7.6.7 (merge sets the value of a leaf).
- Pages read: OWASP LLM01 and LLM09, NIST AI 600-1 (MP-2.3-001), NetBox introduction, YANG Suite, RFC 8040 and RFC 7950, Cisco OSPF neighbor states, Catalyst 9300 command reference (`show ip interface brief`), IP Access List Overview, `ios_config`, Python expressions and built-in functions.

## Doubts

- 10: not run on a device. The answer follows from the RFCs and from the stem, which says that `vlans` is one string leaf. The exhibits are authored in the format of the module, not captured.
- 06: the `show ip ospf neighbor` output is authored. The Cisco page describes the states but shows no such output; the layout is the one already used in the ENCOR bank.
- 05: the log is invented. The rule "recurring rejections point to a missing tool" comes from chapter 45; OWASP LLM09 only supports the general point about unsupported claims.
- 09 needs ACL and wildcard knowledge of CCNA level, which chapter 45 only mentions ("check first-match order and the implicit deny").
- 07 and 08 need basic Python reading, as other AUTOCOR quizzes do.

## Chapter and mock exam

- Chapter 45, `syntax-impact`: "`PATCH` merges into the target resource" is right but can mislead for the very example of the chapter, the trunk VLAN list. In the current IOS XE module this list is one string leaf, so a PATCH replaces the whole list. Suggested addition after the table: "A merge works on the nodes of the data tree: a leaf has one value, so a PATCH that sends a leaf replaces its value, even when that value is a list written as a string." Sources: https://www.rfc-editor.org/rfc/rfc8040.html (4.6.1), https://www.rfc-editor.org/rfc/rfc7950.html (7.6.7).
- Chapter 45, `verification-workflow`, step 2: could add that the evidence must be more recent than the last change (question 03).
- The chapter points already listed in `FIX-autocor-bank-ai-1.md` (source of the RAG triad, `--check --diff` with `ios_vlans`, `catalystcentersdk`) are unchanged. Question 02 cites LLM01 and does not use the term "RAG triad"; no answer depends on the others.
- 4e mock-exam questions: no error found while reading them for overlap. This was not a full review.
