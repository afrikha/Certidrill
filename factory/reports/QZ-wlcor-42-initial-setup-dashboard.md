# QZ-wlcor-42-initial-setup-dashboard — quiz of chapter 42 (350-101 WLCOR v1.0), English only

Date: 2026-12-23. File: `content/wlcor/quizzes/42-initial-setup-dashboard.yaml`, 10 questions, all for 4.1.1.

- Types: single 6, dragdrop 2, multi 1, ordering 1. Positions 6-10: multi, dragdrop, ordering, single, dragdrop.
- Right answers of the singles: b, d, c, a, b, d. The right answer is the longest option in 0 of 6 (one tie).
- Check: `npx tsx factory/check-quiz.ts wlcor 42-initial-setup-dashboard` → 0 problems, 0 warnings.

## Sources read (documentation.meraki.com, `curl`, text read directly)

Organization structure, account and organization, creating networks, cloning, combined networks, templates, inventory, moving devices, static address, upstream firewall rules, regulatory domains, SSID availability, administrators and permissions (tag section).

## Doubts

1. **Question 6.** The templates page lists which wireless options can be overridden (SSID name and state, access control in part, radio settings, availability). It doesn't say whether an override concerns one option or a whole page. The two right answers concern SSIDs without any local change, so the answer is the same in both cases.
2. **Question 10.** AP1 to AP4 are facts written for the question, not a copy of a dashboard page. For AP2, the page says that a VLAN in the static setting makes the access point tag its traffic, and that an access point that can't reach its gateway falls back to DHCP.
3. Not tested: default account of the local status page (the static address page still gives the older one), tunnel port by model, cloning of an organization.

## Close to mock-exam questions, with another decision

- 08 and `wlcor-4a-prepare-empty-network` / `wlcor-4a-default-ssid-on-air`: here, the order imposed by these facts.
- 06 and `wlcor-4a-clear-override-combined`: which changes arrive, against how to clear an override.
- 10 (AP2) and `wlcor-4a-static-address-without-vlan`: the opposite case.

## Access

No www.cisco.com page was needed. No refusal, no instruction addressed to an AI. No git.

## Chapter to complete / correct

- `42-initial-setup-dashboard`, section "Organization, network and device": "You can't copy a configuration from one organization to another" agrees with the structure page (https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Organizations_and_Networks/Meraki_Dashboard_Organizational_Structure). But the cloning page says that a service provider can create a new organization by cloning an existing one: administrators, templates, branding, region and licensing model are copied, not the networks, devices or licences (https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Organizations_and_Networks/Cloning_Networks_and_Organizations_in_Dashboard). An exception to add in a few words.
- Same chapter, section "Templates and tags": the list of local overrides ("the name and state of SSIDs, SSID availability and the radio settings") could add a limited part of access control (encryption and splash page). Source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Organizations_and_Networks/Managing_Multiple_Networks_with_Configuration_Templates
- Same section: device tags are case sensitive for SSID availability. Source: https://documentation.meraki.com/Wireless/Operate_and_Maintain/How_Tos/Features_and_Integrations/SSID_Availability
