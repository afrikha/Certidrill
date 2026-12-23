# QZ-wlcor-74-ai-analytics-operations-rrm — quiz of chapter `74-ai-analytics-operations-rrm` (2026-12-23)

`npx tsx factory/check-quiz.ts wlcor 74-ai-analytics-operations-rrm`: 0 problem(s), 0 warning(s). 10 questions: 7.4.1 (1, 3, 7), 7.5.1 (4, 6, 10), 7.6.1 (2, 5, 8, 9). 6 single, 2 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Right answers of the `single` questions: a 1, b 1, c 2, d 2. The right answer is the longest option in 1 of 6.
- No question asks which function is called AI Analytics or AI Operations.
- Pages read today: the Catalyst Assurance 3.3.x topics on baselines, open issues, AP performance advisories, peer comparison and AI Network Analytics; AI Endpoint Analytics 3.3.x (first 100,000 characters); the AI-Enhanced RRM deployment guide; the AI-RRM page of the Meraki documentation. `www.cisco.com` was read with WebFetch, which returns extracts.

## Overlap with the bank

The 49 `wlcor-7b-*` questions were read first. The nearest ones:

- `ana-value-outside-range`: question 7 adds a fixed limit and asks where the two methods differ.
- `iss-failures-in-all-buildings`: question 10 uses the same way of reasoning (scope of the impact), with DHCP and another elimination.
- `ana-dd-need-to-view`: question 8 uses the same views, but asks for the period of data.

## Doubts

- Question 10 is reasoning on the facts of the exhibit, not a documented procedure. The stem asks for the most likely place of the cause.
- Question 3: the page describes the baseline as what is normal "for each network and site". The DHCP values and the towns are invented.
- Question 9: the remote member role comes from chapter 74 and the bank. The extract of the deployment guide read today doesn't quote it. It is used only to reject an option.
- Question 5: the guide says that the administrator keeps control of when a changed profile is deployed. The insight in the stem (40 MHz in place of 80 MHz) is an invented example of a "Channel Bandwidth" insight.
- Not tested: loss of the cloud, a slow site with a slow baseline, the delay of five hours, the number of issues covered by the Machine Reasoning Engine, the status of AI Assistant.

## Chapter to complete / correct

- Chapter `74-ai-analytics-operations-rrm`, trust score, list "It goes down when something doesn't fit": the guide also names several endpoints with the same MAC address, open ports or weak credentials found by a scan, contact with an untrusted IP address (Talos), and a failed posture. It groups the scores: 1 to 3 low, 4 to 6 medium, 7 to 10 high. Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-3-x/user-guide/cisco-catalyst-center-user-guide-3-3-x/endpoint-analytics-1-0.html
- Same chapter, dashboard, sentence "During it, channel changes are reduced, but **power changes continue**.": the exceptions (radar, jammed channel, new access point, persistent interference from rogues) are missing. Q-wlcor-7b already reported it. Source: https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Radio_Settings/AI_-_RRM

## Access

- Seven pages of `www.cisco.com` were read for this chapter, each with a WebFetch alone in its message. No `curl` on that site, no git, no sub-agent. No page addressed an instruction to an AI.
