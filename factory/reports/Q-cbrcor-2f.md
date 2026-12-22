# Q-cbrcor-2f: questions, CBRCOR domain `techniques` (2026-12-22)

59 questions, prefix `cbrcor-2f-`: 2.22.1 = 12 (`na-`), 2.23.1 = 18 (`pc-`), 2.24.1 = 14 (`dr-`), 2.25.1 = 15 (`tt-`). Types: single 43, multi 10, dragdrop 4, ordering 2. Difficulty: 15 easy, 30 medium, 14 hard. Exhibits in 38. Correct letters of the single questions: a 9, b 11, c 12, d 11. The correct answer is the longest option in 8 of 43 single questions, and tied for the longest in 4 more. Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-2f-` gives 0 problem.

## Sources read

- NIST SP 800-86, SP 800-92, SP 800-94; RFC 959, 5358, 6066, 8446, 9110, 9293.
- Wireshark User's Guide (TCP analysis, follow stream, export, conversations, checksums), display filter reference, `capinfos` and `tcpdump` manual pages.
- Cisco Catalyst 9300 configuration guide 17.15: SPAN and Flexible NetFlow.
- Sigma documentation (rules, conditions, modifiers, correlations); Snort 3 Rule Writing Guide.
- Splunk Enterprise Security 8.x (create, schedule and tune detections); Microsoft events 4688, 4625, 4697, 5145.
- MITRE ATT&CK v20.1: the pages of each technique and tactic used, FAQ, groups, CTI training.

No site refused access. Two Splunk addresses and one Wireshark page (`ChAdvDecodeAs.html`) answered 404 and are not cited. A download of the slides of ATT&CK training module 1 did not finish: the training page is cited, and the five steps were checked in the text of the slides kept by the batch C-cbrcor-5.

## Choices and doubts

- Exhibits of 2.23.1: the retransmission, missing segment, scan, DNS, ARP, checksum, one-direction, SNI and reflected DNS cases come from synthetic captures read with TShark 4.2.2, then shortened. They are not the exact output of the tool. These figures are invented: the `tcpdump` counters, the packet count and duration in `pc-snaplen-limit`, the conversation table, the HTTP stream summary, the SPAN load table and the firewall log.
- **Main doubt**, `tt-brute-force-level`: the answer is Brute Force, not Password Spraying, because the log doesn't record the passwords. This follows chapter 212, but chapter 32 calls a similar log "password spraying" (see below).
- `dr-throttle-missing-field`, `dr-throttle-too-wide` and `dr-skipped-runs` describe behavior documented for Splunk Enterprise Security, in neutral words. Other products may differ.
- `dr-snort-new-server`: the rule has no `service` option, so adding the port is correct. `service:http` would be another solution and is not among the options.
- `na-ingress-span-acl` relies on the Catalyst 9300 guide. Other platforms may apply the ACL and the copy in another order.
- `tt-former-tactic` and `tt-evidence-tactic` depend on ATT&CK v20.1 (Stealth and Defense Impairment). The names of the tactics must be checked at each new version.
- Compared with `cbrcor-2a-` to `cbrcor-2e-`: late events, missing common field names and suppressed drop events are not tested again. Two planned questions were replaced for this reason. Close, with a different decision: `cbrcor-2d-tu-exception-conditions` (add conditions to a new exception) and `dr-filter-too-broad` (find why a test is missed); `cbrcor-2e-na-mfa-denied` (action after a refused request) and `tt-push-requests` (name of the technique).

## Chapter to complete / correct

Compared with chapters 211, 27, 212 and 32 as they stood on 2026-12-22.

To correct:

- `32-investigating-common-cases`, sentence "One attempt per account, every 32 seconds, from one source: this is password spraying." Chapter 212 says "If you know that passwords failed in series, but not how they were chosen, map Brute Force, not Password Spraying." Proposal: "this pattern suggests password spraying; the log does not show the passwords, so credential stuffing is also possible." (https://attack.mitre.org/techniques/T1110/003/ and https://attack.mitre.org/techniques/T1110/; `tt-brute-force-level`)

To complete:

- `211-network-analysis-captures`, section `limitations`, row "Overload": add "An oversubscribed SPAN destination drops packets from the copy only; users notice nothing." and "Receive SPAN copies a packet even if an input ACL then drops it, so a captured packet was not necessarily forwarded." (https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/nmgmt/b_1715_nmgmt_9300_cg/configuring_span_and_rspan.html; `na-span-oversubscribed`, `na-ingress-span-acl`)
- `211-network-analysis-captures`, section `three-tool-families`: "No payload, sampling, long sessions cut into several records" doesn't explain sampling. Add "With 1 packet in 1,000, a short session usually leaves no record." (deduced from https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/nmgmt/b_1715_nmgmt_9300_cg/configuring_flexible_netflow.html; `na-sampled-flow`)
- `211-network-analysis-captures`, section `capture-quality`: add "Packets sent by the capture host itself can show a bad checksum, because the network card computes it after the capture point." (https://www.wireshark.org/docs/wsug_html_chunked/ChAdvChecksums.html; `pc-checksum-offload`)
- `211-network-analysis-captures`, section `streams`, after "If the capture holds one direction only, the correct conclusion is "undetermined"." add "The acknowledgment numbers of the visible side still give the volume that it received." (https://www.rfc-editor.org/rfc/rfc9293.html; `pc-one-direction`)
- `211-network-analysis-captures`, section `streams`: add "FTP uses one connection for the commands and another for the data: the file is not in the stream that shows `STOR`." (https://www.rfc-editor.org/rfc/rfc959.html; `pc-ftp-upload`)
- `211-network-analysis-captures`, section `artifacts`: add an ARP row: "One MAC address that claims both the gateway's address and a host's address, without any request: ARP cache poisoning." (https://attack.mitre.org/techniques/T1557/002/; `pc-arp-two-owners`)
- `211-network-analysis-captures`, section `artifacts`, row "Source address": after "In UDP and ICMP, the source is easy to spoof" add "Large DNS responses that nobody requested come from abused reflectors, not from the attacker." (https://www.rfc-editor.org/rfc/rfc5358.html; `pc-reflected-dns`)
- `27-detection-rule-tuning`, section `rule-never-fires`, step 5: add "One event can't have two event IDs: a failure followed by a success needs a correlation of two rules." (https://sigmahq.io/docs/meta/correlations.html; `dr-two-ids-one-event`)
- `27-detection-rule-tuning`, section `rule-never-fires`, step 5: add "In Snort 3, `http_uri` holds the decoded URI; text in percent-encoded form is found only in `http_raw_uri`." (https://docs.snort.org/rules/options/payload/http/uri; `dr-snort-normalized-uri`)
- `27-detection-rule-tuning`, section `rule-never-fires`, step 5: "wrong direction" has no example. Add "To match a server's response, reverse the header and use `flow:to_client`." (https://docs.snort.org/rules/options/non_payload/flow; `dr-snort-direction`)
