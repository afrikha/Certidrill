# C-gcp-gwa-3 — report

Chapters written (English only, status draft in course.yaml unchanged): `23-drive-sharing`, `24-drive-settings`, `25-calendar`, `26-meet-chat`, in `content/gcp-gwa/course/chapters/`.

Checks: `npx tsx factory/check-cert.ts gcp-gwa 23-drive-sharing 24-drive-settings 25-calendar 26-meet-chat` → 0 problems; `npm run content:validate -- --cert gcp-gwa --course --chapters ...` → 0 problem(s), 136/136 objectives covered.

## Verified on knowledge.workspace.google.com (2026-11-30/12-01)

Drive external sharing (menu path, Off removes existing access, allowlisted domains, visitor sharing, highlight external files, group overrides OU, 24 h); trust rules (editions, conversion, precedence, defaults, limits, 24/48 h, visitors); target audiences (editions, members, primary audience); shared drive creation settings (5 checkbox names), OU for new shared drives, Change organizational unit, membership limits, Business Starter limitation; admin Transfer ownership (transfer folder, trash skipped, active new owner); storage limits (Apps > Storage, OU/group, 30 GB Business Starter, propagation); Drive for desktop authorized devices (inventory, 3 h); offline access setting and device policies; template submission modes and Docs Templates privilege; classification labels (Label manager path, limits, field types, permissions, default classification, DLP precedence); Calendar sharing options (internal default vs external ceiling, 4 external levels); resource sharing levels and auto-accept rules; free/busy booking setting; Events transfer behaviour; secondary calendar dedicated owners (Workspace Updates, Nov 2025 — the post notes a March 2026 update with revised timelines, not read); Add invitations to Calendar; Meet video/safety/Gemini setting names; Chat history; external chat/spaces; Chat Invitations; content moderation; Chat apps.

## Not verified (from prior knowledge, kept because standard; reviewer please confirm)

- Exact label of the "General access default" options and the Admin console path "Directory > Target audiences" (23).
- User-initiated ownership transfer as a request the recipient accepts, and same-organization restriction (23).
- Shared drive role names (Manager, Content manager, Contributor, Commenter, Viewer) and "Prevent users from creating new shared drives" label (23).
- Setting name "Allow Google Drive for desktop in your organization" and that it is allowed by default (24).
- Shared drive storage not counting toward the user's personal limit (24).
- `@resource.calendar.google.com` resource address; per-event "change owner" for users (25).
- Meet "Service status" ON/OFF labels; Meet recordings saved in organizer's Drive; examples given for the Meet "Domain" options (26).
- Chat "History for spaces" exists as a separate setting (page says space history is configured separately; options not read).

## Doubts / deviations

- Objective 2.3.2 "booking policies": no Admin console feature for booking rules (max duration, booking window) was found in the docs; the section covers booking permissions, free/busy booking and auto-accept only.
- Chat Invitations page states default Off; the chapter avoids stating a default.
- Access checker and "Distributing content outside" option labels were left out (could not verify exact wording).
- WebFetch truncated most knowledge.workspace.google.com pages (navigation first ~100 KB); offsets were used where needed.
