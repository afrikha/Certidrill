# QZ-cbrcor-37-sandbox-iocs — quiz, CBRCOR chapter 37 (2026-12-22)

10 questions, all on 3.7.1: single 6 (01 to 05, 08), multi 2 (06, 10), dragdrop 1 (07), ordering 1 (09). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. The correct answer is the longest option in 1 of the 6 single questions.

## Sources read

- WebFetch (extracts or summaries): Sigma "Correlations", "Modifiers" and "Rules", Sysmon, ATT&CK T1027.001, T1008 and T1071.001, CSRC pages of NIST SP 800-83 Rev. 1, SP 800-150 and SP 800-92.
- The body of the three NIST guides was read in text extracted from the PDFs by earlier tasks, not with WebFetch (the PDF of SP 800-83 came back unreadable): SP 800-83 sections 4.2.2.1, 4.2.2.2 and 4.2.2.4, SP 800-150 characteristics of an indicator, SP 800-92 inconsistent timestamps and conversion to one time zone.

## Differences from the 28 mock-exam questions of 3.7.1

- 01: which indicator a change of the file defeats. `ioc-three-runs` looks for the stable entry of several runs.
- 02: control placed on the wrong path (DNS filtering, direct connection). `ioc-dd-where` only matches indicators and sources.
- 03: unit `M` or `m` of `timespan`. `ioc-stix-window` rests on STIX parentheses.
- 04: early and specific event. No mock-exam question tests it.
- 05: computers that didn't answer a scan. `ioc-hosts-infected-now` chooses the method of search.
- 06: samples of one family and a clean installer built with the same tool. `ioc-clean-run-noise` has one domain only.
- 07: four symptoms, four corrections. Rule 3 is close to `ioc-missing-event`, as one element of four.
- 08: calculation of the window and threshold of `event_count`. `ioc-value-count` and `ioc-dd-constructs` only choose the construct.
- 09: real order of events seen by two clocks. `ioc-order-clock` corrects the rule.
- 10: reading of a complete correlation on six computers. `ioc-group-by` adds the missing field.

## Doubts

- 02: the limit of a DNS control is a deduction from how DNS works, as in the chapter's table ("Direct connections to an address"). SP 800-83 supports the general point on addresses and DNS logs. It doesn't state this limit.
- 04: no source gives a rule for choosing the earliest event. The counts in the exhibit and the requirement in the stem decide.
- 08: the Sigma page doesn't say whether a SIEM uses sliding or fixed windows. The margins are wide enough for both (10 queries or more against 6, threshold 8).
- 10: the stem says that every possible period is evaluated, so the result doesn't depend on the product.
- All samples, hosts, events and measurements are invented. The layout of the exhibits is not that of a product.

## Mock-exam questions

- No error noticed in the 28 questions of 3.7.1.

## Chapter to complete / correct

No wrong sentence found in `37-sandbox-iocs`. Useful additions:

- Section `correlation-rule`, sentence "`event_count` counts events and `value_count` counts distinct values, for example one host that resolves many different names.", addition (helps question 08): choose window and threshold from two measurements, the rhythm of the malware and the maximum of a healthy host, and keep `group-by`. Source: https://sigmahq.io/docs/meta/correlations.html
- Section `complex-indicators`, row "Event followed by another", "More precise, needs synchronized clocks", addition (helps question 09): before ordering events from two sources, convert them to one time zone, then correct the known error of each clock. Source: https://csrc.nist.gov/pubs/sp/800/92/final
- Section `validate-deploy`, sentence "by checking the hosts now (accurate, but to be repeated, because hosts that are off are missed)", addition (helps question 05): report the hosts that didn't answer as "not checked", never as healthy. Source: https://csrc.nist.gov/pubs/sp/800/83/r1/final
