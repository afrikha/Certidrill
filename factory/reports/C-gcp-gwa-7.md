# C-gcp-gwa-7 — COURSE GCP-GWA chapters 63, 64, 65 (2026-12-01)

## Files
- content/gcp-gwa/course/chapters/63-troubleshoot-drive-meet.en.md (6.2.8–6.2.13, ~2,240 words)
- content/gcp-gwa/course/chapters/64-reports.en.md (6.3.1–6.3.4, ~1,810 words)
- content/gcp-gwa/course/chapters/65-support-resources.en.md (6.4.1–6.4.6, ~1,700 words)
- `npx tsx factory/check-cert.ts gcp-gwa 63-troubleshoot-drive-meet 64-reports 65-support-resources`: 0 problems for these chapters; `content:validate --course --chapters ...`: 0 problem(s).

## Verified on knowledge.workspace.google.com / docs.cloud.google.com (2026-12-01)
- Drive restore: 25 days after trash emptied, 30-day trash, 20 days after account deletion, whole date range, user reshares, one restore at a time, Vault export only.
- Meet quality tool: path, admin.google.com/ac/meet/quality, "Admin quality dashboard access" privilege, 30-day retention (28 days visible), views and statistics.
- Meet network: latency under 100 ms / degraded at 300 ms, ping lens.meet.l.google.com; Meet safety setting names Domain, Access, Access Type, Warn for external participants; anonymous joining needs a support exception.
- Drive for desktop: Generate Diagnostic Info, diagnostic_tool paths, Logs folders, verbose logging command lines.
- Docs offline setting options, Chrome/Edge, 24-hour loss when device-policy option chosen first, not applicable to Drive for desktop/ChromeOS/mobile.
- Reports overview structure; data retention and lag times table; Storage page (Apps > Storage, up to 24 h, drive quota page ~4 h).
- HAR steps per browser and sanitizer; Contact support steps, Support privilege, P1–P4 definitions, Essentials Starter; release tracks (Rapid/Scheduled at least one week, account-wide, rollout paces).

## Written from knowledge, not fetched (reviewer please confirm)
- Over-quota effects (no Drive upload, Gmail cannot send/receive, mail bounced).
- Admin Gmail restore uses the same Restore data flow with a 25-day window (the fetched Drive page only links to the Gmail article).
- Storage limits applied to OU or group; Accounts report columns (last sign-in, 2SV, storage used).
- Devices list path (Devices > Mobile and endpoints > Devices) and examples of device log events; device actions by management level.
- Admin Toolbox tool names (Messageheader, Log Analyzer, HAR Analyzer, Check MX, Dig); Show original for headers; GCDS logs row.
- Drive for desktop admin setting location (Drive and Docs > Google Drive for desktop) and authorized-devices option.
- Shared drive sharing governed by the shared drive's settings and its OU; shared drive role names.
- Meet ports (UDP 19302–19309) deliberately left out (not verified).

## Doubts
- 6.3.3 "Using the audit reports to check" is truncated in the guide; treated as audit logs in general (section audit-logs), overlapping 6.1.1/4.2.1.
- Release-track page says the track cannot be set on a child OU or group; older docs allowed "Scheduled release with Rapid for selected users". Followed the current page.
- "Known issues" pages: described generically (Administrator Help Center), no specific URL verified.
