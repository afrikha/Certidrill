# QZ-sise-32-guest-access — end-of-chapter quiz, SISE chapter 32 (Guest access services), English only

Date: 2026-12-15. File: `content/sise/quizzes/32-guest-access.yaml`, 10 questions `sise-qz-32-01` to `-10`, all objective 3.2.1, all `status: draft`, `{ en }` only, written for Cisco ISE 3.5.

| Pos. | Type | Diff. | Decision tested |
| --- | --- | --- | --- |
| 1 | single | 1 | Default guest type intended for long access (Contractor) |
| 2 | single | 1 | Traceability to a person needs a credentialed portal (Self-Registered), not Hotspot + access code or Remember Me |
| 3 | single | 2 | New guest type missing in the Sponsor portal: add the sponsor group to the guest type's Sponsor Groups |
| 4 | single | 2 | Mac_equals operator for Calling-Station-ID conditions |
| 5 | single | 2 | Contractor rule: Guest_Flow + user identity group GuestType_Contractor |
| 6 | multi (2) | 3 | From sponsor-specified date + Maximum account duration (enforced in the Sponsor portal) |
| 7 | single | 3 | Allow guest to bypass the Guest portal skips Awaiting first login and the AUP |
| 8 | single | 3 | CWA portal login is checked by the portal's Authentication method sequence, not the MAB rule (LDAP users) |
| 9 | multi (2) | 3 | Two faults: specific rule below Guest_Flow (first match) and self-registration portal assigning the wrong guest type |
| 10 | dragdrop | 3 | Which rule each request matches: first MAB, post-CoA contractor/visitor, next-day reconnection of a registered device |

Check: `npx tsx factory/check-quiz.ts sise 32-guest-access` → 0 problem(s), 0 warning(s) (run twice, after the candidate reread).

## Sources (fetched)

ISE 3.5 Administrator Guide chapters Guest and Secure WiFi, Segmentation, Asset Visibility (default user identity groups GuestType_Contractor/Daily/Weekly), Maintain and Monitor (read, not cited). Pages were read in full with curl and text conversion, and the key sentences were confirmed with WebFetch (the guest page is too long for one WebFetch pass).

## Mock-exam overlap avoided

All 34 sise-3a questions on 3.2.1 were read, plus the sise-3b (3.3.1) and the related sise-3a 3.1.1 ones (DRW flow order, CoA missing, MAB user not found, LWA sequence stores). Not reused: Hotspot Guest_Flow/CoA type, access code reappearance, periodic AUP, guest type endpoint group, maximum devices, simultaneous logins, Session-Timeout, purge, Remember Me as a setting, employee inherit field, portal choice matching, self-registration settings. Q8 is the CWA counterpart of sise-3a-lwa-sequence-stores (LWA: the authentication rule's sequence must match; CWA: the portal's sequence decides), a different decision with a different answer. Q9 option d reuses the Q3 fact as a distractor on purpose.

## Doubts and unverified points

1. **Guest type changes on existing accounts**: the 3.5 guide says both that changes apply to existing accounts and that "Account duration starts" changes do not, and that maximum devices "only affects newly created Guest accounts" (also logged by Q-sise-3a). No question depends on it; Q6 creates new accounts only.
2. **Employee inherit field**: its GUI name says "inherit login options and dynamic endpoint group assignment", while the text says no attribute other than the endpoint group is inherited. Not used as a correct answer (Q8 and Q9 distractor explanations only say it does not add an identity store / is for employees).
3. **Guest_Flow on later sessions** (Q10, t4): the guide does not say in so many words that a reconnection without portal login carries no guest flow; it follows from the CWA flow description (UseCase set for the reauthentication after the portal CoA) and the Remember Me passage (a returning device in the endpoint group does not log in again).
4. **User identity group after the guest CoA** (Q5, Q9, Q10): rules combining Guest_Flow with User Identity Groups:GuestType_Contractor rest on "the guest type defines the user identity group" and the default group names on the Asset Visibility page; the condition string follows the guide's `IdentityGroup Name Equals Endpoint Identity Groups:...` form with the user group prefix.
5. **Exhibits** are GUI summaries (guest type settings, rules, portal settings), not command output; "Daily (default)" / "Contractor (default)" follow the naming used in the bank.
6. **Chapter 32**: no error found. Its sentence "Employees using this portal as guests inherit login options from" shortens the 3.5 field name ("... and dynamic endpoint group assignment from"); harmless.
