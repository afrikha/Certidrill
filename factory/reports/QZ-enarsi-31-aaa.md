# QZ-enarsi-31-aaa — end-of-chapter quiz, ENARSI chapter 31-aaa

File: `content/enarsi/quizzes/31-aaa.yaml`. It has 10 questions (`enarsi-qz-31-01` to `-10`), objective 3.1.1, in English only.

- Types: 6 single, 2 multi, 2 dragdrop and 1 ordering. Positions 6-10 are single, single, multi, multi and dragdrop.
- Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10.
- Check: `npx tsx factory/check-quiz.ts enarsi 31-aaa` gives 0 problem(s) and 0 warning(s), run after the final reread.
- The first draft of q4 was refused: its stem was too close to `enarsi-3a-aaa-dd-method-keywords` (0.37). I rewrote the stem.

## Decisions tested, chosen to avoid the 34 bank questions on 3.1.1

| Position | Decision |
|---|---|
| 1 | TACACS+ rather than RADIUS for per-command authorization and command accounting |
| 2 | `show aaa servers` (status and packet counts) |
| 3 | `test aaa group ... new-code` to test an account before a list uses the group |
| 4 | Authorization methods (group, local, if-authenticated, none) |
| 5 | A login list with two server groups and `local-case`, ordered from requirements |
| 6 | Wait before `local`: per-server timeout 3 s, plus the 5 s default for TAC-2, gives 8 s |
| 7 | `group tacacs+` uses every configured TACACS+ server, including one used only in a lab group |
| 8 | The server-group source interface wins over the global one; a group uses only the servers listed in it |
| 9 | A named `stop-only` exec list overrides the `start-stop` default; command accounting needs its own list |
| 10 | Outcome matrix: ERROR vs FAIL, the default list on lines 5-15 and on the console |

No answer depends on a contradictory default:
- RADIUS ports: no question uses them.
- `aaa authorization config-commands`: no question uses it.
- Behaviour with no default list: q10 defines `default local`.

## Sources fetched (2026-12-15)

- IOS XE 17 Security and VPN guide: Configuring Authentication, Configuring Authorization, Configuring Accounting, Configuring TACACS, AAA Dead-Server Detection.
- Catalyst 9300 IOS XE 17.15 guide: Configuring TACACS+.
- Security Command Reference: A to C (`aaa authentication login`) and S to Z (`tacacs-server timeout`, `test aaa group`).
- Debug Command Reference A-D.
- Tech note "Compare TACACS+ and RADIUS" (13838-10).

None of the exhibits is command output: they are configuration only, so no output layout was needed.

## Doubts and points for review

- **Chapter 31 overstates Cisco's mixed-source example** (FIX-course). The chapter says that a locally authenticated user "fails RADIUS EXEC authorization once the servers answer again". The Configuring Authentication page has the example `aaa authentication login default group radius local` + `aaa authorization exec default group radius local`. For that example it says only that EXEC authorization using RADIUS fails for a locally authenticated user, because no RADIUS data was saved. It then says the list also uses the local database to look for an autocommand, and that the user becomes the EXEC user if there is none. So Cisco does not say "once the servers answer again", and the page suggests the user still gets a shell. I kept this trap out of the quiz.
- **q8: priority of the source interface.** The rule that the server-group `ip tacacs source-interface` wins over the global command is stated only on the Catalyst 9300 17.15 page. That is why q8 uses SW1, a Catalyst 9300, rather than a router. The router guide's Configuring TACACS page does not mention the command.
- **q3: `test aaa group`.** The command reference lists two uses: checking a DNIS/CLID user profile and checking the state of load-balanced RADIUS servers. Its example output shows an Access-Reject and "Authen Requests Successful". Using it to test one account's credentials matches that output and the chapter, but the reference does not describe that use in so many words. The same reference says the command does not work with TACACS+, while SCOR tech note 222880 shows it working (already logged). q3 uses RADIUS only.
- **q6: TACACS+ wait time.** The 5 s default comes from the `tacacs-server timeout` entry. The fact that a per-server `timeout` overrides it for that server only comes from the Configuring TACACS page. Two points are reasoned rather than quoted:
  - R1 waits a full timeout for a powered-off server.
  - TACACS+ (TCP) does not retransmit.
- **q7: server order.** The answer does not depend on the order in which `group tacacs+` tries its servers: the stem states that TAC-LAB answers each attempt.
- **Catalyst 9300 page, already logged.** It says "Authorization is bypassed for authenticated users who log in through the CLI". No question uses it.
- **Debug Command Reference.** curl was refused (403). WebFetch confirmed only the two-line `debug aaa authentication` sample that the chapter uses. No quiz question has a debug exhibit.
