# A-sise — architect report (2026-12-15)

Cisco CCNP Security concentration exam, Implementing and Configuring Cisco Identity Services Engine v1.2 (300-715 SISE), code `sise`, English only.

## Files written

- `content/sise/objectives.yaml`: 7 domains (`architecture`, `policy`, `guest`, `profiler`, `byod`, `compliance`, `devadmin`), 27 groups (the numbered topics), **36 objectives** (12 lettered sub-items + 24 topics without sub-items), text verbatim from `factory/sources/cisco/300-715-v1.2.txt` (line break of 5.2 joined, page footers ignored; "on-boarding", "Multifactor", "802.1X" kept as in the PDF). Posture Work Center is 6.3 (PDF), not 6.4 (release notes).
- `content/sise/blueprint.yaml`: version `300-715 SISE v1.2`, 90 min, 55–65 questions (hypothesis, same as ENARSI, said in the header), pass 80/100, all-or-nothing scoring, typeMix and difficultyMix as ENARSI (0.25/0.5/0.25), no case study or series, `maxPerObjective: 5`, readiness and progression values copied from `content/enarsi/blueprint.yaml` (diff checked: only the 10 level titles differ). Level titles: Live Log reader, Join point builder, Policy set author, MAB fallback tuner, Guest portal designer, Profiler probe tuner, BYOD onboarding guide, TrustSec matrix keeper, Compliance gatekeeper, Identity services professional (none shared with ENARSI or SCOR). Weights 0.10 / 0.25 / 0.15 / 0.15 / 0.15 / 0.10 / 0.10, titles verbatim.
- `content/sise/course/course.yaml`: 8 modules (`intro` + 7 domains, titles verbatim), **23 chapters** (`00-getting-started` + 22), `00` and `11-personas` free, all draft, `references: []`.
- `factory/plans/sise.json`: `level: professional`, `bankTotal: 683` (= ceil(65 × 10 × 1.05) = ceil(682.5)); each of the 36 objectives in exactly one chapter, always in a chapter of its own domain (checked by script), `00-getting-started` empty.
- `factory/profiles/sise.md` (498 words by `wc -w`).

## Checks

- `npx tsx factory/check-cert.ts sise`: `referential OK: sise v300-715 SISE v1.2, 7 domains, 36 objectives`; 59 course problems, all expected (23 chapter files missing + 36 objectives covered by no section).
- `npm run -s content:validate -- --cert sise`: the same 59 expected course problems only; no blueprint or objectives problem, no unknown code, vendor or host message.

## Decisions and unusual points

- **maxPerObjective 5.** The largest domain gives ceil(65 × 0.25 / 14) + 1 = 3, but the small domains need more: devadmin (2 objectives for 10 %) ceil(6.5 / 2) + 1 = 5, guest (3 objectives for 15 %) ceil(9.75 / 3) + 1 = 5, profiler 4, compliance 4, architecture 3, byod 3. The maximum, 5, is kept (explained in a blueprint comment).
- **Chapter plan (22 + 00).** "Aim for 16–22 chapters": 22 topic chapters, 23 with `00-getting-started` (ENARSI counted the same way: 22 + 00). Getting to 21 would have meant merging 6.2 with 6.3 or 3.2 with 3.3, both likely over 2,200 words, so the hard word limit won.
  - 11 = 1.1 personas alone (a configure topic: registration, promotion, PAN failover); 12 = 1.2 + 1.3 + 1.4 (the task's example).
  - 2.2 is split by kind of store and joined to 2.1: 21 = 2.1 + 2.2.a LDAP + 2.2.b AD; 22 = 2.2.c PKI + 2.2.d MFA + 2.2.e local (identity source sequences go here).
  - 23 = 2.3 wireless 802.1X (EAP methods and certificate validation are taught here, wired chapters refer to them).
  - 2.4 split: 24 = IBNS 2.0 control policies (policy-map / class-map) + 2.4.d host modes; 25 = 2.4.a–c monitor, low-impact, closed + 2.5 MAB (the modes decide what MAB and unauthenticated endpoints reach). The IBNS 2.0 base configuration has no lettered objective of its own: chapter 24 tags it 2.4.4.
  - 26 = 2.6 TrustSec; 27 = 2.7 policies (single objective, cannot be split without breaking "every objective in exactly one chapter").
  - Guest: 31, 32, 33 = 3.1, 3.2, 3.3 one each.
  - Profiler: 41 = 4.1, 42 = 4.2, 43 = 4.3 CoA + 4.4 endpoint identity management.
  - BYOD: 51 = 5.1.a–c; 52 = 5.2 onboarding (single objective, one chapter); 53 = 5.3 certificates + 5.4 lifecycle (revocation links them).
  - Compliance: 61, 62, 63 = 6.1, 6.2, 6.3 one each. Writers should put the concepts (agent types, flow, posture status, compliance module, lease and reassessment ideas) in 61 and keep 62/63 to configuration, to avoid overlap.
  - Devadmin: 71 = 7.1 + 7.2 (the task's suggestion).
  - **Word budget to watch** (minutes 20): 21, 23, 24, 25, 26, 27, 42, 52, 62 and 71. 27 (2.7) and 52 (5.2) are single objectives that cannot be split; their writers must lean on SCOR chapters 61–62 for basics and not reteach them.
- **`00-getting-started` minutes = 10** (as ENARSI, SCOR and the other Cisco courses); the 15–25 range is applied to the 22 topic chapters (15 or 20).
- **Profile**: the task's trap list is kept in full; no product fact (limit, default, port, timer) was added beyond R-cisco-9, so nothing there needs verification beyond the writers' usual checks. Device names `SW1`, `WLC1`, `ISE1` (BRIEF-CISCO rule 4 style). The CCNA Cybersecurity "defensive analysis only" rule is written in the Stems bullet.
- **Removed v1.1 topics** (SAML IdP, REST ID stores) are listed as out of scope in the profile. Block list/allow list is no longer a topic, but the Blocked List endpoint identity group stays relevant to 5.4 lifecycle (lost and stolen devices), so it is not listed as out of scope.

## Doubts

- **Question count 55–65**: Certidrill hypothesis (Cisco publishes none), noted in the blueprint header.
- **Languages**: Cisco pages disagree (English vs English and Japanese); French is offered on none. Noted in the blueprint header.
- **Specialist name**: exam page "Security Identity Management Implementation" used in the blueprint header; the Learning Network page drops "Implementation".
- **ISE release**: the topics name none; written for ISE 3.5 (training covers 3.4 / 3.5). Patch 5 (2026-12-14) features must not appear as exam content.

## `lib/vendors.ts` (cisco)

- **Documentation hosts**: none missing. SISE writers need `www.cisco.com` (ISE 3.5 admin, install and release notes; IOS XE 802.1X / IBNS 2.0 / TrustSec / TACACS+ guides; Catalyst 9800 configuration guide; tech notes), `www.rfc-editor.org` (RADIUS, CoA RFC 5176, TACACS+ RFC 8907, EAP), `standards.ieee.org` (802.1X), `duo.com` (`/docs/`, MFA with ISE), `learn.microsoft.com` (AD and Entra ID paths already in `docsPaths`), `ciscoisesdk.readthedocs.io`; all listed. R-cisco-9 notes that the DevNet ISE API pages redirected to the DevNet home page on 2026-12-15: not usable as references for now.
- **`catalogOrder`** (`[…, "encor", "enarsi", "scor"]`) does not list `sise`: it would follow at the end, which is the right place today, but the orchestrator may want to add it after `scor`. `lib/` not edited.
