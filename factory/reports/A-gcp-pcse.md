# A-gcp-pcse — architect report (2026-11-30)

## Result
- `npx tsx factory/check-cert.ts gcp-pcse`: `referential OK: gcp-pcse v2026-11-30, 5 domains, 70 objectives`; 84 course problems = the 14 missing chapter files and the 70 objectives covered by no section (chapters not written yet, as expected).
- Files: `content/gcp-pcse/objectives.yaml`, `content/gcp-pcse/blueprint.yaml`, `content/gcp-pcse/course/course.yaml`, `factory/plans/gcp-pcse.json`, `factory/profiles/gcp-pcse.md`.

## Exam facts (certification page, read 2026-11-30)
- 2 hours, 50–60 questions, $200 (plus tax), English and Japanese, online or test-centre proctoring, valid 2 years (renewal through Google Skills courses/skill badges, no renewal exam guide), no prerequisite, 3+ years industry experience incl. more than 1 year designing and managing solutions on Google Cloud.
- No case study (neither the page nor the guide mentions one): blueprint built on gcp-ace (case studies 0, placement end).
- No retirement or new-version notice on the page.
- Exam guide (standard): https://services.google.com/fh/files/misc/professional_cloud_security_engineer_exam_guide_english.pdf — no date or version printed.

## Objectives
- 5 sections ~25 / ~22 / ~23 / ~19 / ~11 % (sum 100), 12 subsections, 70 bullets; every subsection has bullets. Domain codes: access, boundary, data, operations, compliance.
- The PDF was read with WebFetch in several passes; long bullets were re-requested in fragments to get the exact wording (WebFetch first paraphrased 13 of them). Final periods dropped as in gcp-ace. Guide oddities kept verbatim: 1.1.1 "Configuring ... and implement single sign-on", 2.3.2 "VPC network" (singular), 5.1.3 "organizational policies", 3.1.1 double parentheses, 4.2.1 "Log Analytics" (now Observability Analytics).
- Doubt: a WebFetch extraction cannot be 100 % guaranteed character-for-character; a human reread of the PDF against `objectives.yaml` is advisable.

## Blueprint choices
- Question types: the page says only "50-60 multiple choice questions" (the ACE page says "multiple choice and multiple select"). Google's exam tips packet (services.google.com/fh/files/misc/exam_tips_packet_external.pdf) gives "Multiple choice and multiple select", so the single/multi mix of gcp-ace/gcp-pca (single 75–85 %, multi 15–25 %) is kept. Unusual point to watch.
- difficultyMix professional 20/50/30; pass 70/100; readiness/progression copied from gcp-ace; 10 level titles rewritten for security.

## Course plan
- 14 chapters: `00-getting-started` + 13. One per subsection, except 1.3 (authentication, 3 objectives) and 1.5 (resource hierarchy, 3 objectives) merged into `13-authentication-hierarchy` as the task rule requires (the two subsections are not adjacent in the guide; thematically 1.3 would sit better with 1.1 Cloud Identity — the merge can be revisited). 2.2 (3) and 3.3 (3) stay alone (no other small subsection in their sections). No subsection exceeds 9 objectives (max 8: 1.4, 4.2).
- Free: `00-getting-started` and `11-cloud-identity`.

## Names and stages (checked 2026-11-30)
- SCC tiers: Standard-legacy, Standard, Premium, Enterprise (deprecated, shuts down 2027-05-21, migrated to Premium). SHA custom modules appear under Premium (inferred from the tiers page layout; verify per-tier table when writing).
- Cloud NGFW tiers Essentials / Standard / Enterprise (Enterprise = L7: URL filtering, malware sandbox, intrusion detection and prevention); L7 for cross-region internal Application LB is Preview.
- Privileged Access Manager: core product not labelled Preview; "grant withdrawal" is Preview.
- Model Armor overview: no launch-stage label shown; docs call Vertex AI "Agent Platform". Verify stage before using Model Armor as a correct answer.
- Cloud IDS overview: no deprecation banner (page updated 2026-11-10); not checked in release notes.
- Renames carried from the gcp-ace/gcp-pca profiles, not re-fetched here: Observability Analytics, Chrome Enterprise Premium, Binary Authorization continuous validation (Preview), Policy Controller (deprecated), CSEK for Compute Engine (deprecated).

## Documentation hosts
- Cloud Identity administration (GCDS, SSO, 2SV, password policies, super admin) is documented on support.google.com/a (allowed host); Admin SDK Directory API on developers.google.com (allowed). No other host appears necessary.
