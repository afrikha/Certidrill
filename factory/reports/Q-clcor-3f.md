# Q-clcor-3f — questions 3.6.3, 3.7.1 and 3.7.2 (2026-12-23)

55 questions in `content/clcor/questions/callcontrol/`: 3.6.3 = 17 (`clcor-3f-uc-*`), 3.7.1 = 23 (`clcor-3f-ldap-*`), 3.7.2 = 15 (`clcor-3f-rbac-*`). Types: single 40, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 29 medium, 13 hard. 17 exhibits. Right answers of the singles: a 10, b 12, c 9, d 9. The right answer is the longest option in 10 singles of 40.

Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-3f-` → `0 problem(s)`. The masks, the restriction table, the wildcard rule and the ranks were replayed with a short script; the LDAP filters and the import exhibit were checked by hand. Nothing was run on a real system: the exhibits are constructed.

## Doubts

- **Old sources for some Unity Connection settings.** No release 15 page read describes these fields, so they rest on older or release-independent pages that still open:
  - Interface Reference Guide 10.x: locked keys, prepended digits (longer number first, then the dialed one), busy extension choices, wildcards of the equals operator (`uc-keys-safe-to-lock`, `uc-prepend-digits`, `uc-supervise-ask-to-hold`, `uc-direct-rule-too-wide`, `uc-forwarded-table-trace`).
  - System Administration Guide 1.x: order and wildcards of restriction tables (`uc-restriction-table-order`).
- **Design guide 12.x** (Preferred Architecture) is the source for: one authentication configuration per cluster, separate filters, global catalog for slow sign-ins, local end users beside synchronized ones. The release 15 guide doesn't contradict it, but doesn't say it.
- **User rank wording.** The guide says "same or higher than the minimum user rank", but its example (rank 4 joins groups 4 to 10) is clear. The questions follow the example.
- **Sign-in role of a custom group.** The role table says that Standard CCM Admin Users grants the sign-in right, but the help desk example of the same page doesn't add it. In `rbac-sign-in-role`, the stem states that the custom role doesn't include this right.
- **Not asked**: sign-in of end users when the directory is unreachable; local end user passwords while LDAP authentication is on; whether the authentication search base must cover all agreements; what happens to an imported user whom a changed filter excludes; whether future users receive a template edited after the first import.

## Chapter to complete / correct

- **310, `sync-or-authentication`** (addition, settles a doubt of C-clcor-7): a local end user is always checked in the Unified CM database, and a cluster has a single LDAP authentication configuration ("a single authentication agreement is defined for the entire cluster", "Locally configured users are always authenticated against the local database"). Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/control.html
- **310, `configure-sync`** (additions): several agreements with the same search base need filters that don't overlap (same source). Also LDAP Search (UDS sends client searches to the corporate directory), the unique or empty mail field, and the directory URI. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_011011.html
- **310, `rbac-model`** (to complete): "Without step 3, the group has members but gives no right." The worked case doesn't mention the sign-in role Standard CCM Admin Users. Other additions: one application per role, advanced role configuration (own permissions), accounts disabled after a number of unused days, groups for CTI applications. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/adminGd/cucm_b_administration-guide-15/cucm_b_test-adminguide_chapter_010.html
- **39, `caller-input`** (additions): prepended digits; choices when the extension is busy, only with a supervised transfer. Source: https://www.cisco.com/en/US/docs/voice_ip_comm/connection/10x/gui_reference/guide/10xcucgrg060.html

## Access and rules

- WebFetch returns extracts, not full pages: check the wording before quoting.
- **Two slips on `www.cisco.com`**: one WebFetch (LDAP chapter, second reading) left with a WebSearch in the same message, and one (Preferred Architecture) with a shell `mkdir`. The other fetches of that site were alone. No curl.
- No refusal. The design guides SRND 11 and 9.x (`directry.html`) open on a landing page only: not cited.
- No instruction addressed to an AI was seen in the extracts. No git, no sub-agent, no page saved.
