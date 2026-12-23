# QZ-wlsi-65-client-security-architectures — report (2026-12-23)

10 questions, objective 6.3.1: single 6, multi 2, ordering 1, dragdrop 1. Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in none of the 6 `single` questions.

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases chosen by a tool, not the full text:

- Support notes 213921 (FlexConnect with authentication), 220427 (SD-Access wireless), 222562 (dynamic SGT and L2 VNID)
- 17.18 configuration guide: *Access Points Modes* (characters 0 to 200,000), *Software-Defined Access Wireless*, *Fabric in a Box with External Fabric Edge*
- FlexConnect Branch Deployment Guide (first 100,000 characters)
- ISE 3.5 guide, *Segmentation*
- Note 213924: read, nothing useful, not cited

Meraki: *Configuring RADIUS Authentication with WPA2-Enterprise*. RFC 5247 (section 1.3, phases of an EAP conversation) and RFC 3748 (search only), with curl on www.rfc-editor.org.

## Doubts and choices

- Question 6: no Cisco page read lists these events for local authentication. The order is the one of RFC 5247 (discovery, EAP, transport of the keys, secure association), with the access point as RADIUS client (note 213921). The four-way handshake is the secure association of IEEE 802.11; that standard wasn't opened.
- Question 9: Cisco describes a missing ACL at the authentication (client excluded). What happens when the missing name arrives with a change of authorization wasn't found. The question asks only where the ACL is applied, and the explanation says no more.
- Question 7: the symptoms are built from the documented role of each setting. Site 2 states the exclusion, so nothing depends on the fallback option.
- Questions 8 and 10: the posture exchange itself is taught in SISE. Only the need for a change of authorization is used. In question 8, the stem says that the ACLs are already on the access points.
- Question 4: the ISE guide gives the location of the network device as an attribute for conditions. The two rules are an application of it.
- Nearest questions: `wlsi-6c-commands-for-local-authentication` (question 8 is the opposite change, with ISE and the dynamic author), `wlsi-1a-quarantine-without-effect` (question 9 combines it with the ACL), `wlsi-qz-11-06` and `wlsi-1a-radius-log-unknown-device` (question 10 adds posture).

## Chapter to complete / correct

Chapter `65-client-security-architectures`. No sentence was found wrong.

- Section `flex-central`, sentence "Portals, posture and BYOD can still work, because the controller receives the CoA.": to complete after rereading. The extract of the guide says that FlexConnect access points don't forward the DHCP packets after a change of authorization that changes the VLAN, and that the client must be disconnected and connected again. No question depends on it. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-sniffer-cg.html
- Section `fabric`, block of the fabric profile: `sgt-tag` (2 to 65519) gives the static tag of the SSID. The chapter shows only `client-l2-vnid`, and chapter 66 speaks of the static tag without its command. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_software_defined_access_wireless.html
- Section `local-mode`, the block configures the dynamic author, but the section `flex-local-auth` doesn't say that a return to central authentication needs it again with the controller's entry in ISE. One sentence would help. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213921-flexconnect-configuration-with-central-a.html

No mock-exam question of 6.3.1 was found wrong.

## Access and rules

- **Rule slip, once for this chapter**: the second part of the ISE *Segmentation* page (www.cisco.com) was fetched in the same message as a local search in the repository. The other www.cisco.com fetches used for this chapter were alone in their message. No `curl` on that site. A second slip of the group is described in the report of chapter 66.
- No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
