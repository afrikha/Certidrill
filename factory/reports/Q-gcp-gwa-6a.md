# Q-gcp-gwa-6a — QUESTIONS gcp-gwa, domain monitoring (6.1.1–6.2.10)

## Result
- 42 files in `content/gcp-gwa/questions/monitoring/`, prefix `gcpgwa-6a-`, 3 per objective (6.1.1–6.1.4, 6.2.1–6.2.10).
- Types: single 38, multi 4 ("Choose two.", 5 options, no scoring NOTE because the blueprint scores multi all_or_nothing). Multi: 6.1.3 `status-history-json-multi`, 6.2.2 `els-older-30-days-multi`, 6.2.3 `hdr-dmarc-align-multi` (complete-solution wording), 6.2.10 `recover-gmail-limits-multi`. Answer pairs: a+d, a+c, b+e, c+d.
- Difficulty: 13 easy / 21 medium / 8 hard. Single-answer positions: a 9, b 10, c 9, d 10.
- `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-6a-` → 0 problem(s); `npm run content:validate -- --cert gcp-gwa --prefix gcpgwa-6a-` → 0 problems, 0 warnings.

## Duplicates avoided
Before writing, I grepped the stems in `content/gcp-gwa/questions/`. Several decisions were already tested, so I didn't reuse them:
- Audit logs (4b): who changed a setting, who shared a file, OAuth grants, failed sign-ins.
- Backup codes for a lost phone (4a-rec-lost-phone-backup-code).
- Resetting an admin's password (1b-pwd-reset-admin-account).
- Admin forwarding settings (2a-fwd-*) and the inbound gateway configuration (2a-spam-inbound-gateway).
- Calendar internal and external sharing configuration (2b-40 to 2b-48).
- Drive external sharing with a group override (2a-drive-external-group-override).

The 6b agent was writing into the same `monitoring/` folder during this task. Its questions `6b-audit-calendar-lag`, `6b-status-first-check`, `6b-status-rss` and `6b-status-outage-alert` tested the same decisions as three of my first drafts (Calendar log lag, check the dashboard first, RSS feed plus Apps outage alert). I replaced those three with `log-spray-pattern`, `status-not-listed` and `status-history-json-multi`.

## Sources fetched (2026-12-01)
All pages are on knowledge.workspace.google.com unless noted:
- Find messages with Email Log Search
- Email Log Search delivery status definitions
- Data retention and lag times
- Admin log events
- User log events
- Check the status of a Google Workspace service
- Google Workspace Status Dashboard (www.google.com/appsstatus/dashboard)
- Recover an account protected by 2-Step Verification
- Troubleshoot login challenges, 2-Step Verification, & sign-in issues
- Troubleshoot DMARC issues
- Let users automatically forward their own Gmail emails
- Set Google Calendar sharing options
- About Calendar Interop
- 3. Allow Exchange users to see Calendar availability data
- Add Google Calendar events to Apple Calendar (support.google.com/calendar/answer/99358)
- Get ready & install GWSMO
- Recover deleted files and folders for Drive users
- Restore a user's permanently deleted email
- Capture Google Drive for desktop logs for support
- Allow users to create shared drives
- Manage external sharing for your organization
- Turn a service on or off for Google Workspace users

Reference titles are the on-page H1, without the help-center suffix.

## Doubts (reviewer please confirm)
- `mail-tls-partner`: the TLS compliance setting is only mentioned on the ELS status page. I wrote from knowledge that it blocks delivery when TLS can't be established, and didn't fetch its own page.
- `mail-bypassed-public-domain`: the fix (approve individual addresses instead of a public domain) is standard practice. The fetched page only says "review your spam filter settings".
- `hdr-messageheader`: Messageheader showing the SPF/DKIM/DMARC results is documented. I didn't fetch the page showing "Show original" as the Gmail menu name, so the stem says "full message header" instead.
- `els-group-message-id`: the docs say to search by message ID for messages sent to a group, and that group searches don't show per-member delivery. That a message ID search does show the members is implied rather than stated.
- `acct-service-propagation`: I didn't fetch the claim that a child OU can override the parent's service status (wrong-option explanation). It is standard OU inheritance.
- `acct-login-challenge`: the stem has no 2SV enrollment. Backup codes are said not to apply because the 2SV page allows admin access to 2SV settings only when 2SV is enforced or turned on.
- `drive-external-turned-off`: "External users lose access to items previously shared" is quoted from the external sharing page. The wrong options use real setting names (warning, Highlight external files, shared drive creation).
- `drive-shared-defaults-new-only`: the fix ("update existing shared drives in the Admin console") is stated on the page. The exact control name in Manage shared drives was not visible in the fetch.
- `calsync-gwsmo-calendar-off`: the GWSMO page says users can create profiles only when Calendar is on. Drive is also listed as needed for note sync, so Drive isn't used as a distractor.
- `log-spray-pattern`: "password spraying" is an interpretation of the log pattern. Only the event names (Failed login, login success) and the IP address attribute come from the User log events page.
- Course chapter 62 lists the GWSMO "Google Calendar Connector" with `FreeBusyURL` as on-prem only. The GWSMO page only shows the registry value as an optional Exchange availability setting, so no question uses it.
- Some correct options are slightly longer than the distractors (calshare-external-ceiling, freebusy-interop-mail-contacts, recover-drive-emptied-trash). A reviewer may want to trim them.
