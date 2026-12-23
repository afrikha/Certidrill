# QZ-wlsi-75-client-troubleshooting-ise-catalyst-center — report (2026-12-23)

10 questions: 7.4.2 six (1, 3, 4, 7, 8, 10), 7.4.3 four (2, 5, 6, 9). Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 2 of the 6 `single` questions.

## Sources read

With WebFetch, which returns extracts and paraphrases:

- ISE 3.5 administrator guide: *Troubleshoot* (both parts), *Maintain and Monitor* (characters 0 to 200,000)
- Notes 214975 (EAP-TLS: 5400, 5411, 5440, 12514) and 118673 (11036)
- Assurance guide 3.3.x: *Monitor and troubleshoot the health of a client device*, *Monitor and troubleshoot the health of all client devices*; *How to configure and use Intelligent Capture* (read for chapter 73)
- Note 218395 (read for chapter 74)

## Doubts and choices

- Question 10: the advice of at least five seconds and the check of the latency are in note 214975. The figures and the comparison of the sites are invented. The capture in the stem excludes a trust problem.
- Question 7: no page gives this order of tests as a list. The order is the one of the chapter, and the stem gives the two rules that make it unique. The guide says that a wrong UDP checksum "may" be the cause.
- Question 9: the limits (16 slots, one full capture, 10 spectrum analyses) are in the exhibit. That one client on several controllers uses one slot is read from "each client uses one slot".
- Question 5: the limits of 10 and 5 seconds are in the exhibit.
- Question 3: the code 11007 in an explanation comes from the chapter and from note 224925, not reread today.
- No question uses the 100 records of the live log, the SNR limit (9 or 10 dB) or the ISE codes without a usable page.

## Chapter to complete / correct

Chapter `75-client-troubleshooting-ise-catalyst-center`:

- section `live-logs`, "The live log shows the recent past only, about 24 hours. For last week, use the report **RADIUS Authentications**": add the report **RADIUS Errors** (dropped requests, unknown network devices, EAP timeouts; past five days). Source: https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_maintain_monitor.html
- section `failure-reasons`, line **11036**: add that ISE silently discards the packet, so the controller sees a request without an answer. Source: https://www.cisco.com/c/en/us/support/docs/security-vpn/remote-authentication-dial-user-service-radius/118673-technote-radius-00.html
- section `nothing-in-the-log`, "Enable an **event suppression bypass filter** ... It lasts 50 minutes by default, and at most 8 hours": confirmed on the page (5 to 480 minutes). Nothing to change.
- section `client-360`, "For a guest who is anchored on another controller, add **both** controllers": confirmed. Nothing to change.

No mock-exam question of 7.4.2 or 7.4.3 was found wrong.

## Access and rules

Every www.cisco.com fetch of this chapter was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
