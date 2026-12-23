# Q-clhct-3b — 62 questions, CLHCT domain `management` (2026-12-23)

Files: `content/clhct/questions/management/clhct-3b-*.yaml`. English only, all draft.

| Objective | Questions | Subjects |
|---|---|---|
| 3.2.4 Translation patterns | 14 | `tp-` |
| 3.2.5 Trunks and route groups | 17 | `tk-` (11), `rg-` (6) |
| 3.2.6 Dial plans | 17 | `dp-` |
| 3.2.7 Call permissions | 14 | `pm-` |

- Types: single 46, multi 10, dragdrop 4, ordering 2. Difficulty: easy 15, medium 33, hard 14. Exhibits: 35, all of 15 lines or fewer.
- Positions of the right answer (single): a 9, b 12, c 12, d 13. The right answer is the longest option (ties included) in 9 of 46.
- Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-3b-` → `62 files, 0 problem(s)`.
- Pattern matches and expansion counts were recomputed with a script (patterns converted to regular expressions), not in Control Hub.
- Compared with `clcor-5a-`, `clcor-5c-`, `clhct-1b-`, `clhct-1c-` and `clhct-3a-`. Two drafts were replaced because `clhct-3a-` had the same decision (reason `MaxConcurrentTerminatingAlertingRequestsExceeded`, elements shown by Verify Call Routing). Gateway configuration of the trunks (keepalive, Contact, SRV prefix, NAT) is left to `clhct-1b-` and `clhct-1c-`.
- To compare in the review: `tk-online-but-no-pstn` with `clhct-3a-ts-route-good-calls-fail` (same method, other evidence and other answer).

## Sources read (2026-12-23)

- help.webex.com, with `curl`, all answered 200. Used as references: `n0xb944`, `nib9o6h`, `nt2lz3d`, `q94e8c`, `frj1efb`, `nmug598`, `t9xctu`, `b2exve`. Background only: `pxtu15`, `jr1i3r`.
- Cisco Preferred Architecture for Webex Calling, August 2025 (PDF on `www.cisco.com`): one WebFetch, alone in its message. The tool couldn't read the PDF, so its text was extracted with `pdftotext` from the copy that the tool saved outside the repository.

## Doubts

1. **Only in the Preferred Architecture**: responses that move a call to another trunk (404, 480 after 18x, 503, timeout), restart of the search after the national plan, dial plan compared without conversion, type Internal for dial plan and unknown extension calls, main number of a trunk location. The help pages don't contradict it.
2. **`dp-pattern-without-plus`** and **`dp-order-nine-plus-national`**: the path of the string is worked out from the architecture's rules. The complete dialed string is in the stem, and the two forms of the pattern give a clear result.
3. **`rg-silence-before-ringing`**: the architecture gives the timeout and the new attempt. The silence heard by the user is the symptom given in the stem, not a documented one.
4. **`tk-impaired-after-firewall-change`**: built from the definition of Impaired. Cisco publishes no list of its causes. The three other events cut every connection.
5. **`pm-callers-cut-without-message`**: the page says that a blocked caller hears no announcement, and that `CallRejected` can come from incoming permissions. The stem excludes intercept, block list and rejection services.
6. **`pm-hunt-group-to-foreign-mobile`**: `nt2lz3d` says that the defaults of a location also apply to its features. It gives no example with a forwarded hunt group.
7. **`pm-location-code-refused`**: from the two options that `q94e8c` describes for digit patterns and authorization codes together.
8. Left out: location pattern against a more precise organization pattern, certificate key usage, class of the calls that arrive on a trunk (5.2.1), limits, legacy sentence of `nt2lz3d` on the Cisco calling plan, call history reason of a refused outgoing call.
9. Exhibits are summaries written for the questions, not copies of Control Hub screens.

## Access and rules

No refusal, no instruction addressed to an AI on the pages read. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

`33-translation-patterns-dial-plans`
- To correct, section `key-points`: "Different values of **Dialed digits** and **Called number** reveal a translation." This isn't always true: the report also shows different values for a dialed extension (`77002` and `+442030577002`) and records the outside access code. Proposal: "Identical values mean that no translation had an effect. If they differ, confirm with **Verify Call Routing**." Source: https://help.webex.com/en-us/article/nmug598
- Section `translation-effects`, row "An emergency call or a call-center callback isn't translated": add a few feature access codes that connect to an existing call, such as Call Retrieve (`*88`). Source: https://help.webex.com/en-us/article/nib9o6h
- Same section, optional: in the CSV file of the patterns, an empty cell means no change; a pattern is deleted in the list. Same source.
- Section `translation-selection`, optional: `!` can win over a pattern with `X` or a range if it counts fewer expansions, unlike in a dial plan, where `X` is preferred. Sources: https://help.webex.com/en-us/article/nib9o6h and the Preferred Architecture.

`34-trunks-route-groups-permissions`
- Section `permission-order`: add that the permissions of a location also apply to its features, that a digit pattern has its own option for transfers and forwards, and that **Reset All** blocks International again. Source: https://help.webex.com/en-us/article/nt2lz3d
- Section `permission-case`: the choice between **Location and custom settings** and **Custom settings only** also exists for the authorization codes. Source: https://help.webex.com/en-us/article/q94e8c
- Section `route-group`: a gateway that doesn't answer delays every call until the SIP timeout, whereas a 5xx response moves it at once. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
