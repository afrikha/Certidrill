# C-sise-1 — Course chapters 00, 11, 12, 21 (300-715 SISE v1.2), English only

## Files written

| File | Objectives | Prose words (code blocks excluded) |
| --- | --- | --- |
| `content/sise/course/chapters/00-getting-started.en.md` | none | 1,523 |
| `content/sise/course/chapters/11-personas.en.md` | 1.1.1 | 2,289 |
| `content/sise/course/chapters/12-deployment-sizing-ztp.en.md` | 1.2.1, 1.3.1, 1.4.1 | 2,312 |
| `content/sise/course/chapters/21-ad-ldap.en.md` | 2.1.1, 2.2.1, 2.2.2 | 2,372 |

No `.fr.md`, no `fr` keys, course.yaml / objectives / blueprint untouched.

## Checks

- `npx tsx factory/check-cert.ts sise 00-getting-started 11-personas 12-deployment-sizing-ztp 21-ad-ldap`: `referential OK`, **course problems (your chapters): 0** (all chapters: 23, the other agents' missing files and uncovered objectives).
- `npm run content:validate -- --cert sise --course --chapters 00-getting-started,11-personas,12-deployment-sizing-ztp,21-ad-ldap`: 0 problems, 0 warnings.

## Sources (all fetched on www.cisco.com, December 2026)

- ISE 3.5 Administrator Guide chapters: Deployment (personas, registration, node groups, PAN auto failover, MnT, pxGrid), Asset Visibility (Active Directory and LDAP integration), Guest and Secure Access, BYOD, Compliance, Segmentation, Device Administration.
- ISE 3.5 Installation Guide pages: deployment terminology, node types and personas, standalone/distributed, small/medium/large deployments, hardware and virtual appliance requirements, VMware/KVM/Hyper-V, disk space requirements and guidelines, appliance size recommendations, zero-touch provisioning, ports (all nodes, administration node, policy service node).
- Cisco ISE Performance and Scalability Guide (updated 2026-12-14) and ISE 3.5 release notes.
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: RADIUS chapter (`radius server`, `aaa group server radius`, `aaa server radius dynamic-author` with `client ... server-key`, prompt `config-locsvr-da-radius`) and 802.1X chapter (host modes, Open1x).
- Chapter 00 facts: `factory/reports/R-cisco-9.md` and `factory/profiles/sise.md` (format, price, languages, v1.1 → v1.2 changes).

## Doubts and unverified points

1. **MnT failover (chapter 11)** — main doubt. The ISE 3.5 Administrator Guide says the secondary MnT is not promoted automatically (the PAN sends report and log queries to it after 5 minutes, the admin promotes it manually if needed). The ISE 3.5 Installation Guide page "Node types and personas" says the secondary MnT automatically becomes the primary. The chapter follows the Administrator Guide; a reviewer should decide which wording the exam expects.
2. **Extra Small VM (chapter 12)**: the Installation Guide says the Extra Small VM supports only the PSN persona; the Performance and Scalability Guide also describes an ISELite standalone (3.4+) and a PSNLite with 12,000 sessions in its table but "deployments supporting up to 500,000 sessions" in its text. The chapter states both uses and gives the table value.
3. **Large deployment limits (chapter 12)**: 50 PSNs, 4 pxGrid nodes, 58 nodes in ISE 3.5; the Performance Guide raises this to 100 PSNs / 104 nodes from patch 5 (patch-only, so taught only in an Exam tip as "do not use").
4. **Medium deployment session table (chapter 12)**: the guide gives SNS 3695 as PAN+MnT in a medium deployment at 50,000 sessions, fewer than SNS 3755 (150,000). Reported as documented, not explained.
5. **"All join points" name (chapter 21)**: the same Administrator Guide writes `All_AD_Instances` (multi-join section) and "All_AD_Join_Points" (attribute retrieval notes). The chapter uses `All_AD_Instances` and the generic phrase "all-join-points sequence".
6. **PAN auto failover timers (chapter 11)**: the guide gives the polling interval range (30–300 s), the failure-poll range (2–60) and a 10-minute default before failover plus a further delay; default values of each field were not found separately, so only the documented total is given.
7. **Deployment modes (chapter 00)**: monitor, low-impact and closed modes are not defined in the ISE 3.5 Administrator Guide (only TrustSec "Monitor Mode" for the egress matrix, which is a different feature). Chapter 00 avoids defining them; chapter 25 (another agent) owns 2.4.a–c.
8. **Multi-auth (chapter 00)**: the 9300 IOS XE 17.15 guide says multi-auth allows multiple authenticated clients on both the data and voice VLANs, with no limit, while older material says one voice device. Chapter 00 says only "every host is authenticated individually".
9. **LDAP and MS-CHAP (chapter 21)**: the protocol matrix is from the Administrator Guide; the explanation "LDAP authenticates with a bind using the plain-text password, which MS-CHAP never sends" is my wording of the documented behaviour.
10. **Languages (chapter 00)**: Cisco pages disagree (English only vs English and Japanese); the chapter says "English (some Cisco pages also list Japanese)".

## Deviations

- Chapters 11, 12 and 21 are 2,289–2,372 prose words, above the 2,200 target and within the range accepted for SCOR chapters; trimming further would drop examined limits or steps.
- No command-output exhibit except the ZTP boot menu text in chapter 12, copied from the layout on the Cisco ZTP page. ISE CLI commands appear only in code spans (no ISE CLI prompt was verified). The IOS XE block in chapter 11 uses only commands and prompts seen on the 9300 17.15 guide.
- No links in the chapters (as in the SCOR chapters).
