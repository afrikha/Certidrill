# QZ-wlsi-43-tracking-interferers-rogues — report (2026-12-23)

10 questions: single 5, multi 3, ordering 1, dragdrop 1. Objectives: 4.2.3 (5: questions 1, 5, 7, 8, 9), 4.2.4 (5: 2, 3, 4, 6, 10). Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 1 of the 5 `single` questions (a tie between access point names).

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases, not the raw page:

- 17.18 configuration guide: `m-clean-air.html`, `m_manage_rogue.html`, `m_classify_rogue_aps_ewlc.html`; note 221688
- Catalyst Center Rogue Management and aWIPS quick start guide 3.3.x (PDF). The tool couldn't decode it but saved the file; its text was extracted in the private scratch folder and the passage on Interferer and Neighbor was read there
- CMX 11.1.1 (read for chapter 42): Detect and Locate service, system settings

## Doubts and choices

- Question 4: the extract of the CMX guide says that both tracking parameters, Rogue Access Points and Rogue Clients, must be enabled to track rogue clients. The chapter calls them "separate choices" without this dependency (see below).
- Question 5: the "few minutes" and the neighbor condition are on the page. The three symbols after a restart are the example of the chapter.
- Question 6: the exhibits combine fields of several outputs in plain tables. They aren't a copy of one `show` command, and the stem says so.
- Question 7: the order combines the CleanAir chapter, the NMSP services and the CMX cutoffs. No page read says in one sentence that the merge comes before the NMSP message: to reread in the correction pass.
- Question 9: near `wlsi-4b-least-airtime-left` (duty cycle), but the decision also depends on the channels that serve clients.
- Question 10: no answer depends on the legal side of containment, only on the limits of a position.
- Not tested: default values of the CMX cutoffs, meaning of the severity cutoff as a percentage of time, effect of a tracking box on the NMSP subscription, default state of CleanAir and of rogue detection.

## Chapter to complete / correct

Chapter `43-tracking-interferers-rogues`:

- section `feeding-the-map`, "They are three separate choices.": to complete. Rogue clients need both **Rogue Access Points** and **Rogue Clients**. Source: https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/the_cisco_cmx_detect_and_locate_service.html
- section `three-devices`, "a foreign access point heard loudly": right. The exact limit can be added: above -75 dBm, otherwise Neighbor. Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-rogue-management-application/3-3-x/quick-start-guide/rogue-management-qsg-3-3-x.pdf
- section `read-rogues`, "A new rogue is usually *Unclassified*": can be more exact. No rule is active by default, so every unknown access point is Unclassified. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_classify_rogue_aps_ewlc.html

No mock-exam question of 4.2.3 or 4.2.4 was found wrong.

## Access and rules

- **Rule slip, once**: the fetch of `m_classify_rogue_aps_ewlc.html` (www.cisco.com) went in the same message as a local shell command. Every other www.cisco.com fetch was alone. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts.
- No git, no sub-agent, no page saved in the repository.
