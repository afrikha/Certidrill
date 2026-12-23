# Q-dcai-3b — QUESTIONS, DCAI, `deployment` (2026-12-22)

60 questions in `content/dcai/questions/deployment/`, prefix `dcai-3b-`: 3.1.3 (21, `qos-`), 3.1.4 (17, `lb-`), 3.2.1 (11, `dom-`), 3.2.2 (11, `pwr-`). Types: 44 single, 10 multi, 4 dragdrop, 2 ordering. Difficulty: 14 / 31 / 15. 24 questions have an exhibit. The correct option is the longest in 9 of the 44 singles. Check: 0 problem.

## Sources and access

- NX-OS 10.6(x): QoS guide (Modular QoS CLI, classification, marking, queuing, network QoS, policy-driven DLB, statistics), unicast guide (DLB, RIB and FIB), VXLAN guide (VXLAN QoS).
- White papers: AI/ML challenges, AI clusters, 2023 validated design, RoCE over VXLAN. RFC 7348.
- UCS: X9508 installation guide (overview), technical note 223066, Intersight Help Center (domain, chassis and server policies, fabric interconnects, chassis, power groups), read with Chromium.
- www.cisco.com was read only through WebFetch, one call for each message. It answers with extracts and summaries, so the exact wording was not always seen.
- Three guessed addresses of the QoS guide answered 404. The correct ones came from a search or from the table of contents. No site refused access.
- Page titles: those of the classification, marking, Modular QoS CLI, RIB/FIB and VXLAN QoS chapters are built from the name of the guide and the chapter name in its table of contents or in search results of other releases.
- All figures recomputed by script (`remaining` shares, ToS byte, VXLAN header sizes, WCMP weights, Jain index, power supplies, Power Group budget).

## Doubts

1. No configuration was tested on a switch or in Intersight. Exhibits are adapted or invented, with field names seen in the documentation. Counters are shown as summary tables, because the exact layout of `show queuing interface` could not be read.
2. `qos-port-channel-policy-wins`: the guide says that the port-channel policy applies even when member ports have their own policy. Whether a given release accepts the exhibit's member policy was not checked.
3. `qos-vxlan-nve-policy`, `qos-vxlan-pipe-mode`, `qos-mu-vxlan-defaults`, `qos-ord-vxlan-path`: valid for the 9300-FX3 named in the stem. A policy on the NVE interface is not supported on N9364E-SG2.
4. `lb-wcmp-remote-link-failure`: the Cisco paper describes the principle. The weights 2:2:2:1 and the 1/7 are arithmetic.
5. `lb-flowlet-aging-too-long`: the guide says to choose the aging time from the round-trip time. The upper bound (shorter than the usual pauses) is deduced from the definition of a flowlet.
6. `lb-mode-change-cloudscale`: its explanation says that a mode change on Silicon One needs a reload, as the DLB chapter reads today (C-dcai-5 saw one sentence that differs). The answer does not depend on it.
7. `pwr-first-discovery-n1`: the recommendation is in the technical note only. The reason given (more power available) is deduced.
8. `pwr-grid-extended-capacity`: "N+1 does not cover a feed" is arithmetic on the published power supply figures.
9. `dom-uplink-port-channels` and `dom-template-derive-60`: the limits can change, so they are in the exhibit.
10. Avoided, because sources disagree or the pipeline says so: default redundancy of the X9508, power priority of C-Series, power profiling of M8, `match-all`, number of no-drop classes, `set qos-group` with `set dlb mode` in one class.

## Chapter to complete / correct

`33-qos-end-to-end`
- Section `classification`, after "If a Layer 2 port and its VLAN both have a policy, only the port policy applies.": a port-channel policy applies even if a member port has its own policy; Layer 2, Layer 3 and VLAN QoS policies need the matching TCAM region. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/configuring-mqc.html
- Section `classification`, row "`match access-group name …`" ("Hosts that cannot mark"): add that `set dscp` must go with `set qos-group`, otherwise the next switch receives the old DSCP. …/configuring-marking.html (same guide)
- Section `every-hop`, after "This is the default **uniform** mode, which also carries the outer value back to the inner packet at the exit.": add pipe mode, `qos-mode pipe` under `interface nve1`, which keeps the inner DSCP when a transit network changes the outer one; both vPC peers need it. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_qos_93x.html
- Same section, sentence "On egress, the policy must also be attached to the tunnel interface, to classify traffic after decapsulation": **limit it to CloudScale**. The same page says that a QoS policy on NVE is not supported on N9364E-SG2, nor on Nexus 9808/9804.
- Section `verification`, "Clear them with `clear qos statistics` before a test": on N9300 Smart switches, this command does not clear the counters of `show queuing interface`. …/m-monitoring-qos-statistics.html (QoS guide)

`34-load-distribution`
- Section `pinning-policy`, after "This is the answer when SuperNICs and ordinary servers share a fabric": give the command of the mixed mode on Silicon One, `mode policy-driven mixed default ecmp` (or `flowlet`, `per-packet`), and its cost (ECMP group scale from 512 to 256). DLB chapter of the unicast guide.
- Same section, "On Silicon One:" and its example: add the CloudScale form, from 10.6(2)F: `set dlb mode global` in the class and a policy-driven mode in the hardware profile. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configure-qos-for-dynamic-load-balancing.html
- Section `choose-verify`: Jain's fairness index (1 = equal loads) as a measure of the distribution. https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-9000-series-switches-ai-clusters-wp.html

`35-ucs-domain-profile-qos-ntp`
- Section `domain-profile`, after the wizard table: Switch Control is required for VLAN port count optimization; port limits (16 members in a port channel, 12 port channels, 31 Ethernet and FCoE uplinks). https://intersight.com/help/saas/configure/fabric_interconnects
- Same section: a native VLAN change flaps the ports for 20 to 40 seconds; for separate Layer 2 networks, turn off **Auto Allow on Uplinks** and use disjoint Ethernet Network Group policies. https://intersight.com/help/saas/resources/domain_policies
- Section `deploy-and-templates`, status table: the *Out of Sync* value is a template sync status, with the action *Sync with Template*. First page above.

`36-power-storage-policies`
- Section `chassis-power`, "Power Group": eligible members (5108 and X9508 chassis, fabric interconnects, fabric extenders; not C-Series, X-Series Direct or Unified Edge) and the 10 % buffer on the chassis minimum. https://intersight.com/help/saas/configure/power_groups

No git command, no sub-agent, no refused site worked around.
