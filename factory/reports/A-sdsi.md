# A-sdsi — architect report (2026-12-22)

Cisco CCNP Security concentration exam, Designing Cisco Security Infrastructure v1.0 (300-745 SDSI), code `sdsi`, English only.

## Files written

- `content/sdsi/objectives.yaml`: 4 domains, 16 groups, **36 objectives** (14 + 8 + 9 + 5): 7 lettered sub-topics, 5 topics kept whole (1.4, 3.2, 3.3, 4.1, 4.3), 24 from the split of nine topics. Domain titles, weights, topic titles and lettered sub-topics compared by script with `factory/sources/cisco/300-745-v1.0.txt`: verbatim.
- `content/sdsi/blueprint.yaml`: derived from `content/ssca/blueprint.yaml`; only code, title, version, level titles, `maxPerObjective` (4, with its calculation) and domains differ.
- `content/sdsi/course/course.yaml`, `factory/plans/sdsi.json`: **30 chapters** (`00-getting-started` + 29), `00` and `11-design-method-endpoints` free; every objective in exactly one chapter, of its own domain (checked by script); `bankTotal: 683`.
- `factory/profiles/sdsi.md`.

## Checks

- `npx tsx factory/check-cert.ts sdsi`: `referential OK: sdsi v300-745 SDSI v1.0, 4 domains, 36 objectives`; 66 course problems, all expected (30 chapter files missing, 36 objectives covered by no section).
- `npm run -s content:validate -- --cert sdsi`: the same 66 problems, nothing on blueprint or objectives.
- `lib/` not edited. `isDocsUrl` was run on 35 addresses useful to the writers. All the hosts listed in the task are accepted. Still refused (optional in R-cisco-25): `istio.io`, `docs.github.com`, `www.openpolicyagent.org`, `docs.sigstore.dev`, `www.cisecurity.org`. Cilium, GitLab and NIST pages can replace them.

## Unusual points and decisions

- **Split texts:** each part repeats the topic sentence with a shorter list of examples. In 1.5 the order changes (IPS/IDS moves next to the Nextgen firewall). Said in the header.
- **3.1.1 / 3.1.2:** Cisco does not separate "incident handling" from "incident response" tools, and neither does SP 800-61 Rev. 3. Proposed line for the writers, mine: handling = detect, triage, enrich, record and coordinate (SIEM, XDR, threat intelligence, case management); response = contain, eradicate, recover (SOAR, endpoint isolation, forensics). Never a question on the difference between the two terms.
- **3.5.1 / 3.5.2:** regulatory = GDPR, HIPAA, NIS2, DORA, FedRAMP, CMMC; industry = PCI DSS, SOC 2, ISO/IEC 27001, IEC 62443. My reading: 3.5 names no document. Do not ask in which of the two groups FedRAMP or CMMC falls.
- **Chapter ids `110-` and `111-`:** domain 1 has 11 chapters; same scheme as other certifications.
- **Joined objectives:** 1.2.1 + 1.2.3 (14), 1.3.1 + 1.3.2 (17), 1.5.1 + 1.5.2 (110), 3.1.1 + 3.1.2 (31), 3.4.2 + 3.4.3 (35), 3.5.1 + 3.5.2 (36), 4.2.1 + 4.2.2 (42). Most at risk against 2,200 words: 14, 17, 36 and 110; their objectives are separate, so a chapter can be split.
- The header of `course.yaml` says which chapter owns a subject shared by several (TLS end point: 22; IPS and WAF: 110; zones and conduits: 15; SIEM, SOAR, XDR: 31 and 43; scanner findings: 42, gates: 44).

## Weights proposed for the task generator (1.0 = average inside the domain)

| Topic | Per objective | Reason |
|---|---|---|
| 1.1 | 1.1.1 1.0, 1.1.2 1.2, 1.1.3 1.1 | Identity names four approaches; email names five threats, each with its own answer |
| 1.2 | 1.2.1 1.0, 1.2.2 1.0, 1.2.3 0.9, 1.2.4 0.9 | Four lettered items, all "Modify"; SaaS and multicloud overlap 1.3.3 and domain 2 |
| 1.3 | 1.3.1 1.1, 1.3.2 1.1, 1.3.3 0.8 | The comparison of tunnels gives the best design questions; cloud options are fewer |
| 1.4 | 1.4.1 1.5 | A whole numbered topic in a single objective |
| 1.5 | 1.5.1 1.1, 1.5.2 0.7, 1.5.3 0.9 | WAF is one technology and comes back in 2.1 |
| 2.1 | 2.1.1 1.2, 2.1.2 1.1, 2.1.3 1.0 | "Select" from flow data: the most practical topic of the domain |
| 2.2 | 2.2.1 1.0, 2.2.2 1.1, 2.2.3 0.7 | Containers have the most decisions; serverless is narrow for segmentation |
| 2.3 | 2.3.1 1.1, 2.3.2 0.8 | "Describe"; AI has more policies than quantum, whose facts are few |
| 3.1 | 3.1.1 0.9, 3.1.2 1.0 | "Describe"; close neighbours, avoid repeating a decision |
| 3.2 | 3.2.1 1.5 | A whole "Modify" topic in one objective, many scenarios |
| 3.3 | 3.3.1 1.5 | Same |
| 3.4 | 3.4.1 0.7, 3.4.2 0.8, 3.4.3 0.7 | One topic in three parts, "Describe", limited facts |
| 3.5 | 3.5.1 1.0, 3.5.2 0.9 | "Match": good dragdrop material, few distinct documents |
| 4.1 | 4.1.1 0.9 | "Describe", general |
| 4.2 | 4.2.1 0.9, 4.2.2 0.8, 4.2.3 1.1 | 4.2.3 holds four of the seven elements; scanning overlaps 4.3 |
| 4.3 | 4.3.1 1.3 | A whole "Select the next step" topic; natural source of `ordering` items |

## Verified for the profile (2026-12-22)

`www.cisco.com` pages were read with WebFetch, which returns extracts: reread the page before quoting. The other pages were downloaded with `curl` and searched for the point, not read in full.

- **SAFE** (overview guide): three phases in the order capability, architecture, design; capabilities come from the business flows; six secure domains.
- **DMVPN** (IOS XE guide, https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/sec_conn_dmvpn/configuration/xe-16-11/sec-conn-dmvpn-xe-16-11-book/sec-conn-dmvpn-dmvpn.html): GRE + IPsec + NHRP, dynamic spoke addresses, one hub interface, direct spoke-to-spoke tunnels. The release is old: look for a newer one before citing it.
- **MPLS VPN** (RFC 4364): the methods "do not by themselves encrypt the data for privacy". **GRE** (RFC 2784): security "relatively similar to security in a normal IPv4 network"; no encryption in the text.
- **DMARC** (RFC 9989): does not address look-alike domains, display names or content; it authenticates domains. That it passes mail from a compromised real account is a deduction. SPF (RFC 7208) authorizes hosts; DKIM (RFC 6376) lets a domain claim responsibility by a signature.
- **Duo:** risk-based factor selection and remembered devices; standard Duo Push does not protect against phishing proxies, but Duo Push with proximity verification is phishing-resistant: a stem must say which push.
- **IPS/IDS** (SP 800-94): an inline sensor can block traffic, a passive one "monitors a copy of the actual network traffic". **WAF** (AWS WAF, HTTP(S) requests; Cisco's WAAP data sheet, web applications and APIs): no page says "not SMTP" in those words.
- **Kubernetes:** a network policy has no effect without a plugin that enforces it; namespace isolation needs other resources; containers isolate less than virtual machines.
- **CAPEC** (attack comparison page): application security, linked to CWE; ATT&CK: network defense and the adversary's lifecycle.
- **SP 800-37 Rev. 2:** seven steps; risk response = "Accepting, avoiding, mitigating, sharing, or transferring risk". **AI RMF 1.0:** Govern, Map, Measure, Manage.
- **IR 8547** (October 2026): **correction to the task's wording "key establishment before signatures".** "Harvest now, decrypt later" concerns key establishment, and signatures "are not vulnerable to HNDL attacks", but moving to post-quantum signatures "is also urgent", and devices whose verification code can't be updated need quantum-resistant code signing from the design. Never present signatures as able to wait in general; put the deciding fact in the stem (long-lived confidential data, or long-lived devices).
- **Prompt injection** (OWASP LLM01:2025): no fool-proof prevention; limit privileges and impact. That a network firewall doesn't stop it is a deduction.
- **Leaked secret** (GitLab): "always revoke and replace exposed secrets as soon as possible"; push protection blocks the push. **Gate:** a job with `allow_failure` does not fail the pipeline.
- **Compliance:** scope of PCI DSS, NIS2, DORA, FedRAMP and IEC 62443-3-2 (zones and conduits) read on their official pages.
- **Hypershield** (solution overview): stateful layer 3 and 4 segmentation on smart switches; no agent, eBPF or exploit protection in the extract.

## Doubts to settle by the writers

- **Not readable:** the GDPR text (`eur-lex.europa.eu`, empty answer) today; `www.hhs.gov`, `dodcio.defense.gov`, `www.iso.org`, `www.cisa.gov` refused access in R-cisco-25, not tried again. HIPAA, CMMC and ISO/IEC 27001 therefore have no page that a writer can fetch: scope only, given in the stem or in a distractor.
- **From SCOR and SSCA material or general knowledge, not checked again:** SaaS inline against API, zones for IoT without supplicant, decryption exceptions, SIEM against SOAR against XDR, offloading and re-encryption, out-of-band management. The writer of the chapter must cite a page.
- `docs.cmd.cisco.com` answers 403 (R-cisco-25): use `www.cisco.com` for email.
- **Official sources for a design answer are thin:** Cisco publishes no question format for SDSI and no Official Cert Guide is listed. The outline of Cisco's course (R-cisco-25 §1) is the best guide to depth; it also covers 802.1X, MAB and web authentication, which the topics do not name.
- **Next version:** none announced, but SDSI was left out of the 2026 update and its topics date from 2024. Read the roadmaps again before publishing.
- First test date 2025-05-20: not confirmed on a live Cisco page. Japanese: Cisco's own pages disagree.

Each `www.cisco.com` page was fetched alone in its message, never with `curl`; one web search limited to that site ran together with a shell command. No page addressed an instruction to an AI in the parts read.
