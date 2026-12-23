# QZ-wlsi-55-awips — report (2026-12-23)

10 questions on 5.5.1: single 7, multi 1, ordering 1, dragdrop 1. Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 1 of the 7 `single` questions.

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases, not the full text:

- 9800 guide 17.18, Advanced WIPS
- Rogue Management and aWIPS guide 3.3.x: About aWIPS, Basic setup workflow, About profiles, Create, Edit, Enable or disable (the last one not cited)

## Doubts and choices

- Question 2: the pages cited describe aWIPS and say that enabling the application also enables rogue reporting. The connection to the wired network as a rogue criterion comes from chapters 55 and 72, not from a page reread here.
- Question 6: the order is that of the basic setup workflow. The steps on discovery and hierarchy could technically be exchanged, so the stem asks for the order of this workflow.
- Question 7: Cisco calls the signature by pair "Targeted deauthentication" in the Catalyst Center guide and "Deauthentication Flood by Pair" in the 9800 guide. The question uses the second name, like the chapter.
- Question 8: the exhibit combines four results and leaves out the forensic column. The page lists the three status values. The meaning of `NOT_SUPPORTED` is that of its name and of chapter 55.
- Question 9: the rule of the strongest signal is documented for the place of a rogue access point on the map without Cisco Spaces or CMX. The forged source is a fact of the stem ("AP7 never sends these frames").
- Question 10: thresholds and counts are invented. The stem says when an alarm is raised, because the guide only says that thresholds control the number of alarms in a period.
- Avoided, as asked by C-wlsi-5: custom join profiles with forensic capture, access point modes that detect, default thresholds, pairs of releases.

## Chapter to complete / correct

Chapter `55-awips`:

- section `troubleshoot`, "with a name instead of an address, DNS on the controller": confirmed. The page gives the release: from 17.12.6, with an FQDN, the controller needs a name server and a valid DNS record. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_awips.html
- section `signatures`, line "Other suspicious activity" and its neighbors: the PS-Poll flood, the block acknowledgment flood and the authentication failure flood are missing. Same source.
- section `signatures`, "The signature *deauthentication flood by pair*": to complete with the name of the Catalyst Center guide, "Targeted deauthentication". Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-rogue-management-application/3-3-x/quick-start-guide/rogue-management-qsg-3-3-x/cisco_security_management_app_dnac/c_overview_awips.html
- section `profiles`, "Before you delete a profile, move its controllers to the default one": not found on the Create, Edit and About pages read here. To confirm on the "Delete an aWIPS profile" page. Not tested.

No mock-exam question of 5.5.1 was found wrong.

## Access and rules

- Every www.cisco.com fetch of this chapter was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved.
