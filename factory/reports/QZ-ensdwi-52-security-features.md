# QZ-ensdwi-52-security-features — report

`content/ensdwi/quizzes/52-security-features.yaml`: 10 questions, all `draft`, English only. `check-quiz`: 0 problem(s), 0 warning(s).

- Types: 5 single (q1–q5), 3 multi (q6, q8, q10), 1 ordering (q7), 1 dragdrop (q9). Difficulty 1, 1, 2, 2, 2, then 3.
- Objectives: 5.2.1 (q2, q10), 5.2.2 (q5, q7), 5.2.3 (q1, q6), 5.2.4 (q3), 5.2.5 (q4, q9), 5.2.6 (q8).

## Sources (2026-12-22)

Security Configuration Guide, Release 26.x and Later: Enterprise Firewall, IPS, URL Filtering, AMP, SSL/TLS Proxy, TrustSec, Security Overview. The pages were downloaded with curl and read as text, not with WebFetch, to have the exact wording and layouts.

## Doubts

- q5 exhibit: layout of `show utd engine standard config threat-inspection` on the Enterprise Firewall page (port-scanning section), without its Port Scan lines and with our own profile name and values. `Logging level: Error` comes from the sample of the full command on the same page.
- q5: the guide joins the age and category conditions of the Balanced and Security sets ("CVEs published in the last two/three years and that have the following rule categories"). The answer rests on the CVSS score (8.6), so it holds with either reading.
- q6: "one blocked category is enough" is on the URL Filtering page. The chapter only says that a URL has up to five categories.
- q7: the guide does not give these four actions as one list. The order follows from "an advanced inspection profile must be created first, and then attached to a policy" and from the field that offers the profile only on Inspect rules.
- q8: the SD-WAN page does not state the implicit deny of a role-based ACL. The two corrections do not depend on it, but the stem assumes that ERP-ACCESS stops UDP once applied (same assumption as `ensdwi-5a-ts-egress-enforcement`).
- q9: the mapping of each problem to a setting is deduced from the field descriptions. That an ECDSA-only site is an unsupported cipher suite is deduced from "Only RSA and its variant cipher suites are supported".
- q10: the combination is ours; each rule used (interface zone before VPN zone, no zone pair, Pass, default zone, profile on Inspect only) is on the Enterprise Firewall page. That AMP cannot read HTTPS without decryption follows from the TLS proxy page.

## Chapter 52: points to check (FIX-ensdwi-course)

- URL filtering: add that one blocked category among the categories of a URL blocks it.
- Unified policy: the chapter does not say that the IPS, URL filtering, AMP and TLS policies must be created in Policy Mode, which cannot be changed after saving, nor that a rule-level profile is preferred over the device-level one.
- TLS proxy: URL-based decryption rules need a NAT DIA route (section "Configure SSL Decryption" of the TLS proxy page). The chapter does not mention it.
- TrustSec: with subinterfaces, `cts manual` must be configured on the physical interface and on all the subinterfaces. The chapter example shows only the subinterface.
- TrustSec: propagation of IP-SGT bindings with OMP (17.12.1a) is not described on the TrustSec page of the 26.x security guide, whose only OMP statement on bindings is that OMP routes must not overlap for prefixes bound to SGTs. No question depends on it; the source should be confirmed.

## Mock-exam questions to check

- `ensdwi-5a-tls-limitations`: the correction pass removed "URL-based decryption needs a NAT DIA route" from an explanation as absent from the TLS proxy page. The page does say it, under "Configure SSL Decryption" (URL-based rules). The question is right as it stands.
