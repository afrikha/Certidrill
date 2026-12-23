# QZ-wlsi-81-device-access-radius-tacacs — report (2026-12-23)

`content/wlsi/quizzes/81-device-access-radius-tacacs.yaml`: 10 questions on 8.1.1 (single 6, multi 2, ordering 1, dragdrop 1). Difficulty 1, 1, 2, 2, 2, then 3. The right answer is the longest option in 1 of the 6 `single` questions (tied). Check: 0 problem, 0 warning.

## Sources read (WebFetch: extracts and paraphrases, not whole pages)

- Notes 214490 (RADIUS and TACACS+ on the 9800), 200467 (TACACS+ troubleshooting, a switch note), 13838 (RADIUS and TACACS+ compared)
- IOS XE 17.x: Configuring Authentication (first 100,000 characters), Configuring Authorization
- 9800 best practices guide (characters 0 to 200,000)

## Doubts

- **Question 3**: the best practices guide gives a global source interface in `Mgmt-intf` and says that the VRF can also be set for each server group; note 200467 asks for the VRF in the group. The symptom (the server receives nothing) is in the stem.
- **Question 4**: the page says that RADIUS encrypts the password only. That the privilege level is readable follows from this sentence. The stem excludes TLS, DTLS and IPsec.
- **Question 5**: the exhibit is a colleague's summary, not the output of `debug tacacs`.
- **Question 6**: the authentication guide says that a line without a named list uses the default list, and that the next method is used only without a response. It describes no console case.
- **Question 7**: the order follows the three rules of the plan in the stem and section "Changing AAA without losing the controller", not a Cisco procedure.
- **Question 8**: the guide says that `no aaa authorization config-commands` stops the authorization of configuration commands. The table of requests is a scenario built on it.
- **Question 10**: applies the rule on method lists to two server groups in one list. The guide shows such a list for PPP.
- Not tested: NETCONF method lists (the chapter is out of date), a wrong TACACS+ secret as a cause, the RADIUS form of the lobby ambassador.

## Chapter to complete / correct

- `81-device-access-radius-tacacs.en.md`, section `configure`, "NETCONF | The **default** lists for login and exec authorization, always": out of date, as `Q-wlsi-8a.md` already says (named lists since IOS XE 17.9.1). Not reread here. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1717/b_1717_programmability_cg/netconf-protocol.html
- Same chapter, section `commands`, "`authorization config-commands` | The same, inside configuration mode": to add, `no aaa authorization config-commands` stops this check (tested by question 8). https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authorizatn-0.html
- No other sentence was found wrong.

## Access

- Every www.cisco.com WebFetch was alone in its message. No refusal, no instruction addressed to an AI, no git.
