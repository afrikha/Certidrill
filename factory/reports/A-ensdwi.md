# A-ensdwi — architect report (2026-12-15)

Cisco CCNP Enterprise concentration exam, Implementing Cisco Catalyst SD-WAN Solutions v1.2 (300-415 ENSDWI), code `ensdwi`, English only.

## Files written

- `content/ensdwi/objectives.yaml`: 6 domains (`architecture`, `controllers`, `routers`, `policies`, `security`, `operations`), 28 groups (the numbered topics), **60 objectives** (43 lettered sub-topics + 17 topics without sub-topics), text verbatim from `factory/sources/cisco/300-415-v1.2.txt` (line breaks joined, page footers ignored). 1.1.c and 1.1.d keep one objective each with their roman items appended: "Control plane (SD-WAN Controller (formerly vSmart), OMP): (i) TLOC; (ii) vRoute" and "Data plane (WAN Edge): (i) IPsec and GRE; (ii) BFD".
- `content/ensdwi/blueprint.yaml`: version `300-415 ENSDWI v1.2`, 90 min, 55–65 questions (hypothesis, said in the header), pass 80/100, all-or-nothing scoring, typeMix and difficultyMix as enarsi (0.25/0.5/0.25), no case study or series, `maxPerObjective: 4`, readiness and progression values copied from `content/enarsi/blueprint.yaml` (generated from it; diff shows only header, certification, version, maxPerObjective comment, level titles and domains), 10 new level titles (Transport color picker, Bootstrap loader, TLOC tracker, OMP route reader, BFD tunnel watcher, Template attacher, Policy sequence writer, SLA class tuner, Overlay fabric architect, SD-WAN implementation professional), domain titles verbatim, weights 0.20/0.15/0.20/0.20/0.15/0.10.
- `content/ensdwi/course/course.yaml`: 7 modules (`intro` + 6 domains, titles verbatim), **24 chapters** (`00-getting-started` + 23), `00` and `11-planes-validator-manager-controller` free, all draft, `references: []`.
- `factory/plans/ensdwi.json`: `level: professional`, `bankTotal: 683` (= ceil(65 × 10 × 1.05) = ceil(682.5)); each of the 60 objectives in exactly one chapter of its own domain (checked by script), `00-getting-started` empty.
- `factory/profiles/ensdwi.md` (500 words by `wc -w`).

## Checks

- `npx tsx factory/check-cert.ts ensdwi`: `referential OK: ensdwi v300-415 ENSDWI v1.2, 6 domains, 60 objectives`; 84 course problems, all expected (24 chapter files missing + 60 objectives covered by no section).
- `npm run -s content:validate -- --cert ensdwi`: the same 84 expected course problems only; no blueprint or objectives problem, no unknown code, vendor or host message.

## Decisions and unusual points

- **Release written for: Cisco Catalyst SD-WAN Release 26.x** (R-cisco-12 §3: single numbering for devices and Control Components since 2026; the current configuration guides are the "Release 26.x and Later" editions: Policies, Policy Groups, Cloud OnRamp, MRF, AppQoE, Security, Forwarding and QoS…). Where no 26.x guide exists (R-cisco-12 §4 lists the Segmentation and Monitor and Maintain guides only as 17.x), writers use the IOS XE Catalyst SD-WAN 17.x / Control Components 20.x guides. Stated in the blueprint header, course header and profile. vEdge only as history.
- **Lettering slips in Cisco's PDF**: the fourth sub-item of 1.3 is printed as a second "1.3.b" (Multicloud; 1.3.d in 2023) → code 1.3.4. Trailing periods after "5.2.a.", "5.3.a.", "5.3.b." are dropped. Text kept verbatim otherwise: "Cisco SD-WAN" in 3.6, "Predictive Path Recommendation" (singular) in 4.4, "Data Redundancy elimination (DRE)" in 5.5.b.
- **maxPerObjective 4**: per domain ceil(65 × w / n) + 1 = architecture 3, controllers 3, routers 2, policies 4 (20 % over six objectives), security 2, operations 3; the maximum is kept (comment in the blueprint).
- **Chapter plan (24 incl. 00; 23 topic chapters, at the top of the 18–24 aim)**:
  - architecture: 11 = 1.1.a–c (Validator/NAT, Manager, Controller/OMP/TLOC/vRoute); 12 = 1.1.d data plane + 1.2 Edge platforms; 13 = 1.1.e Multi-Region Fabric; 14 = 1.3 Cloud OnRamp (four sub-items).
  - controllers: 21 = 2.1 + 2.2.a–c; 22 = 2.3 certificates and device lists + 2.4 control plane troubleshooting.
  - routers: 31 = 3.1; 32 = 3.2; 33 = 3.3 OMP + 3.4 TLOCs; 34 = 3.5 (templates + VRRP, OSPF, BGP, EIGRP, SD-WAN specifics only); 35 = 3.6 multicast; 36 = 3.7 configuration and policy groups.
  - policies: one chapter per topic, 41–45.
  - security: 51 = 5.1 service insertion + 5.3 cloud security; 52 = 5.2 six security features ("Describe"); 53 = 5.4 QoS; 54 = 5.5 AppQoE.
  - operations: 61 = 6.1 + 6.2; 62 = 6.3 + 6.4.
  - **Word budget to watch** (minutes 25): 11, 22, 33, 34, 52, 53. If 34 (3.5) or 52 (5.2) cannot fit 2,200 words, the natural splits are 34 → templates + VRRP + OSPF / BGP + EIGRP, and 52 → firewall, IPS, URL filtering / AMP, TLS proxy, TrustSec; either split brings the count to 25 entries (24 topic chapters) and needs a course.yaml and plan change by the orchestrator.
- **`00-getting-started` minutes = 10** (as enarsi), not 15–25: the range is applied to the 23 topic chapters (15, 20 or 25).
- **Device names in the profile**: `Edge1`, `Edge2` (as ENCOR chapter 12-catalyst-sd-wan uses `Edge1#`), not `R1`; BRIEF-CISCO rule 4 lists `R1` as an example. The orchestrator may prefer `R1`.
- **Profile traps** are the task's list; no protocol fact (timer, default, port) was added. One trap from the task ("the Validator as the only component needing a public IP") should be worded carefully by writers: Cisco documents that the Validator needs a public (or one-to-one NAT) address because it acts as the NAT-traversal point; check the deployment guide before writing it as an absolute.

## Doubts

- **Question count 55–65**: Certidrill hypothesis (Cisco publishes none), noted in the blueprint header.
- **First test date of v1.2 and effective date of the 2025 text**: not published; R-cisco-12 infers 2026-03-19 from release notes stated for the Core. Not written as a fact.
- **1.3.b IaaS and 1.3.c Colocation**: the Cloud OnRamp 26.x guide's table of contents has no IaaS or Colocation chapter (R-cisco-12 §3); writers of chapter 14 must find current Cisco documentation (older Cloud OnRamp guides, Colocation guide) or teach them as the exam frames them and say which release documents them.
- **Umbrella vs Secure Access**: R-cisco-12 §3 (and R-cisco-8) says Cisco Umbrella is not renamed and Cisco Secure Access is an additional SSE option since 20.13.1 / 17.13.1a; `factory/profiles/encor.md` instead says the DNS layer is "Cisco Secure Access DNS Defense (formerly Cisco Umbrella DNS; Umbrella SIG and DNS end of sale 2027-01-31)". The two notes disagree on naming; the ENSDWI profile names both ("Umbrella/Secure Access integration") and the exam words "DNS security" and "SIG" cover both. The orchestrator should settle which name is the correct-answer form before questions on 5.3 are written.
- **vRoute** (1.1.c (ii)): not found on a Cisco page by R-cisco-12; Cisco documentation says "OMP routes". Writers keep the exam term and equate it with OMP routes.

## `lib/vendors.ts` (cisco)

- **Documentation hosts**: none missing for the topics. `www.cisco.com` (Catalyst SD-WAN configuration guides, release notes, compatibility), `developer.cisco.com` (SD-WAN Manager API, 6.3), `securitydocs.cisco.com` and `docs.sse.cisco.com` (Secure Access / Umbrella side of 5.3), `www.rfc-editor.org` (BFD, VRRP) and `github.com` (`/ciscodevnet/`) are accepted. Not listed for cisco: `docs.thousandeyes.com` (WAN Insights behind Predictive Path Recommendations, 4.4; optional, the Cisco Analytics and policies guides cover it), `docs.umbrella.com` (redirects to securitydocs.cisco.com; cite the target) and `registry.terraform.io` (optional). `lib/` not edited.
- **`catalogOrder`** (`["ccst-it", "ccst-net", "ccst-cyber", "ccna", "ccna-auto", "ccna-cyber", "encor", "enarsi", "scor", "sise", "dccor"]`) does not list `ensdwi`: the orchestrator may want to add it (after `enarsi`). Not edited.
