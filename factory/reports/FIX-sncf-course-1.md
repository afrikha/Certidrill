# FIX-sncf-course-1 — course correction pass, SNCF chapters 11 to 16 and 31 to 33

Date: 2026-12-22. Nine chapters changed. No quiz changed: every quiz of these chapters agrees with the corrected text. No bank question becomes wrong. Section markers, ids, objectives and front matter are unchanged.

Method: WebFetch, one www.cisco.com call per message; no page refused access. One guessed address answered 404, then the address used in the bank was read. WebFetch returns the answer of a small model with short quotes, not the raw page, and the ends of some long pages were not read. A page marked "via" was not opened in this pass; the fact comes from the report named.

Short names:
- DG = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/
- AG = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/
- CR = https://www.cisco.com/c/en/us/td/docs/security/firepower/command_ref/b_Command_Reference_for_Firepower_Threat_Defense/
- CD = https://www.cisco.com/c/en/us/td/docs/security/cdo/cloud-delivered-firewall-management-center-in-cdo/managing-firewall-threat-defense-services-with-cisco-defense-orchestrator/
- NGFW = https://www.cisco.com/c/en/us/support/docs/security/firepower-ngfw/

## Corrected

- 14: replacement of a failed unit. "Give the surviving unit the role it had" was wrong (not flagged by earlier reports): the surviving unit becomes the **primary** peer, even if it was the secondary, as `sncf-1c-ha-replace-primary-order` says. DG `ha-scale-high-availability.html`
- 14: reload of a suspended unit. The unit normally resumes high availability by itself; the duplicate addresses appear only if the disabled failover state was saved. The old sentence was partly right: the guide has the same warning in its section on MAC and IP addresses. DG `ha-scale-high-availability.html`; https://www.cisco.com/c/en/us/support/docs/security/firepower-management-center/212699-configure-ftd-high-availability-on-firep.html
- 14: configuration synchronization error: `failover reset` on the active unit first, then correct the change. DG `ha-scale-high-availability.html`
- 14: `HELLO not heard from peer`: link down (power or hardware) and link up (Lina crash) are now two rows. https://www.cisco.com/c/en/us/support/docs/security/firepower-management-center-2600/221065-understand-failover-status-messages-for.html
- 15: both ways to move the control role drop the connections of centralized features. DG `ha-scale-cluster.html`
- 15: PAT pool: "one node can run out while others still have free ports" removed (not found); the blocks are divided evenly. DG `ha-scale-cluster.html`
- 16: onboarding: no longer says "all its objects"; policies must be configured again, interfaces stay; onboarding fails while the on-premises manager still manages the device. Key point adapted. CD `onboard-ftd-to-cdfmc.html`
- 31: `show snort statistics`: Blocked Packets never reached Snort; Blacklisted Flows are the flows that Snort dropped; meaning of the bypassed counters. Paragraph and command table. CR `s_8.html`
- 31: `configure recovery-config` (7.7 or later) named as the exception to "no configuration from this prompt". Key point adapted. CR `using_the_FTD_CLI.html`
- 31: Trust row: result with and without Security Intelligence. NGFW `212321-clarify-the-firepower-threat-defense-acc.html`
- 12: "no uninspected packet, ever" reworded, and Snort does not inspect existing connections after a restart. DG `interfaces-settings-ifcs-ips.html`
- 13: LACP Passive exists on the ISA 3000 only. DG `interfaces-settings-ifcs-overview.html`
- 33: `BLOCKLIST` "also shown as `BLACKLIST`", not "older output". NGFW `212321-clarify-the-firepower-threat-defense-acc.html`
- 33: 3 to 5 packets to identify an application (10.x guide), or the server certificate; the 3 to 10 of the tech note is kept as the older figure. DG `access-rules.html`; NGFW note 212321
- 33: TCP normalization: the Snort 3 setting is named (`tcp.block`, `normalizer` inspector). https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/snort3-inspectors/snort-3-inspector-reference/m_normalizer.html (that it belongs to the network analysis policy: via FIX-sncf-bank-troubleshooting)
- 33: separator `>` on the Firewall, NAP and "Blocked by Firewall" lines of the Block sample, as in the bank. NGFW note 212321, via FIX-sncf-bank-troubleshooting

## Completed

- 11: ARP request for a directly connected destination, ping for a remote one; a static ARP entry adds a static MAC entry; default route through DHCP; use of PPPoE; reason of the BFD echo drop. DG `interfaces-settings-ifcs-firewall.html`
- 11: secondary networks: only traffic on the BVI's network passes. DG `get-started-tfw.html`
- 11: static route of the upstream router to NAT mapped addresses, toward the BVI address. DG `network-policies-nat.html`
- 11: order `configure manager delete`, mode change, `configure manager add`. CR `c_3.html`
- 12: fragments on different pairs; two passive interfaces in one zone; no IPS-only interface in a cluster with individual interfaces. DG `interfaces-settings-ifcs-ips.html`
- 12: a zone with passive interfaces is never a destination zone. DG `access-rules.html`, via FIX-sncf-bank-deployment
- 12: Snort restart on passive interfaces. DG `get-started-deployment.html`
- 12: other causes of "would have dropped" (Detection mode, connection timed out). AG `events-intrusion.html`
- 13: RJ-45 and SFP not mixed; member failure; other hash criteria on the ISA 3000 only; two independent switches; high availability disabled temporarily to change the failover EtherChannel. DG `interfaces-settings-ifcs-overview.html`
- 13: EtherChannel of a Firepower 4100/9300 suspended or down until it is assigned. https://www.cisco.com/c/en/us/td/docs/security/firepower/fxos/fxos2170/web-guide/b_GUI_FXOS_ConfigGuide_217/interface_management.html
- 13: more specific route; established connections inside and outside an ECMP zone, 15 seconds. DG `routing-static.html`
- 14: DES, then AES after a reboot; no subinterface as failover link; next member of the EtherChannel; Unknown state; scope of `suspend`; only the primary unit is added to the new manager. DG `ha-scale-high-availability.html`
- 14: `configure high-availability disable`. CR `c_3.html`
- 14: 0.0.0.0 and `Normal (Waiting)` without a standby address. Note 212699 (address above); CR `s_4.html`, via FIX-sncf-bank-deployment
- 15: steps to create a cluster; one switch port channel for all nodes; OSPF neighbors by interface type and router ID pool; failed deployment on a data node; monitoring of disabled interfaces. DG `ha-scale-cluster.html`
- 15: flag `(s)`. NGFW `216745-troubleshoot-firepower-threat-defense-f.html`, via FIX-sncf-bank-deployment
- 15: one failed member link does not remove the node: follows from the rule "all ports" (QZ-sncf-15, point 5). DG `ha-scale-cluster.html`
- 15: states CONTROL_NODE and DATA_NODE. https://docs.manage.security.cisco.com/cdfmc/t-onboard-an-ftd-cluster.html
- 15: `show cluster conn`. CR `s_3.html`
- 16: no remote access VPN on a cluster. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/cluster/ftdv-cluster-private.html
- 16: vSphere switch settings, no VMware HA. https://www.cisco.com/c/en/us/td/docs/security/firepower/quick_start/consolidated_ftdv_gsg/threat-defense-virtual-10-1-gsg/m-ftdv-vmware-gsg.html
- 16: steps of a migration. CD `get-started-migrate-ftd.html`
- 16: a high event rate can require FMCv300: follows from the table of the chapter. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/management-center-virtual/management-center-virtual-gsg/fpmc-virtual-intro.html, via QZ-sncf-16
- 31: 30 days of deployment history; new deployment before another rollback; what a rollback does not revert. DG `get-started-deployment.html`
- 31: `show access-control-config` for the intrusion and file policies. CR `s_7.html`; CR `s_1.html`, via QZ-sncf-31
- 31: simple Block rule below an application or URL rule. NGFW `214577-firepower-data-path-troubleshooting-phas.html`
- 31: troubleshooting file before any change, at low traffic; "Drain of unprocessed events". AG `health-troubleshoot.html`
- 31: `dig` and `show dns`. CR `dr.html`
- 31: channels A and B, "Failed to authenticate peer", path MTU. NGFW `215540-configure-verify-and-troubleshoot-firep.html`
- 31: `nat-rpf-failed` when a client uses the real address. https://www.cisco.com/c/en/us/support/docs/security/asa-5500-x-series-next-generation-firewalls/116388-technote-nat-00.html
- 32: order of the egress interface decision, `UN-NAT`, existing flow. NGFW `217802-troubleshoot-firepower-threat-defense-ro.html` (clearing the connection is our conclusion, as in `sncf-3b-pt-existing-flow`)
- 32: `clear asp drop` first; repeated SYN/ACK. NGFW `215092-analyze-firepower-firewall-captures-to-e.html`
- 32: `rpf-violated`, `no-v4-adjacency`, ICMP type and code. CR `dr.html`
- 32: packet not sent without the transmit option (deduced from the option); audit log. AG `health-troubleshoot.html`
- 33: consequence of a Monitor rule above a simple Block rule (deduced, see below); Block with reset on the SYN. NGFW note 212321
- 33: `using HW or preset rule order`. NGFW note 212321, via FIX-sncf-bank-troubleshooting
- 33: an Allow rule with an intrusion policy keeps the inspection. DG `access-rules.html`

## Checked and right, unchanged

- 31, `show running-config` during a deployment: the guide says not to run it. DG `get-started-deployment.html`
- 13, `Would select GigabitEthernet3/2 of Port-channel1 ...`: this line is also a sample of the command reference, next to the variant without "of Port-channel1". CR `s_7.html`
- 12, Snort fail open defaults: "By default, traffic passes without inspection when the Snort process is down, and drops when it is busy." The restriction of the pipeline notes can be lifted. DG `interfaces-settings-ifcs-ips.html`
- 11, EtherChannels as bridge group members in routed mode: refused for those defined in Threat Defense, accepted for the Firepower 4100/9300. DG `get-started-tfw.html`
- 32 and 33, CLI samples: the ACCESS-LIST sentence, the drop reason, `Snort Verdict: (block-list) block list this flow`, the prefix `6 AS 1 I 0` and the pending, starting and match lines agree with the fragments quoted from note 212321.

## Not confirmed / left as is

- 31 (and 16): the device goes on forwarding traffic when the manager is unreachable. No page read says it in these words (215540, 222464 and AG `system-ha.html` are silent). DG `ha-scale-high-availability.html` says that an unregistered pair keeps processing traffic, which supports it. Kept.
- 32 and 33: only fragments of the samples were compared, because WebFetch does not return whole outputs. The full comparison asked for in the pipeline notes is still to be done in a browser.
- 33: that a Monitor rule makes a simple Block rule visible in Snort is deduced from note 212321 (Monitor is a permit entry in Lina, first match). 31: same kind of deduction for the simple Block rule below an application rule.
- 15: a packet that reaches a non-owner node: the guide contradicts itself. The paragraph is shorter and still gives both versions.
- 12, `sncf-1b-never-uninspected`: "no packet may cross FTD1 without inspection" is strict, since existing connections are not inspected after a restart. The answer stays the only possible one; softening the stem is optional.
- Not added, because no question needs them: 11, route lookup for the decryption policy, columns of `show arp-inspection`, `dst-l2_lookup-fail`; 12, hardware module details; 13, partner system IDs; 15, rollback when a deployment fails on the control node; 32, `detail`, `dump` and `packet-length` (wrong options only) and geolocation rules in Packet Tracer (note tested on 7.0.4 only); 33, application tags.
- 33, Trust rule matched but intrusion block: already taught in chapter 31, not repeated.
- Length: with the table marks, seven chapters are now between 2,266 and 2,519 words by `wc -w`; without them, all are under 2,200 except chapter 31 (about 2,230).

Checks: `check-cert.ts sncf`: 0 problem in the course. `check-quiz.ts sncf` for the nine quizzes: 0 problem(s).
