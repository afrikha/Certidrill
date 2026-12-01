# Q-gcp-gwa-5a — QUESTIONS gcp-gwa, domain endpoints (5.1.1–5.1.4)

## Result
- 36 files in `content/gcp-gwa/questions/endpoints/`, prefix `gcpgwa-5a-`, 9 per objective (5.1.1, 5.1.2, 5.1.3, 5.1.4).
- Types: single 32, multi 4 (one per objective, "Choose two.", 5 options, no scoring NOTE because the blueprint scores multi all_or_nothing). Difficulty: 11 easy / 18 medium / 7 hard. Single-answer positions: a 7, b 8, c 9, d 8.
- `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-5a-` → 0 problem(s); `npm run content:validate -- --cert gcp-gwa --prefix gcpgwa-5a-` → 0 problems, 0 warnings.
- No earlier gcp-gwa questions covered mobile devices (grep on `content/gcp-gwa/questions/`), so there were no duplicates to avoid. The questions agree with course chapter `51-mobile-devices.en.md`.

## Sources fetched (2026-12-01, knowledge.workspace.google.com/admin/devices/…)
Set up basic mobile device management; Compare mobile management features; Set up advanced mobile management; Set up third-party partner integrations; Wipe corporate data from a device; Approve, block, unblock, or delete a managed device; Require admin approval for device access; Require passwords for managed mobile devices; Add company-owned devices to the inventory. Reference titles are the on-page headings, without the "| Device management | Google Workspace Help" suffix, following the convention of Q-gcp-gwa-1a.

## Doubts and choices
- **Course vs docs**: the Compare page marks **device management rules** as available with basic management too (edition-gated). The course chapter's table omits this row, and its decision table lists the rules among the needs without a level. No question depends on the level for rules: `level-rules-edition` tests only the edition. **Hijacking protection** (basic and advanced) is also missing from the course table. The course could add both rows.
- **Delete vs wipe**: per the Approve/block/delete page, deleting a basic-managed device leaves work data on it; deleting an iOS device under advanced management removes the work account and its data. `off-delete-not-wipe` uses an Android basic device for that reason.
- `off-frp-reissue`: the wrong-option explanation for Wipe Account says an account wipe also resets a company-owned Android device (documented), and that without the "Also remove factory reset device protection" option, factory reset protection can still ask for an associated account. That second part is inferred from the page's FRP notes and is not a quoted rule.
- `off-cancel-wipe` and `off-wipe-offline` say that deleting a device isn't how a pending wipe is stopped. The page documents only More > Cancel device wipe. What deletion does to a pending wipe is not documented.
- `vis-partner-super-admin`: the page says super administrator access is required to connect and enable partners. The descriptions of the Services Admin and Help Desk Admin roles in the distractor explanations are general knowledge and were not fetched this session.
- `basic-password-24h` / `basic-password-immediate`: these rely on the documented 24-hour grace period and on Context-Aware Access for immediate enforcement. The page notes that Context-Aware Access also needs a license that supports it, so both stems state Enterprise Plus or don't depend on it.
- `level-cloud-identity-free`: the stem assumes Workspace and Cloud Identity Free licenses are mixed in one organization (a common setup). The rule that advanced settings need a license that includes advanced management comes from the advanced setup page.
- The objective-level exam guide wording ("third-party mobile management solution") is covered through the BeyondCorp Alliance partner integrations page. That page lists Check Point, CrowdStrike, Jamf, Lookout, Microsoft Intune (desktop only) and Omnissa. No partner is named in the stems.
- Multi answer pairs are a+d, b+d, a+c, a+c; a reviewer may want more variety.
