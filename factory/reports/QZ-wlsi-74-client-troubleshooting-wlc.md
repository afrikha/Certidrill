# QZ-wlsi-74-client-troubleshooting-wlc — report (2026-12-23)

10 questions on 7.4.1: single 6, multi 1, dragdrop 2, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is never the longest option of a `single` question. Question 10 has reusable items (`reuse: true`, said in the stem).

## Sources read

With WebFetch, which returns extracts and paraphrases:

- 9800 guide 17.18: *IP Theft*, *AP Packet Capture*
- Support notes 213970, 218395, 221055, 213945, 213921

## Doubts and choices

- Question 10: note 213921 doesn't say in one sentence who sends the RADIUS requests with local authentication. It asks to declare each access point as a network device in the RADIUS server and to put the server group in the flex profile. The chapter states the rule. The table is written for the question. The stem says that central DHCP is disabled with local switching.
- Question 8: the lines come from the chapter and from note 221055 (`RX: DHCPv4 from interface capwap_...`). The relay line (`TX: DHCPv4 relay ...`) wasn't in today's extracts. Times, addresses and the absence of an answer are part of the scenario.
- Question 6: the ranking DHCP, ARP, data packets is on the page. The page doesn't give the case of two wireless clients as an example. The exhibit gives how each address was learned.
- Question 7: the guide gives no FTP command: the stem says that the server is ready, as in the chapter.
- Question 9: the rule on the VLAN name (same name in the policy profile and in the flex profile) is in note 213945 and in chapter 15. The table is written for the question.
- Question 3: the process `client-keymgmt` is the one of note 213970.
- No question uses the status word of the `EPM Vlan PLUG-IN` line.

## Chapter to complete / correct

Chapter `74-client-troubleshooting-wlc`:

- section `read-trace`, exhibit line "`EPM Vlan PLUG-IN Status: Activate Failure`": today's reading of note 213970 gives `EPM Vlan PLUG-IN Status: Conflict` for the missing **VLAN**, and `EPM ACL PLUG-IN Status: Activate Failure` for the missing **ACL**. WLCOR chapter 64 (`Conflict`) would then be right and this chapter wrong. The correction pass must reread the page: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213970-catalyst-9800-wireless-controllers-commo.html
- section `exclusion`: the default exclusion time is 60 seconds, and the feature is enabled by default. The chapter gives neither. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_ip_theft.html
- section `what-the-controller-sees`: name the declaration of each access point in the RADIUS server with local authentication, and the absence of CoA in this mode. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213921-flexconnect-configuration-with-central-a.html

No mock-exam question of 7.4.1 was found wrong. Pipeline note on WLCOR chapter 64 (`Conflict` or `Activate Failure`): see the first point.

## Access and rules

Every www.cisco.com fetch of this chapter was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
