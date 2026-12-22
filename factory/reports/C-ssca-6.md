# C-ssca-6 — COURSE, SSCA (300-740 v2.0), English only

Files: `content/ssca/course/chapters/44-casb.en.md` (4.4.1), `45-resource-connectors-ipsec-backhaul.en.md` (4.5.1), `46-branch-connectivity.en.md` (4.5.2), `47-vpn-as-a-service-ise.en.md` (4.6.1). 2,199, 2,119, 2,116 and 2,079 words (`wc -w`). `check-cert` and `content:validate`: 0 problems in these chapters.

## Sources (read 2026-12-22)

`course.yaml` was not edited: the references are for the orchestrator to copy. `CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`

**44**: `CSA`app-risk-profiles-intro/manage_app_risk_profiles.html ; `CSA`app-reports-intro/app-discovery-report.html ; `CSA`app-reports-intro/third-party_apps_report.html ; `CSA`internet-saas-resource-intro/manage-application-lists.html ; `CSA`internet-saas-resource-intro/manage-tenant-controls.html ; `CSA`internet-access-rules-intro/add_an_internet_access_rule.html ; `CSA`cloud-malware-protection-intro/manage_cloud_malware_protection.html ; `CSA`cloud-malware-protection-intro/cloud_access_security_broker_protection_for_google_drive_and_microsoft_365.html ; https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/tenant-restrictions ; https://learn.microsoft.com/en-us/entra/external-id/tenant-restrictions-v2

**45**: `CSA`manage-network-infrastructure-intro/manage-network-connections.html ; `CSA`resource-connectors-groups-intro/manage_resource_connectors_and_connector_groups.html ; `CSA`resource-connectors-groups-intro/troubleshoot_resource_connectors_and_connector_groups.html ; `CSA`manage-network-infrastructure-intro/manage-network-tunnel-groups.html ; `CSA`manage-network-infrastructure-intro/routing-options-and-guidelines.html

**46**: `CSA`network-tunnels-by-device-intro/configure-network-tunnels-by-device.html, `.../configure-tunnels-with-cisco-isr.html`, `.../configure_automatic_tunnels_with_catalyst_sd-wan_overview.html`, `.../configure-tunnels-with-cisco-catalyst-sd-wan.html`, `.../enroll-meraki-sd-wan-sites-with-meraki-auto-vpn-tunnels.html` ; `CSA`connections-private-destinations-intro/manage_branch_connections.html ; `CSA`basic-network-setup-intro/manage_internal_networks.html ; `CSA`advanced-user-config-intro/manage_ip_surrogates_for_user_authentication.html ; https://www.cisco.com/c/en/us/support/docs/security/secure-access/225610-configure-secure-access-with-secure.html ; https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/SASE/Getting_Started/Cisco_SASE:_Sites_Connectivity ; https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/SASE/Getting_Started/Cisco_Secure_Access_Integration_-_Design_Best_Practices ; https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/Security_Service_Edge_Integrations/Cisco_Secure_Access_Meraki_SD-WAN_Configuration_Guide

**47**: `CSA`vpns-and-proxies-intro/manage-virtual-private-networks.html ; `CSA`vpn-on-secure-client-intro/manage_virtual_private_networks_on_cisco_secure_client.html ; `CSA`secure-access-integrations-intro/integrate-ise.html ; https://www.cisco.com/c/en/us/support/docs/security/secure-access/221882-configure-secure-access-for-ra-vpnaas-po.html ; https://www.cisco.com/c/en/us/support/docs/security/secure-access/221887-configure-secure-access-for-ra-vpnaas-wi.html

## Point of the pipeline notes that is now settled

**Overlapping subnets behind resource connectors.** The page `manage-network-connections.html` compares both methods: for connectors, "Supported when the resource is defined and accessed by FQDN"; for tunnels, "See network tunnel documentation for your deployment design". The tunnel group page gives NAT for overlapping address spaces. Chapter 45 teaches both. The note "No question on overlapping subnets behind resource connectors" can be lifted by the orchestrator; a question must then say that the resource is defined and accessed by FQDN.

## Doubts (no question should depend on them)

1. **App risk profile, "blocks" or "restricts".** The rule page says that the profile restricts the destinations of the rule; the profile page gives an example where a profile that allows only FedRAMP-compliant applications makes the rule block the others, without naming the rule's action. Chapter 44 teaches a Block rule whose profile matches the risky applications. No question on an Allow rule with a profile.
2. **Tenant controls, mechanism.** The Cisco page does not describe header insertion as a feature; it comes from Microsoft's pages, and only for Microsoft 365. Do not generalize it to Slack, Dropbox or YouTube. "The provider refuses" is on Cisco's page ("blocking happens at the vendor level"); YouTube behaves differently (redirection to the block page on direct access).
3. **PFS.** The tunnel group page lists PFS as not allowed in phase 1 and allowed in phase 2, with rekey failures possible; the Catalyst SD-WAN page sets it to none. Not taught in chapter 45.
4. **DPD on IOS XE.** The ISR page shows `dpd 10 3 periodic`, while the tunnel group page advises matching 156 seconds. The `dpd` line is left out of the exhibit.
5. **Catalyst SD-WAN.** The automatic tunnels page covers branch-to-internet traffic only, with NAT on the tunnel group; the template page says static routing only. Private access through Catalyst SD-WAN tunnels is not taught. The option name reads "Fail Back to Routing" in the extract: chapter 46 describes it without a name in bold.
6. **Meraki.** The older design guide asks to disable hub-to-hub communication, the current page requires hub mesh: only the current page is used, and hub mesh is not mentioned in the chapter. Default route management for spokes is in early access: left out. "Internet traffic exits locally" for a hub without the default route is what follows from "all known prefixes except the default route"; the page does not say it in those words.
7. **After a compliant posture result**, the tech notes enable CoA so that ISE can change the session, but their verification steps also say to connect again after installing the agent. Their type of CoA is not named. No question on "does the user have to reconnect?".
8. **RADIUS attributes.** Only the downloadable ACL and the redirection are confirmed for Secure Access. Filter-Id, Class and group policy were found on ASA and Threat Defense pages only: not taught.
9. **Private access rule for ISE.** The help page requires a rule from the region's IP pool to ISE for one type of network tunnel ("CNHE"); the tech note asks to allow VPN users to ISE as a private resource. Chapter 47 teaches the second.
10. **ISE network device address.** The tech notes say "Management Interface" of the region, the current help says "System IP pool" for the source of RADIUS. The chapter uses the current name. The user interface may show other words.
11. **SGT in rules.** The ISE integration page contradicts itself on SGTs as destinations: the chapter says sources only as an example.
12. **Tech notes 221882 and 221887** are from 2024.

## Illustrative content

Application names, volumes, group names, addresses and rule tables in the exhibits are invented; the column layout is ours. In the IOS XE exhibit, the `crypto ikev2 proposal` lines are rebuilt from the `show crypto ikev2 proposal` output of Cisco's page, and the `deny` line of the access list is ours (usual policy-based routing practice).

## Process notes

- **Rule not respected once:** one message held a `www.cisco.com` fetch (CASB protection page) together with a local shell command. Every other `www.cisco.com` fetch was alone in its message. No `curl`, no sub-agent, no refusal of access.
- WebFetch returns extracts, partly paraphrased. Pages were read from an offset to skip the menu, so the first lines of some articles may have been missed.
- No instruction addressed to an AI was seen in the pages.
- Not covered for lack of space: DLP by API (chapter 43), machine tunnels, per-app VPN, proxy settings of the VPN profile, import of an ASA configuration, BGP route filters and summarization.
