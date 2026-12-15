# QZ-sise-71-aaa-tacacs-device-admin: end-of-chapter quiz, SISE chapter 71

Date: 2026-12-15. File: `content/sise/quizzes/71-aaa-tacacs-device-admin.yaml`. It has 10 questions, `sise-qz-71-01` to `-10`, English only, all `status: draft`, written for Cisco ISE 3.5.

| Pos. | Objective | Type | Diff. | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 7.1.1 | single | 1 | RADIUS puts the authorization in the Access-Accept; TACACS+ has a separate authorization exchange |
| 2 | 7.2.1 | single | 1 | No Device Administration work center: install the Device Administration license |
| 3 | 7.1.1 | single | 2 | PASS_REPL: the client applies the reply arguments instead of its own (RFC 8907) |
| 4 | 7.2.1 | single | 2 | One command set that allows everything except `reload`/`debug`: check box plus Deny lines |
| 5 | 7.2.1 | single | 2 | Help desk commands missing from TACACS Command Accounting: add `aaa accounting commands 1` |
| 6 | 7.2.1 | dragdrop | 3 | Shell settings: Idle Time, Timeout, Auto Command, Maximum Privilege |
| 7 | 7.2.1 | single | 3 | `enable` (level 15) is refused above Maximum Privilege 7; `enable 7` with the internal enable password works |
| 8 | 7.2.1 | multi (2 of 5) | 3 | Named exec and commands lists not applied to the VTY lines |
| 9 | 7.1.1 | ordering (5 of 7) | 3 | TACACS+ exchanges of one SSH session: authentication, EXEC authorization, accounting START, command authorization, accounting STOP |
| 10 | 7.2.1 | dragdrop | 3 | Two command sets, five commands: Deny Always, first match per set, Permit beats a plain Deny, argument matching |

Check: `npx tsx factory/check-quiz.ts sise 71-aaa-tacacs-device-admin` gives 0 problems and 0 warnings, both before and after the candidate reread.

## Sources fetched (2026-12-15)

- ISE 3.5 Administrator Guide, Device Administration (`b_ISE_admin_device_admin.html`): license and work center, deployment options, shared secret, command set processing, wildcards and arguments, TACACS profile Shell options, enable password, Live Logs, reports.
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: Configuring TACACS+, Configuring Authorization, Configuring Accounting, Controlling Switch Access with Passwords and Privilege Levels.
- Tech notes 13838 (Compare TACACS+ and RADIUS) and 200208 (ISE TACACS+ command authorization; named method lists applied under `line vty`, command sets with an empty Argument).
- RFC 8907 (rfc-editor.org): PASS_ADD/PASS_REPL, `timeout`, `idletime`, `autocmd`, `noescape`, `acl`, accounting order.

## Overlap with the mock exam

I read all 68 sise-7a/7b questions first. No quiz question repeats a bank decision with the same answer. Close neighbours that test different decisions:
- Q4 / `sise-7b-cmdset-first-match`: option d uses the first-match trap as a distractor only.
- Q5 / `sise-7b-commands-level1`: same level-1 idea, but Q5 is about accounting, not authorization.
- Q7 / `sise-7b-profile-default-max-priv` and `sise-7a-enable-authentication`: Q7 asks what `enable` and `enable 7` do, not which settings to choose.
- Q10 / `sise-7b-cmdset-deny-always`: the bank question asks for one fix. Q10 asks for the outcome of five commands.

## Doubts and inferences

1. **Q7, enable above Maximum Privilege.** The ISE guide defines Maximum Privilege as "the maximum privilege level for Enable authentication". It does not say in so many words that a request for a higher level fails. The refusal is inferred from that definition and from RFC 8907: an authentication REPLY carries a status, not a privilege level, so the server cannot lower the level. "`enable` without a level = level 15" comes from the 9300 page, which says `enable` enters privileged EXEC (level 15).
2. **Q9, order of EXEC authorization and accounting START.** Tech note 13838 shows the TACACS+ traffic as an image, and the image does not load. The order is inferred from three points: EXEC accounting sends its start record at the beginning of the EXEC process (9300 guide), that process starts only once EXEC authorization passes, and RFC 8907 calls accounting "typically the third action". Command authorization and command accounting are fixed at levels 1 and 15, so the answer does not depend on the privilege level of `show running-config`.
3. **Q6, field-to-attribute mapping.** The ISE guide gives Timeout and Idle Time only as ranges of 0–9999 with no unit. Their meaning (absolute timer, idle timer, in minutes) comes from the RFC 8907 `timeout` and `idletime` arguments. The targets do not depend on the unit.
4. **Q10, the "Permit any command that is not listed below" check box.** The guide's text on how this box combines with other sets is ambiguous ("The only exception is when the Unmatched check box is checked"), so both sets have it unchecked. Q4 uses it with a single set only.
5. **Q8, named lists.** The answer rests on the 9300 Authorization page (method lists must be applied to lines; the default list applies on its own) and on tech note 200208, which applies them under `line vty`. The page also says "If no default method list is defined, local authorization takes place by default". The scenario does not depend on what local authorization does: commands are not sent to ISE in either case.
6. **9300 privilege-levels page.** The page shows `privilege exec level 15` as a line-configuration example but describes "the privilege level line configuration command" in its text. I did not use either form. For FIX-sise-course: chapter 71 has no line privilege command, so nothing to change there.
7. **Chapter 71.** I found no error. Its `ip tacacs source-interface` and `single-connection` lines are not used in the quiz.
