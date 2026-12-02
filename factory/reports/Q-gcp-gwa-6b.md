# Q-gcp-gwa-6b — QUESTIONS gcp-gwa, domain monitoring, objectives 6.2.11–6.4.6 (2026-12-01)

## Output
- 39 files in `content/gcp-gwa/questions/monitoring/gcpgwa-6b-*.yaml`, 3 per objective (6.2.11, 6.2.12, 6.2.13, 6.3.1–6.3.4, 6.4.1–6.4.6).
- Types: single 35, multi 4 (`mqt-participant-details`, `doc-key-info`, `log-gmail-web-slow`, `rel-sources`); multi stems end with "Choose two.", no scoring NOTE (multi is all_or_nothing).
- Difficulty: 12 easy, 19 medium, 8 hard (31/49/21 %). Single answer positions: a 10, b 8, c 9, d 8. Two priority questions use `shuffle: false` (P1–P4 order).
- `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-6b-`: 39 files, 0 problem(s). `npm run content:validate -- --cert gcp-gwa --prefix gcpgwa-6b-`: 0 problem(s), 0 warning(s).
- Overlap check: Docs offline admin settings (device policies, auto-enable, forbid offline) and the Devices list are already tested by 2b/5a/5b; this batch tests the user-side offline errors and Device log events history instead. No existing question on Meet safety settings, MQT, reports, storage, support or release tracks.

## Pages fetched (all used as references)
- Track meeting quality & statistics; Manage Meet settings (for admins); Turn off Meet meetings and calls for your organization
- View Apps reports on your organization; User reports: Apps usage; User reports: Accounts
- Review storage use across your organization; Set storage limits for your users
- Data retention and lag times; About the audit and investigation tool; Device log events
- Before you contact support: Gather key information; Contact Google Workspace support; Check the status of a Google Workspace service; Choose when users get new features
- support.google.com/docs/answer/6388102 (Work on Google Docs, Sheets, & Slides offline); docs.cloud.google.com/support/docs/capture-browser-trace (Capture browser trace information — Google Cloud Customer Care page, used for HAR steps; no Workspace-specific HAR page found)
- Also fetched, not cited: Manage meeting access settings for your users.

## Course discrepancies found (chapter 64/65, for the course owner)
- Chapter 64 says the Accounts report shows **last sign-in**: the current "User reports: Accounts" page says last sign-in is not a column (separate "View your users' last sign-in" page); it has Gmail IMAP/POP/Web last-used times. Paths are Reporting > **User Reports** > Accounts / Apps usage (chapter writes "Apps reports > Accounts").
- Chapter 65 says a global outage "appears on the Status Dashboard, not as an alert center alert": the status page documents a system-defined **Apps outage alert** rule (alert center and/or email); Google recommends the RSS feed as the fastest channel. Question `status-outage-alert` and `status-rss` follow the doc.
- Storage limits: the page says group-based limits need the group as a filtering group (24–48 h); not tested.

## Not verified on a fetched page / doubts
- `log-sso-test-account`: the doc says to use a non-super admin account and send a HAR for SSO issues; the reason (super admin sign-in can bypass SSO) is deliberately not stated.
- `mqt-helpdesk-role` / `case-support-privilege`: "Help Desk Admin" and "Services Admin" prebuilt role scopes from knowledge (not fetched); privilege label written "Support privilege" (page says "Support administrator privilege").
- `log-gmail-web-slow`: Browserinfo is named by the gather-information page; its Toolbox location not fetched.
- `stor-top-shared-drives` distractor c assumes shared drive content is not counted in a user's storage (not fetched).
- `dev-failed-unlock`: rests on "failed password attempts logged only after more than 5 failed unlock attempts" (Device log events page).
- `meet-service-off-join`: rests on the turn-off page (Business/Enterprise: users can still join meetings created by others; Call Creation is Education-only).
