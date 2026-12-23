# Q-ssca-3c — QUESTIONS, SSCA (300-740 v2.0), domain policies, 2026-12-22

## Result

- 55 questions in `content/ssca/questions/policies/`, prefix `ssca-3c-`: 3.6.2 = 22, 3.7.1 = 14, 3.7.2 = 19.
- Types: 40 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty: 14 easy, 27 medium, 14 hard. 28 questions have an exhibit.
- `CERT=ssca npx tsx factory/validate.ts --prefix ssca-3c-` → 0 problem(s).
- Singles: right answer a 10, b 9, c 10, d 11; it is the longest option in 8 of 40.
- 3.6.2: 11 Meraki MX, 6 Threat Defense, 4 Catalyst SD-WAN, 1 comparison of the three.

## Sources (read 2026-12-22)

- Meraki, pages read in full (curl, its own User-Agent): firewall processing order, Layer 3 rules, MX firewall settings, site-to-site firewall behavior, Auto VPN settings, group policies, content filtering, Secure Access design best practices.
- Cisco, WebFetch (extracts, not raw pages): Secure Workload 4.0 user guide (policy lifecycle, inventory, deploy agents, enforce policies with agents), Management Center integration guide, microsegmentation use case, 3.8 connectors page; Threat Defense 10.x access control rules; Secure Firewall SD-WAN deployment guide; Catalyst SD-WAN 26.x enterprise firewall; Secure Access help, Catalyst SD-WAN integration.
- MITRE ATT&CK mitigation tables of T1021.001, T1021.002, T1021.004 and T1080.

## Doubts and choices

- **`ms-aws-policy-set`, `ms-aws-vpc-open`**: the cloud sections of the 4.0 connectors page are beyond the text that WebFetch returns. The references are the 3.8 page; a search extract attributed to the 4.0 page confirms the AWS facts (ALLOW policies only, DENY catch-all, workspace enforced first). FIX pass: reread on a 4.0 page. No question on what happens to the existing security groups: 3.8 says removed, 4.0 extracts say backed up and restored.
- **`lm-waf-mode-deny-wins`, `ms-wfp-mode-reasons`**: documented for 4.0, close to an exam trap of chapter 35 with another scenario.
- **`meraki-hybrid-spoke-path`**: the page is marked as a draft by Meraki and changes quickly; the roles (cloud spoke, hybrid spoke) are its words.
- **`cat-geolocation-ipv6`**: documented for the 26.x guide; may change with a release.
- **`mx-default-route-hub-rules`** asks only for the cause: Meraki says that the source of an outbound rule must match a local subnet, so the exact repair on the hub isn't documented for a spoke subnet.
- Statefulness of group policy and Layer 7 rules on the MX changes with firmware 26.1: no question depends on it.
- Destination SGT on Threat Defense: the extract of the 10.x page calls SGT objects source-only; not tested.
- Batch 3d replaced its drafts that tested the same decision as 3c (virtual address and effective provider, ownership scope of a filter, Windows filter on Linux servers, deny in one direction, second enforcement after a removal): these subjects are only in 3c. `lm-smb-absolute-pair` and `lm-jump-server-priority` both use the priority inside a rank, with different traps.
- Close to ENCC: `cat-inspection-needs-inspect` with `encc-4c-dd-inspection-profile`.
- Subjects read but in no batch, usable by the quiz of chapter 35: Istio sidecar ports, **Review query change impact**, Azure subnets without a network security group.

## Process notes

- **Rule not respected once:** one message held a `www.cisco.com` WebFetch (policy lifecycle page) and a shell command that read attack.mitre.org. Every other `www.cisco.com` fetch was alone in its message; none used curl.
- No access was refused. A few wrong addresses returned 404. No instruction addressed to an AI was seen in the pages.

## Chapter to complete / correct

- **34-edge-application-policy**, section Meraki MX, "It applies to every MX network in the VPN, so restrict its source, and it filters outbound traffic only.": add that the MX therefore can't block sessions that an IPsec VPN peer starts. Source: https://documentation.meraki.com/SASE_and_SD-WAN/MX/Design_and_Configure/Configuration_Guides/Site-to-site_VPN/Site-to-site_VPN_Firewall_Rule_Behavior
- **34**, section Meraki MX: add the hub used as default route (spoke traffic is evaluated against the hub's outbound Layer 3 rules), cellular failover rules (separate, after the Layer 3 table) and FQDN rules (learned from unencrypted DNS that crosses the MX). Source: https://documentation.meraki.com/SASE_and_SD-WAN/MX/Design_and_Configure/Configuration_Guides/Firewall_and_Traffic_Shaping/MX_Firewall_Settings
- **34**, same section: add that the exit hub applies no content filtering or IPS blocking to VPN traffic. Source: https://documentation.meraki.com/SASE_and_SD-WAN/MX/Design_and_Configure/Configuration_Guides/Site-to-site_VPN/Site-to-Site_VPN_Settings
- **34**, same section: add group policies (a VLAN policy becomes the network default for client policies). Source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Creating_and_Applying_Group_Policies
- **34**, same section: add that content filtering doesn't see QUIC (deny UDP 80 and 443). Source: https://documentation.meraki.com/SASE_and_SD-WAN/MX/Operate_and_Maintain/Content_Filtering_and_Threat_Protection/Content_Filtering
- **34**, "With spokes connected to the cloud, spoke-to-spoke traffic takes the cloud path and is inspected there.": add that a hybrid spoke with an MX hub in its list reaches this hub directly, without the cloud firewall. Source: https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/SASE/Getting_Started/Cisco_Secure_Access_Integration_-_Design_Best_Practices
- **34**, section Threat Defense, "Policy-based routing selects the exit interface": add the trusted DNS servers needed to recognize applications, and the user group criterion. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/cvd/secure-firewall-sdwan-deployment-guide.html
- **34**, section Catalyst SD-WAN: add that IPv6 rules have no geolocation, FQDN or identity condition. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/app-aware-firewall.html
- **35-secure-workload-segmentation**, "**Without an agent**, Secure Workload can enforce through other points": add ALLOW policies only with a DENY catch-all for AWS (3.8 connectors page, to confirm for 4.0), and for the Management Center the Merge and Override modes, the option **Use Secure Workload Catch All** and the overwriting of manual changes. Sources: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/3_8/cisco-secure-workload-user-guide-on-prem-v38/connectors.html and https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/integration/fmc/cisco-secure-workload-and-fmc-integration-guide.html
- **35**, table of the enforcement mechanisms, "existing rules can be kept with **Preserve Rules**": add that they are cleared when the option is disabled, and add the broadcast and multicast options and the Istio sidecar ports. Source: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/deploy-software-agents.html
- **35**, section on policy elements: add the effective query of a child scope (AND with the queries of its parents) and **Review query change impact**. Source: https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-inventory-for-secure-workload.html
