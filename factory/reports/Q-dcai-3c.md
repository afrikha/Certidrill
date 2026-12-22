# Q-dcai-3c — QUESTIONS, DCAI, `deployment` (2026-12-22)

41 questions in `content/dcai/questions/deployment/`, prefix `dcai-3c-`: 11 for 3.2.3, 10 each for 3.2.4, 3.2.5 and 3.2.6. Types: 30 single, 7 multi, 3 dragdrop, 1 ordering. Difficulty: 10 / 21 / 10. 19 questions have an exhibit. The correct option is the longest in 7 of the 30 singles. Check: 0 problem.

## Sources and access

- Intersight Help Center (Chromium, shadow DOM): server policies (storage, LAN connectivity, Ethernet adapter, QoS, network control, scrub, boot order), domain policies (System QoS, Flow Control, NTP), standalone mode policies, fabric interconnects, servers, IMM configuration guide (vNIC templates), data collection.
- www.cisco.com through WebFetch, read as extracts: UCS Manager 4.3 QoS chapter, VIC guide (RoCEv2 and guidelines), X210c M8 servicing chapter, AI POD training design guide (characters 0 to 100,000 of 235,327).
- RFC 8633 (extracts), Slurm Quick Start Administrator Guide.
- An old address of the Cisco NTP best practices note answers 404. RFC 8633 was used instead. No site refused access.
- Capacities, bandwidth shares, unit conversions, watchdog products, queue counts and the corrected times were recomputed by script or by hand.

## Doubts

1. All exhibits are invented from documented fields. Policies are shown as tables, not as screens. No configuration was tested.
2. `qos-silver-weight`: "weight / sum of the weights" is a deduction (the Help Center says only "proportional bandwidth" and calculates the percentage). The exhibit gives the formula.
3. `qos-cos3-conflict`: unique CoS values come from Intersight; the re-marking to 0 and the reserved FCoE class come from the UCS Manager guide.
4. `qos-trust-host-cos`: the Help Center text on this field is short. That an untrusted vNIC takes the class of its policy follows chapter 35.
5. `qos-class-mtu`: no page read says in one sentence that a vNIC MTU above the class MTU causes drops. The UCS Manager guide says that the overall MTU must not surpass the class MTU "to prevent packet drops".
6. `lan-backend-nic-not-vic`: the Help Center speaks of the VIC interfaces and the design guide of third-party backend NICs. The conclusion is a deduction (also noted for chapter 37).
7. `lan-template-override` tests only a setting marked Overridden and a setting without override. For a setting where override is allowed but not used, the server policies page and the IMM tutorial do not say the same thing: no question on it.
8. `ntp-c8xx-three-servers`: the page has a "UCS Server Standalone C8XX" tab with a limit of three servers. The question does not name the C885A M8, because what Intersight supports on it is dated.
9. RoCEv2 values on Linux: the extract of the VIC guide read today gives 256 queue pairs and 2 resource groups; chapter 37 gives 1024 and 8. No question uses them. To check on the full page.

## Chapter to complete / correct

`35-ucs-domain-profile-qos-ntp`
- Section `ntp`, table row "At least **one**, at most **four**, by address or host name": add that a standalone C8XX server accepts at most three, and C2XX/4XX four. https://intersight.com/help/saas/resources/intersight_standalone_mode_policies
- Section `ntp`, after "Use the same servers for fabric interconnects, switches, hosts and log collectors, and three or four of them…": RFC 8633 recommends at least four independent and diverse sources; two sources that disagree cannot be separated. https://www.rfc-editor.org/rfc/rfc8633.html
- Section `ntp`, after "Linux on the GPU nodes needs its own NTP client, with the same sources.": MUNGE, used by Slurm, needs synchronized clocks on all the nodes. https://slurm.schedmd.com/quickstart_admin.html
- Section `ntp`: PTP is a separate function, enabled in the Ethernet Adapter policy, on VIC 15000 only and on one vNIC per adapter at a time. https://intersight.com/help/saas/resources/server_policies

`36-power-storage-policies`
- Section `drive-groups`, after "The Tri-Mode M1 24G controllers do not support the global type and accept only one dedicated spare per group.": they also refuse the access policy and disk cache settings, and accept only two pairs of read and write policies (Always Read Ahead with Write Back Good BBU, No Read Ahead with Write Through). https://intersight.com/help/saas/resources/server_policies
- Section `drive-groups`, after "before reuse, erase the drives explicitly.": the Scrub policy (Disk option) does it when the server profile is unassigned, in Intersight Managed Mode. Same page.

`37-lan-connectivity-vnic`
- Section `vnic-rdma`, table row "Queue pairs / memory regions / resource groups | 1024 / 131072 / 8": check against the Linux procedure (doubt 9). https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM-VIC-Config-Guide/imm-vic-configuration-guide/m-configuring-rdma-over-converged-ethernet--roce--v2-.html
- Section `vnic-rdma`, limits: add the minimum of 8 interrupts and the MSI-X mode on Linux, and VIC 15000 only for ESXi. https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM-VIC-Config-Guide/imm-vic-configuration-guide/m-guidelines--limitations--and-requirements.html

No git command, no sub-agent.
