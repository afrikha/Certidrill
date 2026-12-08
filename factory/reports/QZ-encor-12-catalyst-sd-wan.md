# QZ-encor-12-catalyst-sd-wan — end-of-chapter quiz, encor chapter 12-catalyst-sd-wan

File: `content/encor/quizzes/12-catalyst-sd-wan.yaml`, 10 questions `encor-qz-12-01` to `-10`, English only, all `draft`.
Check (2026-12-08): `npx tsx factory/check-quiz.ts encor 12-catalyst-sd-wan` → 0 problem(s), 0 warning(s), run before and after the candidate reread.

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.2.1 | 1 | single | Validator as STUN server (NAT discovery) |
| 2 | 1.2.1 | 1 | single | VPN 512 = `Mgmt-intf` on IOS XE |
| 3 | 1.2.1 | 2 | single | Public color → public (post-NAT) address used |
| 4 | 1.2.2 | 2 | single | Authorized serial number list (zero-trust identity) |
| 5 | 1.2.2 | 2 | single | FEC when every path is equally lossy |
| 6 | 1.2.1 | 3 | dragdrop | Verification commands (control connections, OMP peers/routes/TLOCs, BFD) |
| 7 | 1.2.1 | 3 | multi (2 of 5) | Data plane keys: 12 h new key, 24 h lifetime, no pairwise default, anti-replay 512 |
| 8 | 1.2.1 | 3 | ordering (4 of 7) | Key generation → TLOC route → Controllers reflect → IPsec + BFD |
| 9 | 1.2.1 | 3 | single + exhibit | TLS on Controllers only: TLS wins where one side uses it, Validator always DTLS |
| 10 | 1.2.2 | 3 | single + exhibit | Longer Controller outage: graceful restart and rekey ≥ 2 × graceful restart |

The 42 mock-exam questions on 1.2.1/1.2.2 were read first. The quiz avoids their decisions. The VPN 0, TLOC tuple, staging, same site ID, symmetric NAT, controllers-lost (12 h default), IKE-less key origin, onboarding order and port questions are not repeated.

## Sources fetched (2026-12-08)

- Design Zone for Branch/WAN - Cisco Catalyst SD-WAN Design Guide (cisco.com, CVD).
- Cisco IOS XE Catalyst SD-WAN Qualified Command Reference Guide - Troubleshooting Commands (`show sdwan bfd sessions`, `control connections`, `omp peers`, `omp routes`, `omp tlocs`, `security-info` descriptions and sample outputs).
- Cisco Catalyst SD-WAN Security Configuration Guide, IOS XE Catalyst SD-WAN 17.x - Configure Security Parameters (`security control protocol tls`, Validator always DTLS, TLS precedence, rekey default 86400 s, rekey ≥ 2 × OMP graceful restart, replay window 512).

## Exhibits

- Q10: `show sdwan security-info` output copied from the command reference sample (only the prompt changed to `RT7#`).
- Q9: a change record (technician's note), not CLI output. The command `security control protocol tls` is shown on the security guide page.

## Doubts and inconsistencies (Cisco documentation and chapter)

- **Key lifetime and rekey interval.** The design guide says that a key lives 24 h and that a new key is generated every 12 h, with two keys valid at a time. The security guide says only that "a key is valid for 86400 seconds" (rekey timer). Q7 and Q10 follow the design guide, as chapter 12 does. The 2× rule (rekey ≥ 2 × graceful restart) appears in both sources. The chapter does not state it, but Q10 can be solved from the chapter's "24 h lifetime / new key every 12 h" by reasoning. FIX-course could add the rule to chapter 12.
- **Rekey range.** The security guide gives two ranges: 10–1209600 s in the CLI section, and 10–63113904 s (730 days, 17.18.1a / 20.18.1) in the feature template table. The same table's feature history says the graceful restart maximum rose to "604800 seconds (365 days)", but 604800 s is 7 days. The design guide gives 604800 s = 7 days. Q10 uses only 86400 and 172800 s, which are valid under every range.
- **Multicast encryption.** The design guide says AES-256-GCM can fall back to AES-256-CBC for multicast. The security guide says multicast supports GCM from 17.2.1r. The `security-info` sample says "AES_256_CBC for multicast". No question depends on this, and the exhibit only reproduces the sample.
- **FEC parity ratio** (one parity packet per four data packets) comes from the design guide. It appears in the Q5 explanation only, not in the chapter. The answer only needs the chapter's "FEC … packet loss mitigation".
- **Design guide age.** The design guide is based on SD-WAN Manager 20.6 and earlier (already noted for chapter 12). The facts used here were cross-checked on the 17.x security and command reference pages where possible: TLS/DTLS, rekey, replay window, command outputs.
- No error found in chapter 12 for the facts used. Nothing found in the mock-exam questions read that is wrong or out of date.
