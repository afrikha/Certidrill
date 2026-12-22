# Q-encc-5c: 48 questions, ENCC 5.3.2, 5.4.1, 5.4.2, 5.4.3 (12 each)

Files: `content/encc/questions/operation/encc-5c-*.yaml`. Check: `CERT=encc npx tsx factory/validate.ts --prefix encc-5c-` → 48 files, 0 problem(s).

Types: single 35, multi 8, dragdrop 3, ordering 2. Difficulty: 12 / 24 / 12. Correct answers of the `single` questions: a 10, b 8, c 8, d 9. The correct option is the longest in 7 of 35.

## Exhibits
- All the outputs are illustrations in Cisco's layout, shortened, with invented names, addresses and values. None was produced on a device. Some exhibits are plain tables that summarize a policy or a setting, not screens of a product.
- `sla-criteria-ignored`: Cisco shows the exception "Tunnels matching SLA not found, SLA criteria ignored" in the sample of `tunnel-path`. The exhibit is titled "Result of the simulation" and names no command.
- `tracker-dns-error`: the layout and the legend come from the command reference. The sample there is for an interface tracker (DIA); applying it to the tracker of a SIG tunnel, and the tracker name in that column, are mine.

## Doubts for the human reviewer
1. `prefix-list-exact` and `vpn-membership-reject` cite the Catalyst SD-WAN command reference (config-cmd). WebFetch returned only the first part of this very long page. The sentences used ("Exactly match a single prefix–length pair", `vpn-membership` syntax and default action) were read in a local copy.
2. `bgp-beats-omp`: the OMP distance 251 comes from sample outputs, not from a table of distances. The eBGP distance 20 is in the exhibit.
3. `data-policy-hits-ospf`: Cisco documents that generic data policies also apply to locally generated routing packets, and gives the OSPF exception. The loss of the neighbors with a `next-hop` action is my scenario.
4. `tloc-unresolved`: the flags come from the legend of `show sdwan omp routes`. The link with a TLOC rejected by policy follows chapter 45 and isn't shown by Cisco in one example.
5. `export-one-direction`: Cisco describes `export-to` as an export to the listed VPNs. The need for a second sequence for the other direction follows the chapters.
6. `vrf-multiplexing-missing`: Cisco documents this failure for an old upgrade (20.3.1 to 20.3.2). The question gives no release.

## Overlaps with other batches
Eight first drafts tested the same decision as questions of `encc-4b-` and `encc-4c-`, which arrived during the work. They were replaced. The batches `encc-4d-` and `encc-5b-` had no file at my last check: compare them with 5.4.2, 5.4.3 and 5.3.2.

## Access notes
- www.cisco.com was read with WebFetch only, and every cited page was fetched. **Two WebFetch calls were not alone in their message**: `monitor-policy-status-and-health-commands.html` and `configure-application-aware-routing-policies-using-cisco-sd-wan-manager.html` were each sent with a shell command on local files.
- One fetch used a URL that I guessed for note 221655 and returned 404. The right URL was then found in local files.
- WebFetch gives summaries. For exact layouts and sentences I also used the text copies of Cisco pages left in the scratchpad by earlier ENSDWI and ENCC tasks (downloaded with curl under earlier rules). Several cited sentences were checked in these copies only.
- securitydocs.cisco.com and docs.aws.amazon.com: curl with its own User-Agent, no refusal.
- No text addressed to an AI was found. Cisco pages carry a note about their "AI Summary" widget.

## Chapter to complete / correct
Each question is self-contained, but these facts aren't in the chapters (searched by keyword in 42 to 46, 53 and 56).

| Chapter | Sentence to add | Source |
|---|---|---|
| 53 | "The SLA profile of a tracker has three modes: Aggressive (60 s, 12 probes), Moderate (120 s, 24 probes) and Conservative (300 s, 60 probes). After a violation, the status returns to Met only after 60, 240 or 900 seconds." | https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/secure-internet-gateway.html |
| 53 | "The SIG template pushes `tunnel vrf multiplexing`; if the command is missing, the connections to the SIG fail." | same page |
| 53 | "IPv6 traffic steering to Zscaler through SIG isn't supported." | same page |
| 53 | "In `show endpoint-tracker history`, `DNS_ERR` means that the DNS resolution failed. The tracker resolves the SIG service in VPN 0." | https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide/m-troubleshooting-commands.html and the SIG page |
| 56 | "A flow blocked by Drop stays blocked after a change to Inspect, until a new connection starts. After a change from Inspect to Pass, the session is removed but the traffic continues." | https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/app-aware-firewall.html |
| 56 | "Port channels don't support interface-based zones. NBAR isn't run on traffic to the self zone, so application matches don't work there. Syslog over TCP 514 is dropped by application inspection." | same page |
| 56 | "A management interface in VPN 0 needs its own interface zone, or the policy from VPN 0 to the self zone also blocks management." | same page |
| 56 | "A unified policy deployed without an advanced inspection profile must be removed from the device templates before a profile is added." | same page |
| 56 | "A generic data policy also matches the routing protocol packets of the router: accept protocol 89 in an earlier sequence." | https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/sd-wan-centralized-policy/config-centralized-policies.html |
| 45 or 56 | "For the same prefix and attachment type, an AWS transit gateway prefers the shorter AS path, then the lower MED: an overlay policy doesn't change the return path." | https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html |

No error was found in the chapters.
