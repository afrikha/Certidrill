# Q-gcp-gwa-3a — QUESTIONS gcp-gwa, domain governance (2026-12-01)

## Result
- 50 standalone questions in `content/gcp-gwa/questions/governance/`, prefix `gcpgwa-3a-`, 5 per objective (3.1.1–3.1.7, 3.2.1–3.2.3). English only.
- Types: single 45, multi 5 ("Choose two.", 5 options, no scoring NOTE because the blueprint scores multi all-or-nothing). Difficulty 15 / 25 / 10. Correct single positions: a 10, b 12, c 12, d 11.
- `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-3a-`: 50 files, 0 problem(s). `content:validate --cert gcp-gwa --prefix gcpgwa-3a-`: 0 problem(s), 0 warning(s).
- No existing questions in `content/gcp-gwa/questions/` (first batch), so there were no earlier stems to check for overlap.

## Pages fetched (knowledge.workspace.google.com, 2026-12-01)
How retention works; Manage retention rules and holds; Retain Drive files with Vault; Get started with holds in Google Vault; Get started with Vault search & export; Export data from Vault; Choose a location for your Vault export data; Archive former employee accounts; Vault log events; Drive log events; Create data protection rules; About DLP for Gmail; About DLP for Chat; About DLP for Drive; About custom content detectors; and create-dlp-for-drive-rules-and-custom-content-detectors, whose page title is also "About DLP for Drive" (it is cited with that title).

## Doubts
- **Course discrepancy (chapter 31)**: the chapter says Drive retention covers "Meet and Sites by default". The page "Retain Drive files with Vault" says Meet data follows Drive rules by default, but **Sites follow Sites rules** unless you change the Sites retention setting. The questions don't rely on this, but the chapter should be fixed.
- **Course discrepancy (chapter 31)**: Count is documented for **Gmail and Groups only** ("Get started with Vault search & export"). The chapter recommends Count generally. No question tests Count.
- **Drive collaborator rules** (`ret-drive-collaborator`): the setting that applies rules to "owner and all collaborators" versus "owner only" is stated in the stem. Its exact UI label was not verified.
- **Content compliance as the answer for blocking inbound mail** (`dlp-inbound-block`): the Gmail DLP page confirms that received mail can only be audited or labeled. The claim that content compliance can match SSNs (predefined content) and reject inbound mail comes from knowledge; the content compliance page was not fetched.
- **Content compliance has no "warn sender" action** (explanation of `app-group-mail` option c): this comes from knowledge.
- **Gmail custom retention rules with search terms** (`ret-gmail-terms`, `ret-two-custom-rules`): the Gmail retention page was not fetched. This is consistent with the chapter and "How retention works".
- **Vault Reports showing retention rule changes** (`aud-matter-audit-retention`): the Vault log events page says that Vault Reports lists Vault user actions and that matter audits exclude retention rule actions. The privilege Access All Logs is taken from the chapter.
- **Archived User license pricing** ("costs less than a full license"): this comes from knowledge and the chapter. The page doesn't quote prices.
- **Export location editions**: the location page lists "G Suite Business" among the supported editions, which is a legacy name. The questions use Enterprise editions only.
- The context-aware access distractor in `app-caa-download` and the Drive sharing setting for "viewers and commenters" were written from knowledge.
