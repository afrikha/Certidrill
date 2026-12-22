# QZ-ensdwi-61-authentication-monitoring-troubleshooting — report

- File: `content/ensdwi/quizzes/61-authentication-monitoring-troubleshooting.yaml`, 10 questions, all `status: draft`. `check-quiz`: 0 problems, 0 warnings.
- Objectives: 6.1.1 (1, 2, 5, 7, 8, 10) and 6.2.1 (3, 4, 6, 9).
- Formats: 1-5 single, 6 multi "Choose three" (exhibit), 7 ordering, 8 dragdrop (results can be reused), 9 multi "Choose two" (exhibit), 10 single.
- All cited pages were downloaded with curl on 2026-12-22 and read as text (not with WebFetch, to avoid truncation of the long pages). Reference titles are the page titles.
- The exhibits of questions 6 and 9 are our own summary tables, not Cisco screens. No `show` output is reproduced.

## Contradictory Cisco facts avoided

- Account lockout defaults, RADIUS retransmit and timeout defaults, WAN Edge Health thresholds, whether the basic group is configurable, and the rights of a non-netadmin user in the global scope (one sentence of the RBAC by scope page says that all users of this scope have full access, another gives other users read-only access). No answer depends on them.
- "Only netadmin users can view the running configuration" (RBAC page) and "Only admin users" (Users and access page) differ. Question 9 follows the RBAC page, as the chapter does. If Cisco settles on the admin user only, option d must be reviewed.

## Points for review

- Question 3: Cisco says that write access needs both the role and the scope. That netadmin inside a custom scope stays limited to it is deduced from the regional administrator description.
- Question 4: Cisco gives the limit of 100 PDF reports without saying what happens at the 101st. The stem only says that the team cannot generate all 130.
- Question 7: the data types and the backfill period are not in chapter 61. They come from the Monitor and Maintain guide (17.x / 20.x edition). The question is solved mostly with the times given in the stem; adding one sentence on the backfill period to the chapter would help.
- Question 8: the `admin` case uses the rule of the authentication page (admin is always local without `admin-auth-order`). The bank tests this command only for Duo MFA.
- Question 10: combines three documented facts (256 events, syslog in `/var/log`, `exclude-certs` and `exclude-logs`). No single Cisco page describes the scenario. The Monitor and Maintain guide gives `/harddisk/tracelogs` as the location of the log files, the command reference and the events page give `/var/log`; the question follows the latter two. `exclude-certs` needs IOS XE Catalyst SD-WAN Release 17.15.1a or later.
- Nearest bank questions, kept different: `auth-order-requirement` (question 6 combines ports, order and privilege), `on-demand-troubleshooting` (question 7 creates the entry, it does not test its expiration), `multi-default-groups` (question 9 adds scopes and a sequence of tasks), `admin-tech-exclude-cores` (question 10 tests which evidence remains).

## Chapter points

- The corrections listed for chapter 61 in `FIX-ensdwi-bank-operations.md` are still to be made (Link Performance Report, basic role, alarms CLI release, Simulate Flows, webhook source VPN, retransmit default). Nothing in the quiz depends on them.
- Suggested addition: since Manager 20.13.1, a user can have only one role and one scope (Restrictions for configuring RBAC). The chapter does not say so.
