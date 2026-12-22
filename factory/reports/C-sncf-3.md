# C-sncf-3 — Course chapters 22, 23, 24, 25 (300-710 SNCF v1.2), English only

## Files written

| File | Objectives | Words (`wc -w`, tables and code included) |
| --- | --- | --- |
| `22-access-control-policy.en.md` | 2.2.1 | 2,197 |
| `23-dns-policy-security-intelligence.en.md` | 2.2.2 | 2,093 |
| `24-identity-policy.en.md` | 2.2.3 | 2,139 |
| `25-network-analysis-intrusion-snort.en.md` | 2.2.4, 2.4.2, 2.6.1 | 2,132 |

`check-cert.ts` and `content:validate --course --chapters …`: 0 problems for the four chapters.

## Access to the sources

- `www.cisco.com` answered every WebFetch request; no 403. Pages were read one at a time, most of them with a pause in between (a few pairs followed each other directly).
- WebFetch returns an answer written by a small model, not the page text. Its quotes are mostly short and some are paraphrases. The wording was therefore never copied, and a statement was kept only when the page answer was clear.
- Read in full text instead, from the copies R-cisco-15 downloaded the same day: DC `access-intrusion.html`, DC `identity-ise.html`, DC `identity-pxgrid.html`, version 10 release notes, tech notes 212321 and 214577 (partly), SnortML white paper.
- Read through WebFetch: DC `access-rules`, `access-policies`, `advanced-access-settings`, `advanced-access-prefilter`, `access-security-intelligence`, `advanced-access-dns`, `access-url-filtering`, `encrypted-traffic-overview`, `identity-overview`, `identity-policies`, `identity-realms`, `identity-captive-portal`, `identity-passive-identity-agent`; Snort 3 guide (advanced settings, intrusion policies, rule tuning, recommendations, network analysis, Snort 2 vs 3); inspector reference (binder, http_inspect, arp_spoof, normalizer); docs.snort.org (rule structure, service rules, actions, sid).

## Traps of the profile, checked

| Trap | Result |
| --- | --- |
| Fastpath vs Trust vs Analyze | Confirmed. Trust still gets Security Intelligence, decryption, identity requirements and rate limiting |
| Packets allowed before application identification | Confirmed. 3 to 5 packets in the 10.x guide (used); the tech note says 3 to 10. The access control default action does not apply to them |
| Monitor | Confirmed, with an exception worth a question: a Monitor rule with a Layer 7 condition lets early packets pass even if a later rule blocks them |
| Block vs reset vs Interactive Block | Confirmed; bypass 600 seconds by default; no response page for encrypted connections blocked by an access control rule |
| Security Intelligence before access control, Do Not Block over Block | Confirmed; DNS rules have their own fixed order |
| DNS sinkhole | Confirmed; A and AAAA only |
| Passive vs active authentication, realms, ISE | Confirmed; security group tag conditions need no realm and no identity policy |
| Network analysis policy chosen before the access control rule | Confirmed, with a nuance: part of the application-layer preprocessing runs after rule selection |
| Snort 3 rule groups, overrides, recommendations | Confirmed. Priority: rule override, recommendations, group override, base policy |

No trap of the profile was contradicted.

## Doubts and unverified points

1. **Security Intelligence lists and feeds, sinkhole object, variable sets (23, 25)**: these sections of the 10.x object management page were beyond what WebFetch would return. The two-hour default feed frequency, "custom list needs a deployment, feed and Global lists do not" and the sinkhole object fields come from the 7.0 guide and search extracts of the 7.6 guide; the 10.x pages on DNS policies and Security Intelligence agree where they mention them. **Main doubt: recheck on the 10.x page.** The v10 hardening guide adds 5 and 15 minute intervals for the Cisco feed.
2. **Sinkhole behind an internal DNS server (23)**: the scenario (step table, routed path) is my reasoning from the documented behaviour; the Cisco pages read do not spell it out.
3. **Stage order (22)**: the guide says Security Intelligence, decryption and user identification come before access control rules, and that network analysis follows Security Intelligence and decryption. Placing identity after decryption is deduced from the captive portal, which needs decrypted HTTPS. Do not write an ordering question on decryption vs identity vs network analysis.
4. **CLI output (22)**: shortened from tech note 212321 (updated 2026-06-05, tested on 6.4 and 6.6). Version 10 output can differ in detail. `show access-control-config` exists in the command reference, but its sample could not be read verbatim, so it is not shown.
5. **Identity source table of the guide (24)** contradicts itself: it lists the passive identity agent as non-authoritative, then calls traffic-based detection the only non-authoritative source. The chapter says it only of traffic-based detection. Avoid questions on the agent's status.
6. **SnortML (25)**: enabled only in Maximum Detection in 10.0, also in Security Over Connectivity from 10.1. The chapter says it changed; not a question.
7. **URL rule placement (22)**: the guide says both "before other rules" and "after all other rules that must be hit". The chapter gives only Layers 3 and 4 first, then applications and URLs.
8. **Custom rule example (25)**: written for the course from the documented syntax; not run on a device. `web-application-activity` as a `classtype` comes from general Snort knowledge, not from a page read here.
9. **Rule tables and step tables** in code blocks of 22 to 25 are fictional layouts, not screens.
