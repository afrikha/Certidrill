# Q-gcp-gwa-2b — QUESTIONS gcp-gwa, domain services, prefix gcpgwa-2b- (2026-12-01)

## Result
- 48 files in `content/gcp-gwa/questions/services/` (`gcpgwa-2b-01` … `gcpgwa-2b-48`), English only, `status: draft`.
- Per objective: 2.2.3 ×4, 2.2.4 ×4, 2.2.5 ×4, 2.2.6–2.2.11 ×3 each, 2.3.1–2.3.6 ×3 each.
- Types: single 43, multi 5 ("Choose two.", 5 options, no scoring NOTE since multi is all-or-nothing). Difficulty: 15 easy / 23 medium / 10 hard.
- `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-2b-` → 48 files, 0 problem(s); `npm run content:validate -- --cert gcp-gwa --prefix gcpgwa-2b-` → 0 problem(s), 0 warning(s).
- No earlier gcp-gwa questions existed (folder was absent), so no stem overlap was possible. Calendar resource questions (2.3.1/2.3.2) were written to agree with course chapter 15 (objectives 1.5.x) and test other decisions where possible (who can edit bookings, Browse resources, inherited secondary-calendar default, recurring-conflict thresholds).

## Pages fetched (knowledge.workspace.google.com unless noted, 2026-12-01)
Manage external sharing for your organization; Create and manage trust rules for Drive sharing; About target audiences; Turn custom Drive templates on or off for users; Allow users to create shared drives; Manage shared drives as an admin; Set storage limits for your users; Set up Drive for desktop for your organization; Transfer Drive files to a new owner as an admin; Get started as a classification labels admin; Create classification labels for your organization; Set up offline access to Docs, Sheets & Slides; Share room and resource calendars; Set Google Calendar sharing options; Allow external invitations in Google Calendar events; Share your calendar (support.google.com/calendar/answer/37082).
The help pages carry ~100k characters of navigation, so WebFetch summaries were partial for several of them (external sharing options, calendar internal/secondary sections).

## Doubts and points written from knowledge
- **2.2.3 external sharing page**: the sections after "Turn on or off external sharing" (access checker, distributing content outside, visitor-sharing label, receiving files) could not be read; questions use only the verified parts (Off removes outsiders' access to previously shared items; allowlist applies all trusted domains, no per-OU choice of domains; group overrides OU; Highlight external files indicator).
- **Trust rules**: verified that Drive sharing settings are deactivated when trust rules are on, and editions (Frontline Plus, Enterprise Standard/Plus, Education Standard/Plus, Enterprise Essentials Plus). q02 relies on this.
- **Target audiences (q08)**: the page lists users and groups (incl. dynamic groups) as members; that OUs can't be members is inferred (OUs not mentioned). Dynamic groups assumed available in Enterprise Plus (not re-fetched). An older search snippet titled the page "(beta)"; the current page shows no beta label.
- **Shared drives (q14)**: "Contributors can't manage members" is from knowledge; the access-level table was not in the fetched part.
- **Drive for desktop (q20, q30)**: "authorized devices" option assumed to rely on endpoint management device approval (page doesn't name the prerequisite). q30 relies on the verified statement that the Docs offline setting doesn't apply to Drive for desktop; the effect of turning Drive for desktop off on already-synced files is not claimed.
- **Offline (q29)**: option labels "Allowed domains" / "Auto enabled domains" policies verified; the exact console label of the device-policy option is not quoted.
- **Classification labels (q25)**: privilege named both "Manage Labels" and "Manage Classification Labels" on two pages; not used in options. Menu path Security > Access and data control > Label manager verified.
- **Calendar secondary calendars (q45)**: external sharing for secondary calendars is set in Calendar general settings for the whole organization (from a partial summary: "same options as primary, not per OU"); an internal default for secondary calendars is inferred from the resource page ("inherits the default sharing option for secondary calendars").
- **Calendar user permission labels (q37)**: the user help page now lists "See only free/busy (hide details)", "See event details", "Make changes (see private events as free/busy)", "Make changes and see event details", "Make changes and manage sharing"; resource pages still use "See all event details" / "Make changes to events". Questions use each page's own labels; the private-events level was not used.
- **Gmail delegation (q39)**: "Gmail delegation covers mail only, Calendar is shared separately" is from knowledge, not from a fetched page.
- **Resource approval (q36)**: approval workflow (Automatically add all invitations + approver with Make changes and manage sharing) follows chapter 15; the dedicated "Approve or deny Calendar room & resource bookings" page was not fetched (redirect), the two auto-accept labels were verified on "Share room and resource calendars".
- **External calendar levels (q48)**: meaning of "Share all information, and allow managing of calendars" (outsiders may manage sharing) is from knowledge; the four labels were verified.
- Objective 2.3.7 was not in this task.
