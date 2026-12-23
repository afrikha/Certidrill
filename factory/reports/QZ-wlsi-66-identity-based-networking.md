# QZ-wlsi-66-identity-based-networking — report (2026-12-23)

10 questions, objective 6.4.1: single 6, multi 2, ordering 1, dragdrop 1. Difficulty 1, 1, 2, 2, 2, then 3. Check: `0 problem(s), 0 warning(s)`. The right answer is the longest option in 1 of the 6 `single` questions (question 1, a field name).

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases chosen by a tool, not the full text:

- 17.18 configuration guide: *WLAN Security* (AAA override, VLAN fallback), *Downloadable ACL*, *Quality of Service*, *Native Profiling*, *Software-Defined Access Wireless*
- Support notes 221941 (dACL), 215441 (rate limits, order of the sources, client details), 222562 (dynamic SGT and L2 VNID), 220427 (SD-Access wireless)
- FlexConnect Branch Deployment Guide (first 100,000 characters)
- ISE 3.5 guide, *Segmentation* (whole page, three parts)

## Doubts and choices

- Question 4: the extracts of the ISE page say "the first rule that matches" for authentication only. SISE chapter 27 gives the same behavior for authorization. The stem states the rule, so the answer doesn't depend on it.
- Question 6: note 222562 shows the name of the pool and its L2 VNID on the controller, and note 220427 says that the controller updates the access point. The step "the controller finds the L2 VNID" follows from the two pages; no page gives the five events as one list. The registration in the control plane is left out, because its place isn't clear (Q-wlsi-6c). The question gives the pool name without the RADIUS attribute, because the pages disagree.
- Question 9: the note says that a client without dynamic attributes gets the static values of the WLAN. The case where ISE returns only one of the two isn't described, so no question uses it.
- Question 8: Cisco describes the exclusion of a client whose VLAN is missing on the access point in the branch guide, without a release. The exhibit shows whether the fallback is configured, as asked by C-wlsi-7.
- Question 3 says that native profiling isn't used, because the guide advises against AAA override in a policy profile made for native profiling.
- Question 7: the effect of a change on contractors who are already connected in a clinic wasn't found; the stem says that there are none.
- Nearest questions: `wlsi-6c-same-list-two-codes` (question 7 adds the clinics), `wlsi-6c-contractor-lands-with-nurses` (question 10 adds the nurses who depend on the policy profile), `wlsi-6c-dd-vlan-group-and-fallback` (question 8 compares sites and not groups), `wlsi-6c-group-tag-in-hexadecimal` and `wlsi-6c-pool-number-instead-of-name` (question 9 reads the packet).

## Chapter to complete / correct

Chapter `66-identity-based-networking`. No sentence was found wrong.

- Section `vlan`, table "Case, with central switching": add the FlexConnect cases of the fallback (already reported by Q-wlsi-6c; confirmed). With local switching, a VLAN missing in the flex profile leads to the VLAN of the policy profile; with VLAN-based central switching, the returned VLAN is used if the controller has it. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_wlan_security_9800.html
- Section `vlan`, to complete: `show wireless profile policy detailed` with the name of the profile gives `AAA Vlan Fallback : ENABLED`. Same source.
- Section `vlan`, sentence "Fallback is reasonable when the VLAN of the policy profile is the most limited one.": to complete: groups for which ISE returns no VLAN then need one, or they enter the limited VLAN (question 10). Same source.
- Section `fabric`, sentence "If ISE returns neither, the client keeps the static pool and the static tag of the SSID.": add that the static tag is `sgt-tag` in the fabric profile. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_software_defined_access_wireless.html
- Section `precedence`, to complete: the guide says not to configure `aaa-override` in a named policy profile that is used for native profiling. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_native_profile_ewlc.html

No mock-exam question of 6.4.1 was found wrong.

## Access and rules

- **Rule slips, twice for the group**: the *Native Profiling* page went in the same message as a shell command (`curl` of two RFCs on www.rfc-editor.org), and the second part of the ISE *Segmentation* page in the same message as a local search. Every other www.cisco.com fetch was alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
