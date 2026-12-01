# C-gcp-gwa-2 — COURSE gcp-gwa, chapters 14, 15, 21, 22 (2026-11-30)

## Files
- content/gcp-gwa/course/chapters/14-groups.en.md (1.3.1–1.3.5)
- content/gcp-gwa/course/chapters/15-buildings-resources.en.md (1.5.1–1.5.4)
- content/gcp-gwa/course/chapters/21-gmail-routing-compliance.en.md (2.1.1, 2.1.2, 2.1.3, 2.1.5, 2.1.10)
- content/gcp-gwa/course/chapters/22-gmail-security-access.en.md (2.1.4, 2.1.6, 2.1.7, 2.1.8, 2.1.9)

## Checks
- `npx tsx factory/check-cert.ts gcp-gwa 14-groups 15-buildings-resources 21-gmail-routing-compliance 22-gmail-security-access`: referential OK, 0 problems in these chapters (45 in other chapters, not mine).
- `npm run content:validate -- --cert gcp-gwa --course --chapters ...`: 0 problem(s).
- Length (wc, markup and code included): 2,261 / 1,793 / 2,332 / 2,474. Chapter 22 is probably slightly above the 2,200-word prose target (five objectives, dense tables).

## Verified on knowledge.workspace.google.com (WebFetch, 2026-11-30)
Dynamic groups (editions, 10,000-char query, users only, no nesting, no manual members, not a SCIM scope, guest users), CEL query examples, security groups (label permanent, membership rules, scoped Groups roles), buildings/features/resources (CSV columns, Resource Id rule, limits 10,000/10,000/100, features not by CSV, up to 24 h), resource calendar sharing levels and auto-accept (8 conflicts / half rule), approval workflow, MX (`smtp.google.com` priority 1, legacy aspmx supported, 72 h, Activate Gmail), Gmail settings limits (address lists, 100 "also deliver to", 5,000 address map entries, 201 quarantines), quarantine facts (30 days, reviewers group, Access Admin Quarantine, drop vs default reject), footer (10,000 chars, no HTML, internal option, CSE unsupported), attachment compliance conditions, receiving limits, DKIM steps, mail delegation (1,000 delegates, ~40 concurrent, groups option), automatic forwarding (on by default, internal-only option), POP/IMAP (OAuth clients, less secure apps ended 2025-05-01), Data import (sources, per-import limits, delta), allowlists.

## Doubts / not verified (written from knowledge, check at review)
- Receiving limits page (as summarized) gives inbound 50 MB "Enterprise Standard" and 70 MB "Enterprise Plus"; the 70 MB figure is unusual. Written as "50 MB (the page lists 70 MB for Enterprise Plus)". Re-check.
- The settings-limits page also mentioned "up to 150 MB inbound to @google.com addresses": ignored (not about customer domains).
- Collaborative Inbox enablement path (Group settings > Enable additional Google Groups features) and permission names (assign, take, mark complete/duplicate/no action needed) not fetched.
- "Send mail as" the group address for Collaborative Inbox replies: not fetched.
- Groups for Business organization settings wording (who can create groups, external members, incoming email from outside) and access type presets (Public, Team, Announcement-only, Restricted): from knowledge.
- Group-based settings priority order between groups: from knowledge.
- Routing building blocks (split delivery via unrecognized/catch-all route, dual delivery via Add more recipients, outbound gateway, SMTP relay) and the content compliance "Modify message" option list and advanced match locations/match types: not fetched (page truncated). Precedence between reject/quarantine/modify deliberately not stated (unverified).
- Content compliance message-type labels: page summary said "internal outbound / internal inbound"; course uses console labels "Internal - sending / Internal - receiving" from memory.
- Spam settings details (aggressive filtering, put spam in admin quarantine, inbound gateway option names, approved senders "require authentication"), Safety settings list, enhanced pre-delivery scanning: from knowledge; inbound gateway page not fetched.
- Executable file blocking: verified that executables are rejected; admins unable to allow them and examples (.exe/.bat/.js, inside archives) from knowledge.
- SPF/DMARC record syntax and ramp (p=none, quarantine with pct, reject): standard knowledge, not fetched from Google.
- GWMME for on-premises Exchange and legacy service cut-off date taken from the exam profile, not re-fetched. Advanced data import scope from a link description only.
- Delegate capabilities "can't change password/settings, can't chat" from Gmail user help knowledge; autocomplete limitation verified.
- Resource CSV example values ("Conference room", "Other") are illustrative: the exact enum spelling accepted by the bulk upload was not verified.
- Booking permissions: no Admin console booking-permission panel was verified; course describes Calendar sharing as the mechanism (verified).
