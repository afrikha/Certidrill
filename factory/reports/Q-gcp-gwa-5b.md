# Q-gcp-gwa-5b — QUESTIONS gcp-gwa, domain endpoints, objectives 5.2.1–5.2.3 (2026-12-01)

## Output
- 27 files in `content/gcp-gwa/questions/endpoints/gcpgwa-5b-*.yaml`: 9 per objective (5.2.1, 5.2.2, 5.2.3).
- Types: single 23, multi 4 (task asked ~24/3; one extra multi in 5.2.2: `enroll-cloned-image`). Multi stems end with "Choose two."; no scoring NOTE (blueprint scores multi all_or_nothing).
- Difficulty: 8 easy, 14 medium, 5 hard (30/52/18 %).
- Single answer positions: a 5, b 6, c 6, d 6.
- `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-5b-`: 27 files, 0 problem(s). `npm run content:validate -- --cert gcp-gwa --prefix gcpgwa-5b-`: 0 problem(s), 0 warning(s).
- No other gcp-gwa question covered Chrome browser management before this batch (grep of `content/gcp-gwa/questions/`), so no overlap.

## Pages fetched (used as references)
- support.google.com/chrome/a/answer/9301891 — 2. Enroll cloud-managed Chrome browsers
- support.google.com/chrome/a/answer/6177431 — Allow or block apps and extensions
- support.google.com/chrome/a/answer/6306504 — Automatically install apps and extensions
- support.google.com/chrome/a/answer/9037717 — Understand Chrome policy management
- support.google.com/chrome/a/answer/9838774 — Manage Chrome updates (Chrome Enterprise Core)
- support.google.com/chrome/a/answer/2657289 — Set Chrome policies for users or browsers
- knowledge.workspace.google.com/admin/drive/set-up-offline-access-to-docs-sheets-and-slides — Set up offline access to Docs, Sheets & Slides

Note: the Chrome Enterprise help pages are still served on support.google.com/chrome/a (not moved to knowledge.workspace.google.com); reference URLs are given without `?hl=en`.

## Not verified on a fetched page (reviewer: check or trim)
- Installation policy labels "Allow install" and "Block" behaviour on an already-installed extension: the fetched pages name "Block" and "Force install" only (`ext-child-ou-override`, `ext-allowlist-plus-force`, `ext-force-finance`, `ext-group-over-ou`). "Force install + pin to browser toolbar" is not used.
- Extended stable channel purpose (longer time between major versions, still gets security fixes): the updates page only lists the channel (`upd-extended-stable`). The 8-week cadence was deliberately not stated.
- "Group settings override organizational units" is stated on the general Chrome settings page; applied to Apps & extensions installation policies in `ext-group-over-ou` (hard question rests on it).
- Exact label of the Drive and Docs offline option that hands control to device policies was not captured; the question paraphrases it ("the option that controls offline access through device policies").
- "Disallow incognito mode" as the exact option label (page says Disallow/Allow).
- `enroll-linux-file` distractor "command-line flag" is described as not the documented method (not a claim that no flag exists).

## Doubts
- `prec-machine-over-user`: relies on machine cloud > cloud user default order and on the profile being unaffiliated, both stated on the precedence page; incognito chosen because no platform policy is involved (stated in the stem).
- `enroll-unenroll-effect`: Group Policy from the "partner" is a platform policy; the page says platform and cloud user policies are unaffected by unenrollment.
