# C-dcid-3: course chapters 18, 19, 110, 111 (300-610 DCID v1.2), English only

Date: 2026-12-23. Files in `content/dcid/course/chapters/`: `18-service-insertion.en.md` (1.3.4, 1.4.4), `19-qos-lossless-ethernet.en.md` (1.5.1), `110-interconnection-vxlan-evpn.en.md` (1.6.1), `111-management-monitoring.en.md` (1.7.1, 1.7.3). Between about 2,050 and 2,155 words each (`wc -w`).

Checks: `check-cert.ts dcid` on the four chapters and `content:validate --course --chapters`: 0 problem. Percentages, bytes in flight, link capacities, MTU and port counts recomputed.

## Rule slips

Two `www.cisco.com` fetches weren't alone in their message, against the task and RULES-13:

1. the AI/ML networking blueprint, sent with a shell command that downloaded the IEEE 802.1Qbb, 802.1Qaz and RFC 3168 pages;
2. the Nexus One architecture paper, sent with an empty shell command (`cd` and `true`), after I had already noticed the first slip.

All the other `www.cisco.com` fetches were alone. No `curl` on that site, no refusal, no git command, no sub-agent, nothing downloaded into the repository. No page read showed an instruction addressed to an AI.

## Sources

WebFetch returns extracts, not full pages, and long pages were read in part: ACI PBR paper (characters 0 to 200,000 of 261,000), Multi-Site and service nodes (first 100,000 of 313,000), Multi-Site design (first 100,000 of 128,000), NX-OS 10.6 Multi-Site chapter (first 100,000 of 124,000), VXLAN EVPN design guide, Nexus One, Nexus Dashboard high availability and VXLAN fabric settings (first 100,000). Read as well: ePBR L3 and L2, PFC chapter, RoCE storage paper, vPC border gateways, CloudSec, out-of-band VXLAN EVPN paper, Nexus Dashboard 4.3 prerequisites, overview and in-band article. The vPC guide was read from the text extracted by A-dcid. RFC 3168, 7239, 7348 and 9014 and the IEEE pages came through `curl`.

## Doubts (no question may depend on these)

**Chapter 18**
- **ACI, all PBR nodes down.** The threshold's down action is Permit by default (paper). Another extract of the same paper says "The down action is denied when tracking is enabled". Without a threshold, DCACI chapter 43 says that traffic is dropped. A stem must state that the threshold and its action are configured.
- **ePBR symmetry.** The guide says that forward and reverse flows stay symmetric only with fail-action bypass on all the services of the chain. The chapter doesn't mention it. No question on ePBR load balancing over several active firewalls; the worked example uses one active firewall.
- **ePBR and Multi-Site.** The 2021 paper limits ePBR to one site (search extract); the 10.6 guide documents Multi-Site support since 10.2(1)F. Not taught.
- ePBR over VXLAN depends on the platform. The worked example assumes a platform that supports it.
- "A second active bridge is a Layer 2 loop" and the bandwidth of one-arm and two-arm links are reasoning, not quotes. APIC 5.0 and later support active/active for Layer 1/Layer 2 PBR: don't write "transparent devices are always active/standby".

**Chapter 19**
- **Number of no-drop classes**: "up to three" in the PFC chapter, fewer on some platforms, two per policy map in the network-QoS chapter (C-dcai-5). No figure is taught.
- The 5 ns per meter and the table of data in flight are physics, not a Cisco table; they leave out the frames already being sent.
- No Cisco sentence forbids PFC between distant sites. The chapter relies on the scope given by the RoCE paper (campus or same buildings) and by IEEE (limited bandwidth-delay product). In the worked example the WAN has no PFC, so the answer doesn't rest on distance alone. Questions should do the same.
- Watchdog: one passage says that it is enabled by default, DCAI teaches global and interface configuration. No question on its default state.
- The need of FCoE for a lossless class is general knowledge supported by the purpose stated on the IEEE 802.1Qbb page.

**Chapter 110**
- **Maximum number of anycast border gateways**: six in the 10.6 guide, four in the design paper. No figure is taught.
- **Multi-Pod as one failure domain**: Cisco's at-a-glance document says so in two search extracts, but WebFetch of that PDF didn't show the passage. The design guide, which was read, says that each Multi-Site site is an isolated fault domain and recommends Multi-Site for very large fabrics.
- **Multicast between sites**: possible since NX-OS 10.2(2)F (10.6 guide); the design paper says ingress replication only. A stem that decides on it must say "unicast only" or "multicast available".
- Number of copies per remote site with ingress replication: not confirmed. The chapter says only that copies grow with the number of remote sites. No calculation on it.
- MACsec column of the encryption table: general knowledge of a link-by-link mechanism, no MACsec page opened today.
- The CloudSec platform list varies between pages: no question on models.

**Chapter 111**
- **In-band and out-of-band in the same fabric**: the 4.3.1 article forbids it for Data Center VXLAN EVPN fabrics and allows it in its External fabric section.
- **One view over connected clusters**, and the effect of losing the primary cluster: seen in search extracts of the 4.3.1 system settings page and of the high availability paper, not in the parts that WebFetch returned. The worked example depends on it: open the page before a question.
- The 2 + 1 split over two sites: Cisco says "not recommended". The reason about losing two primaries follows from "the loss of two primary nodes cannot be tolerated".
- The table of failures that each path survives, and the hidden dependencies, are design reasoning.
- 8 Mbps of telemetry per switch is an invented pilot value, not a Cisco figure.
- Round-trip limits (50, 150 and 500 ms) are those of Release 4.3: give them in the stem.
- vPC keepalive order of preference: guide of 2021, written for the Nexus 7000.
