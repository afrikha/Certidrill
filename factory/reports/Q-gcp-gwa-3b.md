# Q-gcp-gwa-3b — report

44 questions in `content/gcp-gwa/questions/governance/`, prefix `gcpgwa-3b-` (single 40, multi 4; difficulty 13 / 22 / 9). `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-3b-` → 44 files, 0 problem(s).

Sources fetched (2026-12-01): trust rules page, About DLP for Chat / Gmail / Drive, Create data protection rules, Allow or block Google Takeout, Export all your organization's data, Choose a geographic location for your data, Privacy compliance and records, Get started as a classification labels admin, Apply Default classification labels. The HIPAA compliance page (support.google.com/a/answer/3407054) returned no body, so no question relies on BAA service coverage.

## Doubts and deviations

1. **Course chapter 33 contradictions (for the course owner).** Two rule designs in `33-trust-rules-classification.en.md` conflict with "Block wins": "M&A ethical wall = Block scope M&A, condition organization, plus an Allow M&A to M&A" (the Block also matches M&A members, so the Allow can't help), and "Contractors receive only from the Project team = Block receiving from organization + Allow from Project" (same issue). The questions use designs based on scope exclusions instead (`gcpgwa-3b-trust-ethical-wall`). Also "Deactivate the default internal rule for Research": default rules can't be edited or scoped, only deactivated for everyone.
2. **Course chapter 34 edition lists slightly off** vs the fetched data regions page: data regions also include Frontline Starter/Standard/Plus; per-OU/group policies also include Frontline Plus; data processing in region is Frontline Plus, Enterprise Plus, Enterprise Essentials Plus. Questions follow the fetched page.
3. **Trust rule receiving semantics** (`ethical-wall`, `block-receiving`, `two-way-ous`): rely on "scope = recipients, conditions = senders" for the Receiving trigger, as the trust rules page states; the page has no worked example of the exclusion-based wall.
4. **DLP custom messages**: the docs confirm custom text for Gmail Block/Warn/Quarantine and Chat Block/Warn; no Drive custom message is documented, so none of the questions uses one. No character limit is documented; none is tested.
5. **Mixed editions** (`regions-unlicensed-contractors`): assumes Business Starter licenses can coexist with Enterprise Plus in one organization; the tested fact (unsupported-edition users aren't covered) is from the docs.
6. Replaced a planned Gmail Quarantine question because `gcpgwa-3a-dlp-quarantine-outbound` already tests that decision.
