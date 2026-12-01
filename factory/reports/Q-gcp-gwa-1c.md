# Q-gcp-gwa-1c — QUESTIONS GCP-GWA, domain users (2026-12-01)

## Output
- 35 files `content/gcp-gwa/questions/users/gcpgwa-1c-*.yaml`, English only, `status: draft`.
- Per objective: 1.3.5, 1.4.1, 1.4.2, 1.5.1, 1.5.2, 1.5.3, 1.5.4 = 5 each.
- Types: single 31, multi 4 ("Choose two.", 5 options, no scoring NOTE because blueprint scores multi all_or_nothing). The task said 32 + 4 = 36, which is one more than the 35 questions requested; kept 35.
- Difficulty: 11 easy / 17 medium / 7 hard. Correct single positions: a 7, b 8, c 9, d 7.
- `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-1c-`: 35 files, 0 problem(s).
- No overlap with gcpgwa-1a / 1b files (other objectives; grep on Security label, alias domain, bulk upload, free/busy found none).

## Sources fetched (knowledge.workspace.google.com, support.google.com/a redirects there)
Security groups; access groups; configuration groups; add a user alias domain or secondary domain; FAQ for multiple domains; verify your domain with a TXT record; create buildings, features & Calendar resources (both parts); share room and resource calendars; allow Free/Busy Google Calendar room booking.

## Doubts
- Reference titles: two pages returned titles without the usual section segment ("Create buildings, features & Calendar resources | Google Workspace Help", "Allow Free/Busy Google Calendar room booking"); used as returned by the fetch.
- Naming: current docs say "user alias domain" (the objective says "domain aliases"); stems use "user alias domain".
- Features and CSV: the page says features can't be created by CSV upload, but the resource CSV has `#Feature` columns set to TRUE. gcpgwa-1c-feat-new-feature-bulk relies on "create the feature first, then assign it by CSV"; the docs don't state explicitly that a CSV column for a nonexistent feature is rejected.
- gcpgwa-1c-secgrp-nongoogle-member: the page says non-Google accounts can't join security groups; it does not say whether external Google Accounts can. The stem uses an address with no Google Account to stay on the documented case.
- gcpgwa-1c-secgrp-nested-membership: built on "the child group must have the same or more restrictive membership permissions"; the exact Groups setting names aren't on the page, so options describe them generically ("only owners and managers can add members", "any member of the organization can join").
- gcpgwa-1c-dom-readd-after-removal: the page says "wait up to 24 hours" after removing a domain before adding it again; it doesn't say explicitly that this also applies when the domain was removed from a different account (assumed).
- gcpgwa-1c-res-ou-data-region: resource organizational units are limited to Enterprise Plus and Assured Controls per the page; the stem states Enterprise Plus.
- gcpgwa-1c-perm-freebusy-booking: the free/busy page doesn't state explicitly that unchecking the box prevents booking; the share page says that when free/busy booking isn't allowed, at least "See all event details" is needed, which the question relies on.
- Edition for security groups isn't stated on the fetched page; stems avoid edition-gated claims except Business Plus as context in one easy question.
