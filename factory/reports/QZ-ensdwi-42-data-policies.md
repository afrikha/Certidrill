# QZ-ensdwi-42-data-policies — report

`content/ensdwi/quizzes/42-data-policies.yaml`: 10 questions, all `draft`, English only, all on objective 4.2.1. `check-quiz`: 0 problem(s), 0 warning(s).

- Types: 6 single (q1–q5, q9), 2 multi (q6, q10), 1 ordering (q7), 1 dragdrop (q8). Difficulty 1, 1, 2, 2, 2, then 3.

## Sources (WebFetch, 2026-12-22)

- Policies Configuration Guide, Release 26.x and Later: Configure centralized policies, Centralized policies configuration examples, Controller policy operation, Policy status and health monitoring, Localized policies, Configure localized policy using classic policies, Configure localized policy for IPv4 using the CLI.
- Qualified Command Reference, Policy Commands. SD-WAN Command Reference, Configuration Commands (first part only).
- WebFetch returns short quotes and summaries, and it cuts the long pages. Page titles are copied from the mock-exam references corrected by FIX-ensdwi-bank-policies.

## Doubts

- q8 and q9 exhibits follow the `allow-remote-scp` example of the localized policy page. WebFetch showed the `access-list ... in` line before the `exit` of `tunnel-interface`; the quiz puts it after, under the interface, as chapter 42 and `ensdwi-4a-dp-implicit-acl-default` do. To check on the page itself. The answers do not depend on it.
- q6 and q10 show the policies as tables, because the `show sdwan policy from-vsmart` section of the Troubleshooting Commands page could not be read (WebFetch does not return it).
- q10 combines documented rules (direction `all`, first match, default drop). No Cisco page shows this exact pair of policies. It assumes that a data policy evaluates requests and replies independently, as `ensdwi-4a-dp-direction-default-all` does.
- q9: Cisco states that an explicit ACL can block the return traffic of a NAT connection. The guest scenario is ours.
- q3: three messages follow from "the first time a packet header is logged and then every 5 minutes"; the stem excludes the global log rate limit.
- Avoided: default direction of a data policy, TLOC-list preference order, `set preference` ranges, NAT fallback, overlapping site lists, default of `exceed`, mirroring.

## Chapter 42 points to check

- **Mirroring.** The SD-WAN Command Reference, `action` command history, says for Release 26.2.1 "Removed obsolete mirror option." The 26.x localized policy pages still describe mirroring. The chapter teaches it (types table, localized ACL section). No question uses it.
- **Policer table, "`exceed drop` ... (the default)".** The Qualified Command Reference gives "None" as the default of `exceed` and says that rate, burst and exceed must all be defined, otherwise the commit is aborted. The chapter should say this instead. This settles the point left unconfirmed by FIX-ensdwi-bank-policies.
- "`all` (the default when no direction is given)" and "the TLOC with the highest preference is used": already reported by FIX-ensdwi-bank-policies, still in the chapter.
- Possible addition: the 26.x guide says that Redirect DNS and SIG cannot be configured at the same time.

No error found in the mock-exam questions of 4.2.1.
