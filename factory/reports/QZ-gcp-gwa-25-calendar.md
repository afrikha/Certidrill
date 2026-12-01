# QZ-gcp-gwa-25-calendar — report

File: `content/gcp-gwa/quizzes/25-calendar.yaml` (10 questions; 7 single, 3 multi at positions 6, 8, 10). Check: 0 problem(s), 0 warning(s).

Sources fetched (2026-12-01): Share room and resource calendars; Allow Free/Busy Google Calendar room booking; Set Google Calendar sharing options; Cancel or transfer events or secondary calendars before deleting a user; Automatically add events to calendars; Workspace Updates post "Improving secondary calendar management with dedicated owners" (Nov 2025).

Doubts / unverified:
- Secondary calendar dedicated owners (q5, q6): only the Nov 2025 Workspace Updates post was fetched. It carries a 31 March 2026 note pointing to a newer post with updated timelines; the newer post was not fetched. The exact Admin console path for an admin-side ownership transfer is not verified, so q6 says "transfer ownership" without a path.
- q9 relies on the recurring-event rule (no more than 8 conflicting instances and no more than half); the page says that above either limit the whole series is declined.

Chapter / bank remarks (no edits made):
- Chapter 25 is consistent with the pages fetched. The claim "Super administrators can book every resource" is confirmed by the free/busy booking page. "A resource is not a user: it needs no license" was not verified this session.
- Bank `gcpgwa-2b-35` (20 occurrences, 3 conflicts → accepts and declines the 3 conflicting ones): consistent with the limits; the page does not state explicitly that only the conflicting instances are declined within the limits.
