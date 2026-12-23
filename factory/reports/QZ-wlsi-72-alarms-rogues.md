# QZ-wlsi-72-alarms-rogues — report (2026-12-23)

10 questions: 7.2.1 four (1, 3, 6, 8), 7.2.2 six. Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 2 of the 6 `single` questions.

## Sources read

- 9800 guide 17.18: *Classifying Rogue Access Points*, *Managing Rogue Devices* (WebFetch: extracts and paraphrases).
- *Catalyst Center Rogue Management and aWIPS Application Quick Start Guide, 3.3.x* (PDF, updated 2026-09-09): WebFetch can't decode it and saves it in its result folder; the text was extracted into the private scratch folder and read directly.
- Assurance guide 3.3.x: *View open issues*, *Manage global issue settings*. The browser titles of these pages weren't seen: the titles follow the form used in the question bank.

## Doubts and choices

- Question 8: the limit of three BSSIDs for a radio that serves clients comes from the quick start guide, which speaks for the controller. It is in the exhibit. The controller guide has an optional PMF containment since 17.12.1: the stem says that it isn't configured.
- Question 6: a rogue rule with one condition gives the same result with `match any` and `match all`. The exhibit is a summary, not a `show` output. No access point combines the friendly list and the wired network: no page gives the priority between them.
- Question 7: the availability of **Start Containment** follows the compatibility matrix of the quick start guide.
- Question 10: the guide says that a vendor rule wins over a rule profile on the same site. The rule condition isn't a vendor, so no option proposes a rogue rule for the vendor.
- Question 4: the page says that **Ignore** stops the report for the number of hours chosen. That the issue is reported again afterwards is the meaning of this duration, not a separate sentence of the page.

## Chapter to complete / correct

Chapter `72-alarms-rogues`:

- section `classification-rules`, "Rules don't apply to rogues that were classified by hand, to rogue clients, or to ad hoc networks": add that, on the 17.18 page, rogues already *Malicious* aren't reclassified on later reports, while the rules are applied again to rogues in the state Alert. The page isn't clear about Malicious, Alert: no question. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_classify_rogue_aps_ewlc.html
- section `containment`, "**PMF** on the rogue | Its clients refuse forged frames, so the controller doesn't start": add the optional PMF containment (17.12.1, local mode, centrally switched WLANs, `rogue detection containment pmf-denial`). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_manage_rogue.html
- section `issues-events`, "with a destination such as email, webhook or syslog": the guide names webhook, PagerDuty, Webex and syslog for rogue events, not email (already in Q-wlsi-7a). Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-rogue-management-application/3-3-x/quick-start-guide/rogue-management-qsg-3-3-x.pdf

No mock-exam question of 7.2.1 or 7.2.2 was found wrong.

## Access and rules

No `curl` on www.cisco.com, no refusal, no instruction addressed to an AI. One slip: the fetch of *View open issues* went in the same message as a local shell command. Every other www.cisco.com fetch was alone. No git, no sub-agent, no page saved in the repository.
