# FIX-enna-course-1 — chapters 11 to 16 and 21 to 24, and their quizzes (2026-12-23)

10 chapters and 4 quizzes changed. The six other quizzes (11, 15, 16, 21, 22, 24) were read again and need no change. No bank question was changed: no correction makes one wrong. Chapters stay at 2,200 words or less (`wc -w`), so some sentences without new facts were shortened.

`TE` = https://docs.thousandeyes.com/product-documentation, `EA` = TE/global-vantage-points/enterprise-agents, `EP` = TE/global-vantage-points/endpoint-agents.

## Changed files

- `11-agent-types-placement`: no private root CA on a Cloud Agent (EA/configuring/installing-ca-certificates-on-enterprise-agents); closed Cloud Agent location (TE/global-vantage-points/cloud-agents); many-to-one NAT and ICMP type 11, proxy bypass for network data up to the target (EA/configuring/firewall-configuration-for-enterprise-agents); limits of NAT traversal (EA/configuring/nat-traversal-for-agent-to-agent-tests); cluster conditions and removal of a member (EA/managing/working-with-enterprise-agent-clusters); no interface selection on a cluster (EA/enterprise-agent-interface-selection).
- `12-active-passive-monitoring-baselines`: standard deviation over the last three hours, mean over 24 hours, also in the key points (TE/alerts/creating-and-editing-alert-rules/dynamic-baselines). The passive row now names the web applications of Meraki Insight only, because VoIP Health sends probes.
- `13-wan-insights`: the 3 bad rounds are counted among the 5 considered and needn't be consecutive (TE/wan-insights/how-it-works/wani-and-thousandeyes-alerts); the missing workflow for Cloud OnRamp applications is dated, because the page says "not yet available" (TE/wan-insights/tasks/wan-insights-applying-recommendations).
- `14-cisco-platform-integrations`: **error corrected**, WAN Insights path quality comes from BFD and Cloud OnRamp probes, not from flow records (TE/wan-insights/how-it-works/understanding-quality and TE/wan-insights/how-it-works/estimating-bandwidth, which says that WAN Insights doesn't rely on cFlowd data). **Error corrected** in three places, the metrics of the health score also come from Catalyst 9800 controllers and the Traffic Telemetry Appliance (https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-2-x/cisco-catalyst-assurance-user-guide-3-2-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01000.html). Meraki regions, Asia Pacific and Japan with North America (https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/Product_Information_and_Configuration/Meraki_MX_ThousandEyes_Configuration_Guide). Switch models given as examples (EA/installing/cisco-devices/supported-cisco-switching-platforms).
- `15-integration-types`: one API key for each integration (TE/user-management/authorization/api-keys); Event Detection notifies by e-mail and custom webhook only, dated (TE/event-detection); a successful export resets the failure count (TE/integration-guides/opentelemetry/automatic-disabling).
- `16-platform-choice`: VoIP Health of Meraki Insight, active, in the table, the text and the key points (https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_VoIP_Health_Overview); health score from routers or wireless controllers (same Cisco page as chapter 14).
- `21-enterprise-agents`: PAC file, package manager and bypass list (EA/proxy/configuring-an-enterprise-agent-to-use-a-proxy-server); reset to change the account group (EA/managing/resetting-an-enterprise-agent); tests of each queue, independent queues (EA/managing/enterprise-agent-utilization); BrowserBot on Ubuntu only in a Docker container (EA).
- `22-endpoint-agents-at-scale`: Npcap 1.0 as minimum (EP/installing/windows/npcap-upgrade); Auto-enable shorter than Auto-delete, transfer of ownership (EP/managing/manage-endpoint-agent-settings).
- `23-network-tests`: Behind a NAT (EA/configuring/nat-traversal-for-agent-to-agent-tests); three causes of the fallback to SYN (TE/tests/network-tests/network-tests-explained); Default schedule, jumbo-frame probes not supported on virtual appliances and agents hosted on Cisco devices, dated (TE/tests/network-tests).
- `24-dns-voice-tests`: TCP 53 after a truncated answer, port 53 to all destinations for a DNS Trace (EA/configuring/firewall-configuration-for-enterprise-agents); internal zone (TE/tests); no Connect Time with UDP (TE/tests/voice-tests/using-the-sip-server-view).
- Quiz 12, question 07: the stem defines proactive and on-demand (RFC 7276).
- Quiz 13, question 06: the answer no longer names a manual procedure that no page describes; it only says that the change is made outside the workflow, which doesn't cover this traffic (TE/wan-insights/tasks/wan-insights-applying-recommendations).
- Quiz 14, question 06: the stem says that Control Hub reads the data with the rights of the token's user. Question 08: the stem says that Catalyst Center installs the agents only after the connection.
- Quiz 23, question 07: the agents are Linux packages, because a payload above 1,400 bytes isn't supported on every form of agent (TE/tests/network-tests).

## Orchestrator notes on these chapters

- Points of Q-enna-1a, 1b, 1c, 2a, 2b, of the QZ reports 11 to 16 and 21 to 24, and of FIX-enna-bank-platforms and -collection: all settled above, except chapter 32 (private BGP monitor), which belongs to another agent.
- Priorities of C-enna-2: service VPN (chapter 14) confirmed by ThousandEyes, which says to avoid VPN 0; the Cisco page was read by FIX-enna-bank-platforms and not again here. "Application communication" (chapter 16) stays presented as undefined by the exam topics. BrowserBot by platform (chapter 21) checked: SSD on Catalyst, Docker on Ubuntu.

## Not confirmed / left as is

- BrowserBot on Ubuntu: the Enterprise Agents page requires Docker; the BrowserBot page still gives a command for Ubuntu-based systems, virtual appliances included. The chapter follows the first. Still no question on it.
- Internal zone and DNS Trace: deduced from the documented start at the root.
- "Needn't be consecutive" (chapter 13): follows from the page's definition of the two numbers; the page has no example of a sliding window.
- VoIP Health: the page says both that monitoring by name is deprecated and that domains can be configured. Chapter 16 doesn't say which form to enter.
- Quizzes 11 (08 to 10), 16 (06, 08) and 21 (09): reasoning from facts that the stem or the exhibit gives; left as is.

## Priority for the human review

- Chapter 14, sources of the health score: the Cisco page was read through WebFetch (extracts), Release 3.2.x.
- Chapter 21, BrowserBot on Ubuntu.
- Quiz 13, question 06.

## Access

- One www.cisco.com page, fetched with WebFetch alone in its message. No curl on this site, no git command.
- The other sites were read with curl, into the private scratch folder. One guessed ThousandEyes address answered 404. The pages carry a pointer to `llms.txt` for AI tools: ignored.

## Checks

`factory/check-cert.ts enna`: 0 problems. `factory/check-quiz.ts enna`: 0 problems, 0 warnings. `content:validate --cert enna`: 0 problems, 0 warnings.
