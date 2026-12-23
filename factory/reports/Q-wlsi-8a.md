# Q-wlsi-8a — QUESTIONS, WLSI, domain `hardening`, objective 8.1.1 (2026-12-23)

27 questions in `content/wlsi/questions/hardening/`, prefix `wlsi-8a-`: single 19, multi 5, dragdrop 2, ordering 1 (the task's approximate mix adds up to 28: one single less). Difficulty 1 / 2 / 3: 7 / 13 / 7. Exhibits: 10. Right answers of the `single` questions: a 6, b 4, c 5, d 4. The right answer is the longest option in 4 of 19.

Checks: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-8a-`: 0 problem(s). `content:validate -- --cert wlsi --prefix wlsi-8a-`: 0 problem, 0 warning.

## Sources read

All read with WebFetch, which returns extracts chosen by a tool, not whole pages.

- `SD/` notes: 214490 (RADIUS and TACACS+ for the web interface and the CLI), 215552 (lobby ambassador), 200467 (TACACS+ troubleshooting, Catalyst 9000 switches), 224925 (RADIUS administrator login on an Arista switch, used only for the ISE messages 5405 and 11007), 13838 (RADIUS and TACACS+ compared)
- IOS XE 17.x guides: Configuring Authentication (first 100,000 characters), Configuring Authorization, Configuring TACACS
- Configuring Accounting, Catalyst 9300, 17.12: no 9800 page on accounting was looked for beyond the search results
- 9800 best practices guide (characters 0 to 300,000)
- Login Password Retry Lockout, IOS XE 16.10 (one unused item of `dd-check-the-login`)
- NETCONF Protocol, programmability guide 17.17 (for the correction below; no question uses it)

## To reread in the correction pass

- `web-interface-keeps-old-behavior`: Cisco recommends the restart; no page read describes the symptom, which is given in the stem.
- `one-time-password-asked-twice`: the best practices guide also says that a server timeout of 1 second is usually recommended, which fits badly with its advice to raise it. The question asks only what to adjust and gives no value.
- `message-authenticator-for-logins`: rests on one passage of the best practices guide, seen as a quote of the commands and a paraphrase of the condition.
- `ssh-refused-many-browsers`: the guide gives 15 as the default number of lines and `line vty 5-50` as the command. The question says "about 50" and gives no command.
- `account-on-second-server-only`: combines two documented rules (servers tried in order, the second one as a backup; a refusal ends the search). No page describes this exact case.
- `rescue-account-commands-refused`: the symptom is in the stem because no page describes it (doubt 16 of `C-wlsi-8.md`). `none` isn't offered as an option, because it would also work.
- `two-logins-that-succeed`: applies the fallback rule to a timeline. No dead time is configured or mentioned.
- `employee-becomes-administrator`: follows from the rules in the exhibit. Note 214490 matches the group in its own rules.
- `test-aaa-error-result`: the meaning of PASS, FAIL and ERROR comes from a switch note. The exhibit is a table of the engineer, not a command output.
- Exhibits: the debug lines are those of notes 214490 and 215552, without time stamps and with our addresses. The ISE tables are simplified.

## Doubts respected

No question on NETCONF method lists, a wrong TACACS+ secret, the exact RADIUS strings of the lobby ambassador, the step `aaa remote username`, or an access list on the management interface.

## Overlap

- Compared with the `wlcor-3c-` questions on management access, the `sise-7b-` ones closest to this subject, and the names in `encor-5a-`. Nearest pairs, with different decisions: `help-desk-commands-not-recorded` and `sise-7b-commands-level1` (accounting against authorization); `radius-request-from-other-address` and `sise-7b-unknown-device-source` (corrected in ISE against corrected on the device); `levels-with-monitoring-only` and `wlcor-3c-wlc-read-only-web-user`.
- Inside the batch, `reception-sees-everything` and `radius-value-for-full-access` both use the lobby attribute, once as the answer and once as a distractor.
- No `wlsi-8b-` file existed when this batch was written: compare at the correction pass.

## Access and rules

Every www.cisco.com WebFetch was alone in its message. One guessed address of the authentication chapter answered 404; the right one came from a search. No refusal, no `curl`, no git, no sub-agent, no page saved in the repository. No instruction addressed to an AI was seen in the extracts.

## Chapter to complete / correct

- **Chapter 81-device-access-radius-tacacs**, section `configure`: the table line "NETCONF | The **default** lists for login and exec authorization, always" is out of date. Since IOS XE 17.9.1, a named list can be used, with `yang-interfaces aaa authentication method-list <name>` and `yang-interfaces aaa authorization method-list <name>`; without these commands, the default lists apply. Also change the bullet "**NETCONF.** If Catalyst Center manages the controller, its account passes through the default lists.", the troubleshooting line "SSH works with an account, NETCONF refuses it", and the key point "default lists for NETCONF". Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1717/b_1717_programmability_cg/netconf-protocol.html
- **Chapter 81**, section `configure`, to complete: "A named list does nothing until an entry point uses it." Add that lines without a named list use the `default` list, and that Cisco recommends raising the VTY lines to 50 because the web interface uses them. Tested by `some-ssh-sessions-refused` and `ssh-refused-many-browsers`. Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authentifcn-0.html and https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- **Chapter 81**, section `method-lists`, line "`local group TAC-GRP` | Local accounts are examined first, then the server": complete with "only if the user isn't found in the local database". Tested by `dd-login-list-behavior`. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/215552-9800-wlc-lobby-ambassador-with-radius-an.html
- **Chapter 81**, section `configure`, sentence "AAA **authorization** doesn't apply to the console by default": add the command `aaa authorization console`. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authorizatn-0.html
- **Chapter 81**, section `commands`: add that command accounting is configured for each level, and that a named accounting list must be applied to the lines. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_accounting.html
- **Chapter 81**, section `troubleshoot`: add `test aaa group` with PASS, FAIL and ERROR. Source: https://www.cisco.com/c/en/us/support/docs/security-vpn/terminal-access-controller-access-control-system-tacacs-/200467-Troubleshoot-TACACS-Authentication-Issue.html
- **Chapter 81**, new short paragraph: TACACS+ timeout with one-time passwords, and `send-ma` / `validate-ma` for RADIUS logins. Source: the best practices guide above.
