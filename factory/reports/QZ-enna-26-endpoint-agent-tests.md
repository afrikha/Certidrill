# QZ-enna-26-endpoint-agent-tests — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/26-endpoint-agent-tests.yaml`: 10 questions on 2.4.1 (6 single, 2 multi, 1 dragdrop, 1 ordering). Check: 0 problem, 0 warning. Single answers: b d a c b d; the right option is the only longest in 2 of 6.

## Sources

Pages of `docs.thousandeyes.com` read with curl: Configuration Options for Synthetic Tests, Real User Tests, the three views (dynamic, scheduled, real user), dynamic tags, proxy configuration, test assignment, VPN support. No refusal, no `www.cisco.com` page needed. The pages carry a pointer for AI tools: ignored.

## Doubts

- 06: which probes each network blocks is given in the exhibit. The fallback of **Prefer TCP** to ICMP and the discovery of **Auto-detect** are documented for the scheduled network test.
- 07: the page says that a full tunnel *might* hide the underlay. The observation and the explanation follow this wording.
- 08: the sequence joins the dynamic tag, assignment and dynamic test pages. The stem leaves half an hour between the VPN and the meeting, longer than the 10 minutes of a check-in.
- 09: limited to an HTTP server test, because the pages differ on the proxy option of network tests.
- Nothing on NTLM, client certificates, IPv6, probe protocols of dynamic or real user tests, the number of tests per licence or the calculation of the experience score.

## Chapter to complete / correct

- Nothing false found in chapter 26.
- "To check a change at once, use **Run Now** in the scheduled tests view.": add that it runs without changes, or with changes for one run (https://docs.thousandeyes.com/product-documentation/end-user-monitoring/viewing-data/endpoint-agent-scheduled-tests-view).
- Section "Proxy and VPN": add that the visibility depends on the product and the protocol (some Zscaler deployments show no overlay with TCP), and that the management tunnel of Cisco Secure Client isn't detected (https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/tests-and-network-integrations/endpoint-agent-vpn-support).
