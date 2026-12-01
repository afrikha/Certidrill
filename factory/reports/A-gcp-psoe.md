# A-gcp-psoe — architect report (2026-11-30)

## Result
- `npx tsx factory/check-cert.ts gcp-psoe`: `referential OK: gcp-psoe v2026-11-30, 6 domains, 86 objectives`; 101 course problems = 15 missing chapter files + 86 objectives covered by no section (chapters not written yet, as expected).
- Files: `content/gcp-psoe/objectives.yaml`, `content/gcp-psoe/blueprint.yaml`, `content/gcp-psoe/course/course.yaml`, `factory/plans/gcp-psoe.json`, `factory/profiles/gcp-psoe.md` (398 words).

## Exam facts (certification page, read 2026-11-30)
- 2 hours, "50-60 multiple choice questions", $200 (plus tax), English and Japanese, online or test-centre proctoring, valid 2 years (renewal through Google Skills courses/skill badges, renewal validity 1 year; no renewal exam guide), no prerequisite, 3+ years of security industry experience incl. 1+ years using Google Cloud security tooling.
- No case study (page and guide). Blueprint built on gcp-ace (case studies 0, placement end), professional difficulty 20/50/30.
- No retirement or beta notice. Exam guide (standard): https://services.google.com/fh/files/misc/professional_security_operations_engineer_exam_guide_english.pdf — no version or date printed.

## Objectives
- 6 sections ~13 / ~20 / ~18 / ~20 / ~18 / ~11 % (sum 100), 13 subsections, 86 bullets; every subsection has bullets. Domain codes: platform, data, hunting, detection, response, observability.
- curl to services.google.com is blocked by the proxy (403); the PDF was read with WebFetch only. WebFetch first paraphrased 22 long bullets (125-character quote limit); each was re-requested in fragments and reassembled. Final periods dropped as in gcp-ace.
- Doubts: 4.1.4 came back once as "Designing detection rules to use risk values" and twice as "that use" (kept "that use"). 4.1.5 fragment boundary "(e.g." + "Google SecOps Risk Analytics..." reassembled as "(e.g., Google SecOps ...)". A human reread of the PDF against `objectives.yaml` is advisable for the reassembled bullets (1.1.1–1.1.3, 1.1.7, 1.2.5, 2.1.1, 2.1.2, 2.3.2, 3.1.3, 3.1.5, 3.1.7, 3.2.2, 3.2.4, 4.1.5, 4.1.6, 4.1.8, 4.1.9, 4.1.10, 5.1.3, 5.1.7, 5.1.9, 5.3.1, 6.1.2).
- The guide is product-centric (SecOps, SCC, GTI), not generic Google Cloud: many objectives name SecOps features (UDM, Entity Context Graph, Content Hub, Risk Analytics, data tables, composite detections, Triage and Investigation Agent, Gemini Summary widget, transformers).

## Blueprint choices
- Question types: the page says only "multiple choice"; Google's exam tips packet (services.google.com/fh/files/misc/exam_tips_packet_external.pdf, fetched) says "Multiple choice and multiple select" -> single/multi mix of gcp-ace/gcp-pca kept (single 75–85 %, multi 15–25 %).
- pass 70/100, readiness/progression copied from gcp-ace; 10 level titles rewritten (Alert watcher … Security operations engineer).

## Course plan
- 15 chapters: `00-getting-started` + 14. 4.1 (13 objectives) split into `41-yara-l-detection-rules` (4.1.1–4.1.4, 4.1.8, 4.1.9, 4.1.12, 4.1.13) and `42-risk-scc-detectors-coverage` (4.1.5–4.1.7, 4.1.10, 4.1.11); 2.2 (3) + 2.3 (2) merged into `22-entity-context-threat-intel`. 5.3 (2 objectives) and 6.1 (3) stay alone: no other small subsection in their section (5.2 + 5.3 would be 11 > 9). Free: `00-getting-started`, `11-detection-response-tooling`.
- Course code: YARA-L, UDM search and parser (Logstash-like) code have no allowed fence -> `text` (noted in the course.yaml header).

## Names and stages (checked 2026-11-30)
- SCC tiers (service-tiers page): Standard-legacy, Standard, Premium, Enterprise **deprecated, shuts down 2027-05-21** (moved to Premium). Compliance Manager: no Preview notice; full on Premium, Security Essentials framework only on Standard. Vulnerability Assessment for Google Cloud: not supported on new Standard activations (Premium). Risk reports (Preview), DSPM (deprecated).
- SecOps release notes: Emerging Threats Center GA (2026-04-08); Health Hub Preview (2026-04-07); "Analyze feed activity with Cloud Logging" Preview (2026-08-12); dashboard advanced filtering Preview (2026-07-15); Bindplane Enterprise self-service license download Preview (2026-09-03); MANDIANT_ACTIVE_BREACH_IOC / MANDIANT_FUSION_IOC / OPEN_SOURCE_INTEL_IOC feeds deprecated for GTI_IOC (removal 2027-03-18); ATI curated rules match the GTI_IOC feed (2026-10-12). The old release-notes page says it is no longer updated (last entry 2026-11-24) and points to a new SecOps release notes page — writers should use the new one.
- Triage and Investigation Agent: docs page title "Triage Agent", body "Triage and Investigation Agent (TIN)", no launch stage shown; Case Summary integration requires Enterprise or Enterprise+ licences; not FedRAMP compliant. Verify stage before making it a correct answer (the guide names it in 3.2.6, 5.1.9, 5.2.8).
- Not verified (pages failed or showed no stage): composite detections, data tables (reference lists still documented, no deprecation seen), Content Hub page (fetch failed), Risk Analytics, MCP servers for security tools, Gemini Summary widget. Question writers must check these.
- Renames carried from gcp-ace/gcp-pca/gcp-pcse profiles, not re-fetched here: Observability Analytics, Gemini Enterprise Agent Platform, Chrome Enterprise Premium, IAM basic roles Admin/Writer/Reader, Gemini Cloud Assist (Preview).

## Documentation hosts beyond the allowed list
- **gtidocs.virustotal.com** — Google Threat Intelligence documentation (LiveHunt, Digital Threat Monitoring, URL scanning, Google Insights); docs.cloud.google.com/threat-intelligence covers only GTI alerts. Needed for 2.3.2, 5.1.8 and part of 1.1/3.2/4.2.
- **docs.bindplane.com** (Bindplane agent/collector for Windows Event logs; SecOps docs on docs.cloud.google.com also cover Bindplane) — optional.
- **attack.mitre.org** (MITRE ATT&CK, objective 4.1.11) — optional.
- Chrome Enterprise reporting lives on support.google.com (allowed).
