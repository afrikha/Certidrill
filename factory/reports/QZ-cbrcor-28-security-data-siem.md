# QZ-cbrcor-28-security-data-siem: quiz of chapter 28 (objectives 2.16.1, 2.17.1)

10 questions: 6 single, 2 multi (6, 8), 1 dragdrop (7), 1 ordering (10). Difficulty 1, 1, 2, 2, 2, then 3. 2.16.1: questions 1, 3, 4, 6, 7. 2.17.1: 2, 5, 8, 9, 10. The correct answer is the longest option in 1 of 6 single questions (03), and tied for the longest in 1 more (09).
Check: `npx tsx factory/check-quiz.ts cbrcor 28-security-data-siem`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 23 questions `cbrcor-2d-dm-*` and `cbrcor-2d-si-*` were read first, with the closest ones of other batches. Nearest pairs, with the difference:

- 02 and `si-risk-window`: here the technique is chosen, no score is added.
- 03 and `dm-udp-symptoms`: here the transport is chosen from two requirements.
- 04 and `2f-na-siem-lost-offset`: here the event has no zone, and the order of precedence decides.
- 05 and `1a-tl-nat-report`, `2f-na-nat-attribution`: here the question is why a correlation can't match, not who is behind an address.
- 07 and `dm-onboard-source`, `si-empty-panel`: here four symptoms point to four stages.
- 08 and `si-order-not-shown`: the order of the events isn't asked; the trap is what the distinct counts prove.
- 09 and `2e-ue-split-identity`, `si-clock-periods`: here a field and a period must be chosen together, with an approved case to exclude.
- 10 and `3a-ic-common-clock-offset`, `3c-sq-clock-offset`, `3a-ic-mal-dns-dhcp-hosts`: this question combines the conversion of times with the attribution of addresses, and two events must be left out.

## Sources read

- NIST SP 800-92: landing page with WebFetch; the parts on functions, protection and transport of logs in the text of the PDF.
- RFC 5425 (TLS over TCP, no acknowledgment at the level of the application).
- Splunk Help: time zones for timestamps, `stats`, Common Information Model overview, risk-based alerting, asset and identity lists.

## Doubts

- 01, 05, 06, 08, 10: SP 800-92 or the `stats` page support the notions. The answers themselves are deductions from the exhibits.
- 04: valid for Splunk only, so the stem names the product. The page read is for version 9.4.
- 06: the 5-minute records are invented. The stem says that they are complete when a rule runs; without this, a late record would change the result.
- 07: the field names `object` and `dest_priority` and the layout of the findings are simplified. They are not presented as those of a product.
- 09: two hours fits the two cases of the exhibit only. The explanation says that the rule must be tested on past data.
- `AGENTS.md`, imported by `CLAUDE.md`, isn't in the repository folder: it could not be read.

## Chapter to complete / correct

No contradiction between the chapter `28-security-data-siem` and the quiz. Proposed additions:

- Section `collection-choices`, sentence "TCP improves delivery; TLS protects the content on the way.": add "Syslog over TLS runs over TCP, but has no acknowledgment at the level of the application: messages can still be lost when a connection breaks." Source: https://www.rfc-editor.org/rfc/rfc5425 (tested in the explanation of question 3)
- Section `data-lifecycle`, callout sentence "Aggregation **counts** similar events; correlation **links** different ones.": add "Aggregation loses every field that the summary doesn't keep, for example the port or the exact time. Check the rules before discarding the originals." The definition is in https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf (3.2); the consequence is a deduction (question 6).
- Section `data-lifecycle`, table row "Reduction | Unneeded entries are removed to create a smaller log": SP 800-92 also defines event reduction, which removes unneeded data fields from all entries. Same source.
- The two additions proposed for this chapter in `factory/reports/Q-cbrcor-2d.md` remain valid.
