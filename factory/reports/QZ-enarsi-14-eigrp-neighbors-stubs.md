# QZ-enarsi-14-eigrp-neighbors-stubs — report

File: `content/enarsi/quizzes/14-eigrp-neighbors-stubs.yaml`, 10 questions (7 single, 2 multi, 1 dragdrop). Objectives: 1.9.1 ×4 (01, 04, 06, 08), 1.9.2 ×3 (03, 07, 09), 1.9.4 ×3 (02, 05, 10). `npx tsx factory/check-quiz.ts enarsi 14-eigrp-neighbors-stubs` → 0 problem(s), 0 warning(s).

## Not repeating the mock exam

The 12 mock questions on 1.9.1, 1.9.2 and 1.9.4 (all `enarsi-1c-eigrp*`) were read. The quiz tests other decisions: AS number vs instance name in named mode, the stub status in `show ip eigrp neighbors detail`, a static neighbor on one side only, `passive-interface` vs `shutdown` under an IPv6 `af-interface`, `eigrp stub static` dropping connected routes, named-mode levels, an MD5 per-interface override of an `af-interface default` HMAC-SHA-256 setting, link-local IPv6 peering vs an IPv4 subnet mismatch, `retry limit exceeded` with Q Cnt stuck, and a stub leak map for a dual-homed branch.

## Sources (all fetched 2026-12-15)

- EIGRP and EIGRP Stub Routing configuration guides (IOS XE 26), EIGRP/SAF HMAC-SHA-256 guide, EIGRP command references A-H, I-R and S-V, tech notes "Configure EIGRP Named Mode" (200156) and "Troubleshoot EIGRP Common Issues" (118974), RFC 7868.
- The exhibit layouts come from fetched pages: `show ip eigrp neighbors` (IOS XE 26 guide and command reference), the `%DUAL-5-NBRCHANGE: IP-EIGRP(0) ...` log format (IOS XE 26 guide), and the static-neighbor debug lines (tech note 118974).

## Doubts and points for review

- **Leak map (Q10).** Cisco pages only say that the leak map "identifies routes that would have been suppressed". They also say a stub does not advertise routes learned from one distribution router to the other. Q10 combines the two, as chapter 14 does. Leaking a learned default route is the usual use of the feature, but no fetched Cisco page shows it in an example. Only non-Cisco sources (community, blogs) do.
- **Named-mode IPv6 on every interface (chapter 14).** The rule that a named IPv6 address family runs on every IPv6 interface is not stated on any fetched Cisco page. The named-mode tech note's IPv6 example has no `network` statement, and only Cisco Community / Learning Network posts state the rule. Q4 does not depend on it: the stem says the adjacency has formed.
- **Chapter 14, secondary addresses.** The chapter says "EIGRP never peers over secondary addresses". Tech note 118974 is more nuanced: hellos are always sourced from the primary address, but a router accepts packets whose source falls in its primary or any secondary subnet. FIX-course may want to reword this. No quiz answer depends on it.
- **Chapter 14, "Need not match: interface bandwidth and delay" and MD5 "key ID travels with the digest".** These are consistent with the route-authentication guide (key ID + interface identify the key). No problem found.
- **Mock `enarsi-1c-eigrp-multi-stub-hub`, option b.** It says the hub "answers queries about R3's routes on R3's behalf". The stub guide only says "the stub device will depend on the distribution device to send proper updates to all peers". This is a loose paraphrase; FIX-bank may want to check that it is defensible.
- **Named-mode `no shutdown`.** Tech note 200156 says that in named mode "a no shut is required in order to start the process". Q1 sidesteps this by stating that each address family is active.
- **Not used (contradictory or unverified, per factory/cisco4-pipeline.md):** EIGRP active timer default, auto-summary default. The `show ip eigrp neighbors detail` stub line text is not shown on any fetched page, so Q2 names the command only and does not reproduce the output.
