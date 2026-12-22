# QZ-dcai-38-nexus-dashboard-ai-fabrics — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/38-nexus-dashboard-ai-fabrics.yaml`, all on 3.3.1: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct option is the longest in 1 of the 6 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- www.cisco.com through WebFetch, one call per message, read as extracts:
  - AI Data Center Routed fabric settings 4.3.1 (characters 0–200,000 of 285,874);
  - Creating Fabrics and Fabric Groups 4.3.1 (characters 0–100,000 of 221,547);
  - Working with Inventory 4.1.1 (characters 0–100,000 of 166,580);
  - NX-OS 10.6(x) unicast guide, dynamic load balancing.
- The AI VXLAN settings page and the release notes were not read again, and are not cited.
- No site refused access. No page contained instructions for an AI.

## Doubts

1. Exhibits are invented from documented fields. They are tables, not screens. Nothing was tested in Nexus Dashboard.
2. Questions 3 and 7 rest on the inventory article of release 4.1.1 (no 4.3.1 address known). Question 7 names no release.
3. Question 10: the extract of the 4.3.1 page says that the AI Settings step appears in Advanced mode only, while its description of the workflow is not clear on this point. Plan 1 (Default mode with a user-defined policy) is wrong in both cases, because Default supports only in-band telemetry. No question asks which mode shows the AI Settings step.
4. Question 10: the stem says that the predefined 400G policy does not match DSCP 40, so the default value (26 or 24-31 according to the page) does not matter.
5. Question 9: "ECN marking starts at the WRED minimum threshold" is the general behavior of WRED with ECN. The settings page only names the field.
6. Not used: AI monitored fabric type, default RoCEv2 DSCP, supported switch models, `show` commands.

## Chapter to complete / correct

`38-nexus-dashboard-ai-fabrics`
- Section `bgp-as-modes`, sentence "AI Routed fabrics can also run SONiC switches: greenfield only, IPv4 underlay, out-of-band management, and only the spine, leaf and border roles.": add Multi-AS as the only supported mode, telemetry always on, no freeform configuration, no HSRP or VRRP, no mix of SONiC and other images in a fabric. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-routed.html
- Section `build-workflow`, sentence "**AI Settings.** This step exists only for AI fabrics: the QoS policy and dynamic load balancing.": to check on the page, and complete: the extract read today places this step in Advanced mode only. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/creating-lan-aci-fabrics-and-fabric-groups.html
- Same section, "**Default** asks for the minimum: name, location, BGP ASN, license tier, telemetry, security domain.": say that Default supports only in-band telemetry collection. The extract also places the security domain in Advanced mode: to check. Same page.
- Same section, table row "**Bootstrap (POAP)**": add the prerequisites (Enable Bootstrap and a DHCP service in the fabric settings) and the steps (select Bootstrap, IP address and hostname, wait for the end of POAP, role, Recalculate and deploy). *Preserve Config* is selected by default in Discover. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-411/working-with-inventory-lan-ipfm.html
- Section `choose-fabric-type`, table row "**AI Routed** … plain IP routing is enough" and the key point "AI Routed = eBGP Clos, one tenant": the settings page of the AI Routed type mentions an "Enable EVPN VXLAN Overlay" option and an "EVPN" tab ("This field is available if you did not select the Enable EVPN VXLAN Overlay option above"). To check whether the option exists for this type; if it does, "one tenant" is a recommendation and not a limit. First page above. The mock-exam questions `dcai-3d-nd-tenants-overlay` (option a) and `dcai-3d-nd-dd-fabric-type` keep their best answer, but the explanation of option a would need a nuance. No question of this quiz depends on it.

No mock-exam question found wrong. No git command, no sub-agent.
