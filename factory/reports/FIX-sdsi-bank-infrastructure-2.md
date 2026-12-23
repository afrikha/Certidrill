# Report FIX-sdsi-bank-infrastructure-2 (batches 1c and 1d)

All 104 questions `sdsi-1c-` (43) and `sdsi-1d-` (61) were reread. 10 files changed: 3 questions rewritten, 7 corrected. No answer key changed in the 7 corrected files; the answer letters of the 3 rewritten questions are the same.
Checks: `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-1c-` and `sdsi-1d-`: 0 problem(s). `content:validate -- --cert sdsi` reports nothing on these files (its remaining problems are quizzes not written yet). The correct answer is the longest option, ties included, in 7 of 32 (1c) and 15 of 45 (1d) `single`.
Each www.cisco.com page was fetched alone in its message. One address tried for the 10.x site-to-site VPN chapter returned only a table of contents.

## Changed files

- `sdsi-1c-scoring-service-customers`: rewritten. Same decision as a pair of `sdsi-1b-match-network-connection`. It now tests the side on which the endpoint is placed; the direction rule is in the stem. https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-resources.html
- `sdsi-1c-private-ip-vpn-over-circuit`: the stem now settles the place of the allowed prefixes (everything ready before the VPN connection is created), as in the AWS prerequisites. The explanation on acceleration keeps only what is documented. https://docs.aws.amazon.com/vpn/latest/s2svpn/private-ip-dx-steps.html and https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html
- `sdsi-1c-control-on-premises`: option b said "run by" a provider, which could also be inside the ministry's buildings and so be defensible; now "hosted by". https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html (reference unchanged, not read again)
- `sdsi-1c-partner-compromise-limits`: reference moved from the 7.1 guide to the 7.7 guide, full title. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/770/management-center-device-config-77/secure-connections-s2s.html
- `sdsi-1d-injection-in-stock-application`: rewritten. Same decision and facts as `sdsi-2a-booking-form-requests`. It now asks which of four services a web application firewall can protect. https://community.owasp.org/Web_Application_Firewall (reference unchanged, not read again)
- `sdsi-1d-outbound-any`: rewritten. Same decision as `sdsi-2a-database-outbound`, close to `sdsi-1b-servers-that-call-out`. It now tests egress filtering by source address. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf (2.1.1 and 4.1.1)
- `sdsi-1d-source-server-controlled`: the overview didn't say that a smart switch inspects traffic inside one subnet. The 10.6(x) guide does; it replaces the NIST reference. The stem says that the switches can be replaced, and the option names filtering inside a subnet. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/cisco-smart-switches-configuration-guide-for-dpu-security-mode-release-106x/cisco-smart-switch.html
- `sdsi-1d-rogue-ospf-router`: a passive OSPF interface still appears as a stub network: confirmed, reference added. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-ip-prot-indep-0.html
- `sdsi-1d-requests-that-avoid-the-waf`: `sdsi-2a-other-tenant-of-the-waf` shows that an address filter isn't enough when customers share the ranges. The stem now says that the range is reserved for this shop. https://docs.aws.amazon.com/vpc/latest/userguide/working-with-aws-managed-prefix-lists.html (reference unchanged, not read again)
- `sdsi-1d-tacacs-over-untrusted-carrier`: the answer needs IPsec on the routers; the stem now says that they support it. https://www.rfc-editor.org/rfc/rfc9887.html

## Doubts settled without a change

- `1c-pat-pairs-hub-load`: the DMVPN guide says that a session between two spokes behind different PAT devices can't be established. The case of one spoke behind PAT stays a test result in the stem.
- `1c-three-groups-one-service`: the DMVPN guide describes forwarding the clear-text packets of the tunnel into a VRF.
- `1c-all-through-hub`: the data sheet describes the hub-and-spoke model, with traffic between sites through the headend and no change at the hub for a new spoke.
- `1c-fail-closed-clear-path`, `1c-controllers-one-region`, `1c-router-lost-in-transit`: the deciding facts are in the stem or the exhibit.
- `1d-power-cut-of-appliance`, `1d-fail-behavior-by-segment`, `1d-reply-by-other-link`, `1d-measure-before-blocking`: confirmed on the 10.x page (hardware bypass, busy and down, several pairs in one set, tap mode).
- `1d-session-survives-rule`: AWS says that a tracked connection isn't interrupted by a rule change and that a network ACL blocking either direction breaks it.
- `1d-valid-origin-wrong-path`: prefix, length and origin AS recomputed: Valid.
- `1d-local-rules-on-servers`, `1d-protect-the-nodes`, `1d-body-larger-than-inspected`: pages read again, stems consistent with them.
- "Harden IOS Devices" is the title shown on the page.
- Figures recomputed: 66 tunnels for 12 sites, 4 x 1.25 = 5 Gbit/s, 14 Gbps against a 10 Gbps mirror port, prefixes of `same-prefix-two-paths` and `policing-new-platform`.

## Close pairs kept

- `1d-body-larger-than-inspected` and `2a-large-bodies-not-inspected`: choice of the inspection limit, against an exception for one page with another control.
- `1d-cloud-api-stolen-key` and `1b-static-key-on-servers`: provider's API against network controls, versus certificate exchange against rotation, encryption or address filter.
- `1d-aaa-during-outage` and `1d-login-method-order` (opposite results on a local account), `1d-management-vrf-is-enough` and `1d-oob-shares-core` (opposite results on out-of-band access): each stem gives the reason.
- `1c-match-cloud-connections` and `1b-match-network-connection`: same form, other needs.

## Not confirmed / left as is

- `1d-aaa-during-outage`, `1d-contractors-jump-host`, `1d-evidence-after-intrusion`: design practice; the requirements in the stem decide.
- `1d-match-place-of-enforcement` (t4, sealed appliances in one subnet): the smart switch guide supports it, but isn't among its two references.
- Pages not named in a doubt weren't read again.

## Priority for the human review

- `sdsi-1c-scoring-service-customers`, `sdsi-1d-injection-in-stock-application`, `sdsi-1d-outbound-any`: new text, never reviewed.
- `sdsi-1d-source-server-controlled`: inspection inside one subnet depends on a function of the switch release (10.6(x) guide).
- `sdsi-1c-pat-pairs-hub-load`: the DMVPN guide also says that spokes must be behind NAT, not PAT; the stem gives the test result that decides.
- `sdsi-1c-private-ip-vpn-over-circuit`: the last two steps follow from the stem, not from an AWS procedure.

## Chapter to complete / correct

- Chapter 111 (`111-distributed-ebpf-host-firewalls`), sentence "In the fabric, Cisco Hypershield applies stateful layer 3 and 4 segmentation on smart switches.": add that traffic inside one subnet is inspected only if it is sent through the inspection (function of the 10.6(x) guide). Source: the smart switch guide above.
- Chapter 18 (`18-public-cloud-tunnels`), row "Consumers and **one service**, not a network": add that connections start only from the network that contains the endpoint. Source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-resources.html
- Chapter 110: add egress filtering by source address. Source: SP 800-41 Rev. 1, 2.1.1.
