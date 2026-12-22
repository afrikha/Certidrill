# QZ-ensdwi-51-service-insertion-cloud-security — report

`content/ensdwi/quizzes/51-service-insertion-cloud-security.yaml`: 10 questions, all `draft`, English only. `check-quiz`: 0 problem(s), 0 warning(s).

- Types: 6 single (q1–q5, q8), 1 dragdrop (q6), 1 ordering (q7), 2 multi (q9, q10). Difficulty 1, 1, 2, 2, 2, then 3.
- Objectives: 5.1.1 (q2, q5, q8, q10), 5.3.1 (q1, q4, q7), 5.3.2 (q3, q6, q9). q6 also covers 5.1.1.

## Sources (2026-12-22)

- Policies Configuration Guide, 26.x: service chaining, configure service chaining, service insertion, restrictions, configuration methods, path preference, traffic steering, restrict and fallback, service chain actions in a data policy, configure centralized policies.
- Security Configuration Guide, 26.x: Secure Internet Gateways, Umbrella Integration.
- Qualified Command Reference: Service Insertion commands, Policy commands (`sig`).
- Read with WebFetch only, which returns short quotes and summaries, not the full text. A direct download with curl was refused (HTTP 403), so exact wording was not compared line by line. Reference titles are those already stored in the bank for the same URLs.

## Doubts

- q5: Cisco says that a default drop action can block VRRP control packets. The symptom (both routers claim the virtual IP address) is deduced from normal VRRP behavior.
- q7: the order comes from the packet flow of the Umbrella page; Cisco does not present it as these five steps.
- q8: Cisco shows only the policy for one direction. The unchanged return path is deduced from the rule that an outbound control policy changes only the routes sent to the sites of its list. The exhibit has the layout of the Cisco example, with other names and site IDs.
- q9: the two pairs are shown as a table, because the only `ha-pairs` example of the guide has one `interface-pair` line. Moving to the "corresponding" backup is stated by Cisco; that the second pair does not change is deduced from it.
- q10: the rules are shown as a table, not as assembled CLI. Cisco states that an egress access list ignores `restrict`; that `restrict` works on an ingress access list is implied there and stated in the chapter.

## Contradictions seen, no answer depends on them

- Trackers of manual SIG tunnels: "create and attach the tracker" in one place, "(Optional)" in the configuration table. q3 only relies on the absence of a default tracker.
- Redirect DNS: "You cannot configure Redirect DNS and SIG at the same time", but `redirect-dns` with an IP address is supported with SSE from Release 17.15.5. q4 concerns only `redirect-dns umbrella`, for which the DIA restriction is unchanged.
- Umbrella page: data-policy NAT and DNS redirect interoperability "is not supported", followed by the rule order that makes it work.
- Configure service chaining, inter-VPN example: the step title and text name the second site differently. This example is not used.

## Chapter 51: points to check (FIX-ensdwi-course)

- "`redirect-dns umbrella` works only for DIA" is right. The chapter could add that `redirect-dns` with an IP address works with SSE from Release 17.15.5.
- "compares the round-trip time with the SLA": the SIG page also says that the trackers use only the HTTP transaction threshold, not the total round-trip time.
- "Source-only load sharing keeps all flows of one source on one tunnel": add that the mapping is not sticky when a tunnel fails.
- "Chains per device: up to 16" is already logged in FIX-ensdwi-bank-security.
- DNS security with Cisco Secure Access and its fallback (Release 26.1.1): not found on the Umbrella page and not checked elsewhere. No question uses it.

## Mock-exam questions

All the questions of 5.1.1, 5.3.1 and 5.3.2 were read to avoid duplicates, not re-verified fact by fact. No contradiction with the Cisco pages read for this quiz was noticed.
