# QZ-wlcor-65-platform-integrations — end-of-chapter quiz (350-101 WLCOR v1.0), 2026-12-23

## Result

- 10 questions in `content/wlcor/quizzes/65-platform-integrations.yaml`, all for 6.4.1.
- Types: 5 single, 3 multi, 1 dragdrop, 1 ordering. The correct answer is the only longest option in 1 of 5 singles (03, by one character). Right answers of the singles: a, d, b, c, a.
- `npx tsx factory/check-quiz.ts wlcor 65-platform-integrations` → 0 problem(s), 0 warning(s).

## Sources (read 2026-12-23)

- `www.cisco.com` with WebFetch (extracts): integration of ISE with Catalyst Center (3.1.x), Intelligent Capture (2.3.7.x), Cisco Spaces configuration for controllers (characters 0 to 100,000 of 126,115), note 221055 (CWA flow), note 217044 (telemetry, read for quiz 62).
- `documentation.meraki.com` with `curl`: connection of a 9800 to the dashboard, provisioned configurations, requirements and design guide of Cloud Monitoring, integration with Cisco Spaces.

## Doubts and choices

- **05, 09 and 10**: the port TCP 25103 and its direction come from the chapter and from the bank question `wlcor-6d-cc-telemetry-firewall-rule`. The extract of note 217044 read today speaks of the push of the telemetry, not of the port. To confirm at the human review.
- **01 and 06**: the effects of a broken link follow the table of the chapter and the role of each platform. No Cisco page gives this table.
- **08**: the ISE page says that devices are pushed to ISE when they are provisioned and assigned to a site where ISE is the AAA server. `wlcor-6d-cc-controller-missing-in-ise` asks for the action on one controller, this question asks for a selection with three conditions.
- **07**: the Meraki page gives the three stages, and says to claim the controller after its connection. The stem fixes the moment of the claim. It speaks of an appliance, because a 9800-CL has a temporary Cloud ID.
- **04**: the names of the user and of the access lists are those of the Meraki page.
- **Changed**: a question on ERS and pxGrid was planned, then replaced. The two pages of developer.cisco.com used by the bank return only the general DevNet page to `curl`, so they couldn't be read.
- Not tested: ISE outage for connected clients, return of positions from Spaces to Catalyst Center, proxy for Direct Connect, minimum releases, ports of the Spaces Connector, user context for wired clients.

## Access

- The calls to www.cisco.com were made with WebFetch, one alone in each message (note 221055 and note 217044 too). No `curl` on that site.
- The pages of developer.cisco.com answered 200, without their documentation text. No refusal, no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- `65-platform-integrations`, table of Cisco Spaces, row "Transport to the cloud | HTTPS | HTTPS, a proxy is possible": wrong by omission, Direct Connect also accepts a proxy (point already raised by the bank review; this page was not read again today). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_cmx_cloud.html
- Same chapter, sentence "The dashboard writes the commands that it needs (NETCONF, a user, access lists, telemetry) and puts them back if you delete them.": the pages read today confirm the first part. For the second part, the page only says that a change of `ip http authentication` is overwritten. To confirm or to narrow. Source: https://documentation.meraki.com/Wireless/Cloud-Managed_Hybrid_Operating_Mode_for_Catalyst_Wireless_LAN_Controllers/Cloud-Managed_Hybrid_Operating_Mode_for_Catalyst_Wireless_LAN_Controllers_Dashboard_Provisioned_Configurations
- Same chapter, sentence "it **creates the device in ISE**": add that a device that is only assigned to the site, but not provisioned, isn't created. Source: the ISE integration page linked in the chapter.
