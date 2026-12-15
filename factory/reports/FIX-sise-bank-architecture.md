# FIX-sise-bank-architecture — correction pass, SISE question bank, domain `architecture` (2026-12-15)

Scope: `content/sise/questions/architecture/` (68 files: sise-1a, sise-1b). Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged. No files were created or deleted. Checks: `npm run -s content:validate -- --cert sise` gives 681 files, 0 problem(s), 0 warning(s). The `--prefix sise-1` run gives 68 files, 0/0. `CERT=sise npx tsx factory/validate.ts --prefix sise-1` gives 0 problem(s). `npx tsx factory/check-quiz.ts sise 11-personas 12-deployment-sizing-ztp` gives 0/0.

Fetching: every Cisco page was read with WebFetch on 2026-12-15. curl to www.cisco.com was not used.

## Changed files

- `sise-1a-mnt-standby-promote.yaml`: the scenario is now planned maintenance. ise-mnt1 is still Connected, and the team changes the roles before the outage. Before, ise-mnt1 had failed and was shown Disconnected. The Administrator Guide (no automatic promotion of the secondary MnT) and the Installation Guide (automatic promotion) disagree on what happens after a failure, so the answer no longer depends on that. The explanation now quotes the documented manual role change and the automatic secondary/primary pairing. https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_deployment.html
- `sise-1a-node-group-coa-client.yaml`: removed the claim that "Cisco requires every node of a node group to be configured on the NAD as a RADIUS server and as a CoA client". It is not on the ISE 3.5 node group section. The explanation now rests on the IOS XE definition of the dynamic-author `client` entry. The explanation for option b was reworded. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radius.html
- `sise-1a-node-group-statements.yaml`: option a now uses the guide's wording: the node group "attempts to reset and recover" URL-redirected sessions, where before it said "a peer issues a CoA". Two distractors had explanations that the ISE 3.5 page does not support ("Layer 2 adjacency highly recommended", "no hard limit on the number of PSNs"). They were replaced:
  - b: "Enable MAR Cache Distribution must be checked". It is optional and requires MAR in the AD window.
  - c: "only PSNs in different data centers". Cisco recommends grouping PSNs on the same high-speed LAN.

  The second half of the explanation for option d, about load balancers, was removed because it was not confirmed. Same Administrator Guide page, plus the PSN ports page (TCP 7800). https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/install_guide/b_ise_Installation_Guide_35/b_ise_InstallationGuide_chapter_7/r_cisco_ise_policy_service_node_ports.html
- `sise-1a-deployment-type-match.yaml`: target t5 ("a design for 400,000 concurrent active sessions" → Large) tested the same decision as `sise-1a-sessions-sizing-large`, with the same answer. It now describes dedicated PAN and MnT pairs plus dedicated PSNs (still Large), and the explanation was updated to match. https://www.cisco.com/c/en/us/td/docs/security/ise/performance_and_scalability/b_ise_perf_and_scale.html
- `sise-1b-extra-small-psn.yaml`: Cisco pages contradict each other on Extra Small personas. The Installation Guide says PSN only, while the Performance and Scalability Guide offers ISELite standalone with all personas. The explanation no longer relies on "PAN and MnT not supported". It now relies on facts that both guides share:
  - PSNLite (300 GB, up to 12,000 sessions) suits a dedicated PSN.
  - Every role with the Administration or Monitoring persona needs at least 600 GB in production, and the exhibit shows 300 GB.
  - ISELite also needs 600 GB and supports only 1,000 endpoints.

  The answer is unchanged. The references are now the Performance and Scalability Guide and the disk space requirements page. https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/install_guide/b_ise_Installation_Guide_35/b_ise_InstallationGuide_chapter_2/r_disk_space_requirements.html
- `sise-1b-mnt-min-disk.yaml`: the explanation for option c said "1.2 TB is an OVA template size", which was not confirmed. It now says that 1.2 TB is within the recommended 600 GB–2.4 TB range. Disk space requirements page (above).
- `sise-1b-ova-reservation-limits.yaml`: in the explanation for option d, removed the unconfirmed reason ("because Administration and Monitoring nodes rely heavily on disk"). It keeps the documented "Shares option set to High". https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/install_guide/b_ise_Installation_Guide_35/b_ise_InstallationGuide_chapter_2/r_vmware_appliance_size_recommendations.html
- `sise-1b-nutanix-iso-only.yaml`: removed two unconfirmed claims:
  - the Nutanix CVM preparation step;
  - "Nutanix AHV has no CPU reservation feature", from the explanation for option c, which now rests on Cisco's warning against OVA import.

  https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/install_guide/b_ise_Installation_Guide_35/g_systemrequirements/r_hardwareandvirtualappliancerequirements.html
- `sise-1b-sns3855-one-disk.yaml`: the explanation for option b said "Cisco does not support adding memory, processors or storage to an SNS appliance". That is not in the 3.5 release notes or on the hardware page. It now cites the Performance and Scalability Guide builds: 4 SED drives in RAID 10 for PAN/MnT, and 1 NVMe drive for PSN only. The answer (PSN or pxGrid on a single drive) is confirmed in the 3.5 release notes.
- `sise-1b-disk-grow-reinstall.yaml` and `sise-1b-kvm-disk-settings.yaml`: removed "the installer may not recognize/detect all the space" from the explanations, because it was not confirmed. They keep the documented single-disk rule. Disk space guidelines page and hardware page.
- `sise-1b-ztp-mgmt-interface.yaml`: the explanation for option a no longer states that `reset-config` can change the management interface, which was not confirmed on a 3.5 page. It now says only that a CLI change after installation is a manual step. https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/install_guide/b_ise_Installation_Guide_35/b_ise_InstallationGuide_chapter_4/t_zerotouchprovisioning.html
- `sise-1b-ztp-hyperv-iso.yaml`: the explanation said that the other ZTP settings are the same on Hyper-V. That was not on the page and was removed. The explanation now quotes the Hyper-V note in full (.iso, Generation 2, no .img). ZTP page.
- `sise-1b-ztp-img-vs-userdata.yaml`: removed the unsourced advice to unmap the stale image. ZTP page.
- `sise-1b-ztp-appliance-vmedia.yaml`: rewritten, with the same id, objective 1.4.1, single, difficulty 2 and the same exhibit layout. It was a near-duplicate: three questions tested "SNS appliance → .img as virtual media in Cisco IMC" with the same answer (this one, `sise-1b-ztp-order-appliance` and `sise-1b-dd-ztp-delivery`). It now tests where ZTP installation logs are monitored. During ZTP, Cisco says to enable and use the serial console. On an appliance, the KVM console can be used only once the setup prompt appears. ZTP page.

## Review / FIX notes checked with no change needed

- **Secondary MnT promotion.** Rechecked. The Installation Guide node types page says the secondary "automatically becomes the primary Monitoring node". The Administrator Guide says that "after the primary node fails, the secondary node does not become the primary node", and that deregistering the primary makes the standby primary. No answer in the bank depends on it any more (see mnt-standby-promote above). sise-1a-dedicated-mnt and sise-1a-pan-monitoring-persona use only the documented None role.
- **Extra Small VM.** Only sise-1b-extra-small-psn uses it (see above). sise-1b-aws-psn-instance does not depend on it.
- **ZTP configuration keys.** The ZTP 3.5 page documents `SkipIcmpChecks=true`, `SkipDnsChecks=true` and `SkipNtpChecks=true` in that form, says that "The default value for each flag is false", and documents the `management_interface` attribute (new in 3.5) and `guestinfo.ise.ztp`. These are the only keys the bank uses (sise-1b-ztp-skip-icmp, sise-1b-ztp-ntp-sync-failed, sise-1b-ztp-mgmt-interface, sise-1b-dd-ztp-delivery, sise-1b-ztp-input-methods). No other key, and no `.conf` exhibit, appears.
- **Reimage after decreasing RAM or CPU** (chapter 12 note). The rule is confirmed on the 3.5 "Virtual machine size recommendations" page: "If you decrease the RAM or CPU allocation for a VM, you must reimage Cisco ISE with the new VM configuration". The back-up/re-image/restore steps are on the "Disk space guidelines" page. sise-1b-vm-shrink-reimage was left as is.
- **Red Hat OpenShift 4.19 and later.** The hardware page and the release notes say OpenShift uses the ISO and "Deploying Cisco ISE using OVA templates is not supported". sise-1b-hypervisor-support option b is correct as written.
- **Exhibits.** These were checked line by line against the fetched pages:
  - the VM and appliance boot menus;
  - the "missing or improper" and "Sync with NTP server failed" blocks;
  - the `show tech | begin "disk IO perf"` output (only the values differ);
  - the Virtual Machine Resource Check lines;
  - the `show tech-support | include sse4_2` check.

  The IOS XE exhibit uses `aaa group server radius`/`server name` and `aaa server radius dynamic-author`/`client … server-key`, which are on the 17.15 RADIUS page. The GUI excerpts (Deployment list, PAN Failover, General Settings, VM settings) are labelled excerpts, not command output.
- **Figures rechecked.** Every figure that depends on a patch level was avoided.
  - Performance and Scalability Guide:
    - small up to 50,000 and medium up to 150,000 sessions;
    - medium: 8 nodes, with 6 PSNs, or 4 PSNs plus 2 pxGrid/SXP;
    - large: 4 pxGrid nodes, and Dedicated MnT;
    - 300 ms latency;
    - Calling-Station-ID stickiness;
    - separate TACACS+ deployment, and 25 % RADIUS rate on a mixed PSN;
    - 200 TPS PEAP on 3855;
    - 3855/3895 at 100,000/50,000 sessions, and the "no additional value" sentence for 3795/3895;
    - SNS 3700/3800 specifications;
    - "Avoid using standalone deployment in production";
    - an additional PSN/pxGrid/health check node in a small deployment.
  - Installation Guide:
    - OVA reservations (3815 32 vCPU/64 GB, 3855 48/128, 3755 40/96);
    - 50/300 MB/s disk I/O;
    - KVM virtio/none/native/RAW;
    - 60 % MnT log share (the arithmetic in sise-1b-mnt-log-retention-disk was rechecked: 1,024 GB gives about 614 GB, or about 204 days);
    - disk minimums;
    - snapshots;
    - Nutanix OVA warning.
  - AWS pages:
    - instance types and their release support;
    - Layer 3 only (DHCP SPAN);
    - no IP change, no NIC bonding, key-pair SSH, no upgrade workflow, below 300 ms.
  - Administrator Guide:
    - PAN failover (three nodes, nonadministration health check node, location recommendations, 10-minute default period and 20 minutes in total, blocked operations, no fallback);
    - PAN-down feature table;
    - Make Primary and Register;
    - DNS and same-version prerequisites;
    - certificate trust at registration;
    - Promote to Primary and Syncup;
    - internal CA backup and restore;
    - session services and CA/EST;
    - Device Admin, Passive Identity and SXP options;
    - pxGrid active/active with 2 to 4 nodes;
    - deregistered PSN data;
    - corrupted-PAN procedure;
    - RADIUS Session Directory.
  - Installation Guide, medium and small deployment pages: no PSN on Administration/Monitoring nodes; split deployment sizing.
- **Reference titles.** Every title matches the fetched page title in full. No change was needed.
- **Near-duplicates kept** (different decisions):
  - sise-1a-auto-failover-third-node (third node needed), sise-1a-health-check-statements (eligibility and blocked operations) and sise-1a-health-check-two-dc (placement);
  - sise-1b-hypervisor-support (which platform takes the OVA) and sise-1b-nutanix-iso-only (what to do on Nutanix);
  - sise-1b-dd-sns3800-specs (appliance hardware) and sise-1b-vm-vcpu-sns3815 (VM equivalent);
  - sise-1b-ztp-order-appliance (sequence) and sise-1b-dd-ztp-delivery (method per platform).

## Not confirmed / left as is

- **sise-1a-standalone-production.** The Performance and Scalability Guide says "Avoid using standalone deployment in production environments", but it also offers ISELite, a standalone node for small offices of up to 1,000 endpoints. The answer quotes the first sentence and the stem does not mention ISELite. A human reviewer may want to decide whether ISELite should be named.
- **sise-1b-sns3855-one-disk.** The release notes recommend "the PSN or pxGrid persona" on a single-drive SNS 3855, but the Performance and Scalability Guide lists the single-drive build as "PSN only". The correct option follows the release notes and no option asks about pxGrid alone. This was left as is.
- **sise-1b-disk-io-read-fail.** Cisco's example output fails both thresholds. The exhibit has a passing write value and a failing read value, under the same WARNING lines. It is assumed that the same warning block is printed when only one threshold fails; this was not confirmed.
- **sise-1a-aws-dhcp-span.** The statement that SNMP Query uses UDP 161 (explanation for option d) was not refetched on an ISE 3.5 page. It is a standard SNMP port and does not decide the answer.
