# Q-gcp-gwa-1b — QUESTIONS gcp-gwa, domain users (2026-12-01)

## Output
- 45 files in `content/gcp-gwa/questions/users/`, prefix `gcpgwa-1b-`: 5 each for 1.1.9, 1.1.10, 1.1.11, 1.2.1, 1.2.2, 1.3.1, 1.3.2, 1.3.3, 1.3.4.
- Types: single 40, multi 5 ("Choose two.", 5 options, no scoring NOTE because the blueprint scores multi all_or_nothing). Difficulty: 14 easy / 21 medium / 10 hard (31/47/22 %). Correct single positions: a 10, b 10, c 9, d 11.
- English only. `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-1b-` → 45 files, 0 problem(s); `npm run content:validate -- --cert gcp-gwa --prefix gcpgwa-1b-` → 0 problem(s), 0 warning(s).
- No existing gcp-gwa questions and no gcp-gwa course chapters existed at the time of writing, so there was nothing to de-duplicate against or align with.

## Sources fetched (all references point to these)
Transfer Drive files to a new owner; Delete or remove a user from your organization; About automatic licensing for organizational units; Assign, remove, and reassign licenses; Archive former employee accounts (fetched, used for facts but not cited); Enforce and monitor password requirements for users; Reset a user's password; Set up password recovery for users; How the organizational structure works; Add an organizational unit; Move, rename, or delete an organizational unit; Create a group in your organization; Set organization-wide policies for using groups; Make a group a Collaborative Inbox (support.google.com/a/users); Add features and manage conversations in Google Groups; Manage membership automatically with dynamic groups.
URLs are knowledge.workspace.google.com (support.google.com/a/answer/... redirects there), except two support.google.com URLs: 1247799 (fetch returned the content directly) and /a/users/answer/10375787.

## Doubts
- **Reference titles**: the WebFetch summaries gave plain titles; "Reset a user's password" and "Create a group in your organization" were derived from the URL slug and page content, not read as a title string. Knowledge-site titles may carry a " | ... | Google Workspace Help" suffix; plain titles used everywhere.
- **Dynamic groups nesting**: the help page says a dynamic group can't be a member of another group and only users can be members. Not tested directly as a correct answer (only as an explanation in `grp-nested-all-staff` option a, which relies on "a group can't be a condition").
- **Custom attributes in membership queries** (`dyn-facts`, option b correct): confirmed only by a search-result snippet of "Create membership queries for dynamic groups", not by a full fetch.
- **Moving users into an OU with an automatic-licensing override** (`lic-move-ou-override`, hard): based on the statement that a same-service license is revoked and replaced while other-service licenses are kept; assumes Business Starter and Business Standard count as the same service (Google Workspace), which the page implies (conflicting licenses) but doesn't spell out with this example.
- **Password monitoring** (`pwd-monitor-strength`): answer is Reporting > User Reports > Accounts per the help page; the page doesn't say whether the Users list also shows strength, so the Users option is framed as the per-user Security panel.
- **Recently deleted users blocking OU deletion** (`ou-delete-recently-deleted-users`): the page states the rule; the purge delay it gives (up to 30 days for users) was left out of the question.
- **Drive setting for migrating to shared drives** (distractor in `transfer-block-new-content`): named generically; exact console label not verified.
- **Groups for Business per OU** (`ci-groups-for-business-off`): assumes the service can be turned on for an OU like other services; not verified on a fetched page.
