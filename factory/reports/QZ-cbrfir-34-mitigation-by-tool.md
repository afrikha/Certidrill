# QZ-cbrfir-34-mitigation-by-tool — quiz report (2026-12-22)

10 questions, objective 3.5.1. Types: single 5 (1 to 4, 10), multi 3 (5, 7, 9), dragdrop 1 (6), ordering 1 (8). Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10. Eight questions have an exhibit or a list of facts. The correct answer is the longest option in 0 of 5 single questions. Checker: 0 problem, 0 warning.

## Sources and doubts

- Read with WebFetch (summaries made by a small model): Cisco XDR "Incidents" and "Getting Started with Incident Response"; Cisco tech notes 223102 (isolation workflow), 224847 and 224673 (Umbrella), 222884 (ANC); ISE 3.4 "Maintain and Monitor"; pxGrid "ANC Authorization Policy"; ASA command reference, letter v; Umbrella "Get Activity DNS"; Microsoft Learn "Revoke user access"; ATT&CK T1008; "About Splunk SOAR (Cloud)".
- SP 800-61 Rev. 3, SP 800-94 and the Secure Network Analytics PDF 7.5.3 were read in the text copies already downloaded for batch Q-cbrfir-3b, not fetched again.
- Most www.cisco.com pages were fetched alone in their message. Twice, one www.cisco.com page was fetched in the same message as pages of other hosts. There were never two www.cisco.com pages in one message.
- **Question 4** (policy order in Umbrella): the tech notes say that a network policy placed higher applies instead of the roaming client policy. The page "Policy Precedence" on securitydocs.cisco.com returns only its menu. That a list acts only through the policies that use it comes from the chapter and from search extracts.
- **Question 10**: ISE says that an ANC policy needs an authorization rule that uses it. That an endpoint with an ANC policy without such a rule matches its usual rule again is a deduction. The filtering of traffic inside a VLAN by a downloadable ACL is general switch behavior, not quoted from a page. The address is static, so DHCP plays no role.
- **Question 6**: the grid is a synthesis of the chapter, not a standard. The exhibit gives it in full.
- **Question 8**: "the gateway checks the account only at logon" is a fact of the scenario, given in the stem.
- **Question 7**: "the malware may have another channel" is a possibility and is worded as such.
- Exhibits are condensed layouts with invented values, not screen copies. In question 5, the expected value and the limit are those of the chapter example.
- Planned and dropped: a question on the global Block list without a deployment. The section of the 7.6 object management page could not be read with WebFetch.

## Near neighbours in the mock exam

- `cbrfir-3b-mit-lever-match`, `-direct-ip`, `-anc-no-session`, `-attachment-scope`: question 9 starts from failed XDR tasks and combines three gaps; question 10 tests the authorization rule behind the ANC policy.
- `cbrfir-3b-mit-hoarding-contain`: question 5 tests an upload in progress to an outside peer.
- `cbrfir-3b-mit-mailbox-takeover`, `cbrfir-5a-p-phishing-order`: question 8 tests the order for a VPN session.
- `cbrfir-3b-mit-outbound-blocked`: question 7 tests the period before the block and the laptop that became silent.

## Chapter to complete / correct

Chapter `content/cbrfir/course/chapters/34-mitigation-by-tool.en.md`:

- Section `siem-soar`, sentence "A **SIEM** correlates and alerts; it doesn't enforce.": too absolute. SP 800-94, section 8.2.2, says that some SIEM software can also initiate prevention responses. Suggested: "A SIEM correlates and alerts; by itself it doesn't sit in the path, and another product carries out the action." Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf
- Section `umbrella`, sentence "add it to a block destination list applied by the policy of all identities, not only of the affected user": add that the order of the policies decides which one applies, for example a network policy above the policy of the roaming computers (question 4). Source: https://www.cisco.com/c/en/us/support/docs/security/umbrella/224847-troubleshoot-common-protected-roaming.html
- Section `secure-network-analytics`, sentence "ISE needs an authorization rule for that state, and an active session for the host.": add that without the rule the ANC policy restricts nothing, and that the rule can give a limited access list instead of a full denial (question 10). Source: https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_maintain_monitor.html
- Section `siem-soar`, exam trap "correct the condition: exclude critical assets": add that a Cisco XDR automation rule without conditions runs for every incident (question 3). Source: https://www.cisco.com/c/en/us/support/docs/security/xdr/223102-configure-endpoint-isolation-automated.html

## Mock-exam questions to correct

None found for 3.5.1.
