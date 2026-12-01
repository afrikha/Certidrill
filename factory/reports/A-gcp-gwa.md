# A-gcp-gwa — ARCHITECT Associate Google Workspace Administrator (2026-11-30)

## Sources and exam facts
- Certification page https://cloud.google.com/learn/certification/associate-google-workspace-administrator (read 2026-11-30): 2 hours, "50-60 multiple choice questions", $125 (plus tax), English and Japanese, online or test-centre proctoring, valid 3 years, no prerequisite, recommended 6 months of Workspace Super Admin experience (Business Plus hands-on, Enterprise features known). No case study mentioned. Renewal via designated Google Skills courses/skill badges (no renewal exam guide). Not retired. The page's meta description still says "passing the beta exam"; the visible page shows no beta notice.
- Exam guide (standard): services.google.com/fh/files/misc/associate_google_workspace_administrator_exam_guide_english.pdf, no version or date printed, no statement about question format. Read through WebFetch (summarizing model, 125-character quote limit): the six truncated bullets (2.5.2, 3.1.4, 3.2.2, 3.5.1, 4.1.6, 6.2.3) were completed with a second fetch asking only for the missing tails. No curl/pdftotext copy was made.

## Counts
- 6 domains (users 20, services 23, governance 15, security 20, endpoints 10, monitoring 13 %), 26 subsections, **136 objectives**.
- 27 chapters: `00-getting-started` + 26. Splits (more than 9 objectives): 1.1 (11 → 11/12), 2.1 (10 → 21/22, thematic, not in code order), 2.2 (11 → 23/24, thematic), 6.2 (13 → 62/63). Merges: 1.2 + 1.4 (OUs and domains, 2 + 2), 3.3 + 3.5 (trust rules and classification labels, 3 + 2). Meet (2.4, 3) merged with Chat (2.5, 4), and Gemini (2.6, 4) with AppSheet/Apps Script (2.7, 2) — thematic pairing chosen over the literal rule (2.4 + 2.7 are the two small subsections of section 2, but Meet with AppSheet makes no chapter). 5.2 (3 objectives) kept alone (5.1 has 4), like gcp-ace's 2-objective chapter 25-tooling.
- `npx tsx factory/check-cert.ts gcp-gwa`: `referential OK: gcp-gwa v2026-11-30, 6 domains, 136 objectives`; 163 course problems, all expected (27 missing chapter files + 136 uncovered objectives).

## Unusual points and doubts
- **Weights sum to 101 %** as printed (~20/23/15/20/10/13). Section 2 got the range 0.22–0.23 so that shares can sum to 1; said in the blueprint header.
- **Question types**: the page says "multiple choice" only, unlike the ACE/PCA pages ("multiple choice and multiple select"). typeMix kept single/multi with multi reduced to 5–15 % (single 85–95 %). If Google confirms single-answer only, set multi to 0.
- **Bullet 6.3.3 is incomplete in the guide itself**: "Using the audit reports to check" (nothing follows on the next line or page). Kept as printed; course and question writers should read it as "audit reports" in general (overlaps 6.1.1 and 4.2.1).
- Trailing periods dropped and curly apostrophes normalized in objectives; otherwise verbatim. 6.2.3 keeps the guide's "(i.e. SPF, DKIM, DMARC compliance)".
- Bullet 2.6.3 says "Google Workspace extensions for the Gemini app"; the current admin help calls the setting "Workspace apps" (Generative AI > Gemini app > Apps). 2.2.10 says "Drive Labels"; current docs say "classification labels" (same feature as 3.5).
- **Directory Sync is in public beta** (knowledge.workspace.google.com "Get started with Directory Sync"), yet objective 1.1.6 names it: questions may test when to use it vs GCDS, stating the beta stage.
- Migration tools changed: the "new data migration service" is now presented as **Data import** (plus Advanced data import); legacy data migration service stopped starting on-premises Exchange migrations on 2025-05-31 (GWMME replaces it); Google Workspace Migrate for Exchange Online/SharePoint Online/OneDrive "will no longer be available" at the end of 2026 (migration product matrix).
- Free Chrome browser management is **Chrome Enterprise Core** (formerly Chrome Browser Cloud Management).
- Gemini Enterprise admin controls moved under Generative AI in the Admin console (Workspace Updates, April 2026).

## Documentation hosts needed beyond the allowed list
- **knowledge.workspace.google.com** — Google Workspace Admin Help now lives there; support.google.com/a/answer/... returns a 302 to it. Every Workspace reference will need this host (or use the support.google.com/a URL that redirects, if the validator only accepts allowed hosts).
- **workspaceupdates.googleblog.com** — Google Workspace Updates blog (named in objective 6.4.6; launch stages and renames).
- **www.google.com/appsstatus** — Google Workspace Status Dashboard (objectives 6.1.3, 6.4.6).
- **toolbox.googleapps.com** — Google Admin Toolbox (objective 6.2.3).
- **workspace.google.com** — editions and feature comparison pages (edition-gated features).
- support.google.com/chrome/a (Chrome Enterprise Core), support.google.com/appsheet and developers.google.com/apps-script stay inside the allowed hosts.

## Files
- content/gcp-gwa/objectives.yaml, content/gcp-gwa/blueprint.yaml, content/gcp-gwa/course/course.yaml
- factory/plans/gcp-gwa.json, factory/profiles/gcp-gwa.md (399 words)
