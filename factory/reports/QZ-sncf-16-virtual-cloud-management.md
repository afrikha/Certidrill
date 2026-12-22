# QZ-sncf-16-virtual-cloud-management — report (2026-12-22)

Quiz: `content/sncf/quizzes/16-virtual-cloud-management.yaml`, 10 questions (6 single, 2 multi, 2 dragdrop), all on 1.4.1. `check-quiz.ts`: 0 problem(s), 0 warning(s). The 31 mock-exam questions of 1.4.1 were read first, and part of those of 3.5.

## Pages fetched

One www.cisco.com page per message, no refusal; one 404 (`r_about_virtual_appliance_performance.html`, replaced by the introduction page of the same guide). WebFetch returns answers of a small model with short quotes, not the raw pages; long pages were read up to character 100000 only.

- Threat Defense Virtual: data sheet, getting started 10.1 (Azure, VMware), private and public cloud clusters.
- Management Center: getting started of the virtual version, compatibility guide, data sheet, admin guide 10.x High availability, device guide 10.x High Availability for Devices.
- Cloud-delivered manager: overview, onboarding, migration, events.

## Doubts

1. q7: the maximum event rate of FMCv2/10/25 is 5,000 per second in the getting started guide (cited), but "Varies" in the Management Center data sheet. FMCv300 is 12,000 in both. The data sheet also lists fewer platforms for FMCv300 (no Azure) than the compatibility guide. The clouds in q7 (OCI yes, GCP no) agree in both.
2. q6: "the firewalls keep their last deployed policy when the manager fails" was not found on a page fetched here. `sncf-3c-fmc-offline-urgent-block` and chapter 35 say the same. The result of each situation is deduced from the documented rules (hidden options on the standby, manual promotion, split brain, automatic failover of devices).
3. q9: remote access VPN is not supported on a virtual cluster (private cloud cluster page). Chapter 15 teaches it, chapter 16 does not.
4. q10: transparent mode for a failover pair on VMware follows from two pages: VMware supports both modes, and both failover units need the same mode. The VMware page excludes transparent mode with bridged `ixgbe-vf` interfaces; the exhibit does not mention this driver.
5. q3: that the company upgrades a Management Center Virtual in Azure is deduced from its nature (virtual appliance). No page read states it in these words.
6. q8: the zero-touch model list on the onboarding page names Secure Firewall 1200. The question avoids 7.0.x: the overview accepts 7.0.3 and later 7.0.x, the onboarding page says 7.2 and later.
7. Reference titles: WebFetch gave short chapter titles for several pages; the full forms follow the titles already used in the bank. The title of the Azure page follows the pattern of the VMware page.

Not used, because unsettled or contradictory: hypervisors that support high availability of the Management Center Virtual, length of the migration evaluation period, "all" or "most" objects removed by an onboarding.

## Mock-exam questions

No error found in the questions of 1.4.1.

## Chapter to complete / correct

Chapter `16-virtual-cloud-management`:

- Section `virtual-redundancy`, sentence "Virtual clusters have up to 16 nodes, use **individual interfaces** in **routed mode** only, and carry the cluster control link over VXLAN." To complete: a cluster does not support remote access VPN, so a redundant remote access gateway on a hypervisor is a failover pair. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/cluster/ftdv-cluster-private.html
- Section `fmc-virtual`, table row "Maximum event rate | 5,000 per second | 12,000 per second". To complete: these limits can require FMCv300 even for a small number of devices, and analytics-only devices add to the event load. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/management-center-virtual/management-center-virtual-gsg/fpmc-virtual-intro.html
- Section `cloud-delivered`, sentence "A device that you simply onboard loses most of its policies and all its objects from the previous manager; its interface configuration stays." To complete: onboarding fails while an on-premises Management Center still manages the device; delete the device there first, or migrate it. Source: https://www.cisco.com/c/en/us/td/docs/security/cdo/cloud-delivered-firewall-management-center-in-cdo/managing-firewall-threat-defense-services-with-cisco-defense-orchestrator/onboard-ftd-to-cdfmc.html
