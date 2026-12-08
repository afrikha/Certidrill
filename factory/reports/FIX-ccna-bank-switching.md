# FIX-ccna-bank-switching: report

Scope: `content/ccna/questions/switching/**` (batches 2a to 2e). Inputs: `factory/reports/Q-ccna-2*.md` and the review / FIX notes in `factory/cisco-pipeline.md`. Every change was checked on the Cisco pages listed below on 2026-12-07. Ids, objectives, types, difficulty and `status: draft` are unchanged. No file was created or deleted.

Checks:
- `npm run -s content:validate -- --cert ccna`: 1156 files, 0 problems, 0 warnings for the bank. The quiz problems it lists are "not written yet" files that other agents are still writing.
- `npx tsx factory/check-quiz.ts ccna`: 0 problems and 0 warnings across 8 quiz files, including 21 and 22. No similarity hit on the rewritten stems. Quizzes 23 and 24 were not written yet when the check ran.

## Changed files

- `content/ccna/questions/switching/ccna-2a-speed-duplex-fixed-peer.yaml`: option a is now "`speed 1000` and `duplex full`". Its explanation now says the link does not come up because the speed does not match. The old distractor relied on "duplex cannot be set while the speed is auto", which the guide contradicts: "You can configure the duplex setting when the speed is set to auto." https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/int_hw/b_1712_int_and_hw_9300_cg/configuring_interface_characteristics.html
- `content/ccna/questions/switching/ccna-2a-half-duplex-legacy.yaml`: the explanation for option a now gives the speed mismatch as the reason. It no longer relies on a duplex/auto restriction the guide does not have. Same URL as above.
- `content/ccna/questions/switching/ccna-2a-sfp-speed-nonegotiate.yaml`: the explanation for option b now says `duplex` is not the keyword that turns off negotiation on an SFP port. The guide states "The nonegotiate keyword is available only for SFP module ports." Same URL as above.
- `content/ccna/questions/switching/ccna-2b-svi-overlap.yaml`: the stem is now about a planned change that a peer reviewer rejects, and the exhibit is titled "Planned SW1 commands". The explanation states the subnet rule without claiming a specific IOS XE rejection, because that behaviour could not be confirmed. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/int_hw/b_1712_int_and_hw_9300_cg/configuring_interface_characteristics.html
- `content/ccna/questions/switching/ccna-2d-l2-switch-gateway.yaml`: rewritten, because it was a near-duplicate of `ccna-2b-svi-mgmt-default-gw`. In the new scenario, IP routing is enabled while `ip default-gateway` is still configured, and the exhibit shows "Gateway of last resort is not set". The answer is `ip route 0.0.0.0 0.0.0.0 10.99.0.1`. Sources: `ip default-gateway` "must only be used when ip routing is disabled" (https://www.cisco.com/c/en/us/support/docs/ip/routing-information-protocol-rip/16448-default.html), and IP routing is disabled by default (https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/rtng/b_1712_rtng_9300_cg/configuring_ip_unicast_routing.html).
- `content/ccna/questions/switching/ccna-2b-hv-portfast-trunk.yaml`: rewritten, because it was a near-duplicate of `ccna-2e-portfast-trunk-host`. In the new scenario, a hypervisor uses static link aggregation without LACP or PAgP, so the answer is `channel-group 3 mode on`. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg/configuring_etherchannels.html

## Not confirmed / left as is

Doubts from Q-ccna-2* that the docs settled, so the files stay as they are:
- `ccna-2a-ec-lb-facts` and `ccna-2c-wlc-lag-load-balance`: "The default is src-mac" is confirmed (EtherChannels page). The same page confirms 16 LACP ports (8 active and 8 hot-standby), `min-links` 2–8, system priority 32768, and suspension of ports whose allowed VLANs do not match.
- PoE questions, including the `Ieee PD` row in `ccna-2b-ap-low-power-no-cdp`: the class table, the 15.4 W initial allocation, `auto max`, `static`, `never` and the default policing action match https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/int_hw/b_1712_int_and_hw_9300_cg/configuring_poe.html.
- Voice VLAN questions: the facts are confirmed on the Voice VLAN page (access ports only, PortFast enabled automatically, `dot1p` = priority 5 on VLAN 0, the VLAN must exist and be active, CDP toward the phone). LLDP-MED is not on that page. `ccna-2b-multi-voice-protocols` relies on the LLDP and LLDP-MED page it already cites.
- `ccna-2e-root-loop-exclusive`: "When loop guard is configured on a port, it disables any root guard configured there", and "The root guard is mutually exclusive with the loop guard" (https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/10596-84.html). The 9300 page says "You cannot enable both loop guard and root guard at the same time."
- PortFast questions: the global `portfast default` covers nontrunking ports only, `portfast trunk` is needed on trunks, interface BPDU guard works without PortFast, and `errdisable detect cause bpduguard shutdown vlan` is confirmed (Optional Spanning-Tree Features, 9300 17.12).

Not confirmed on a fetched page, kept because nothing else contradicts them:
- `spanning-tree portfast disable`, the interface keyword in `ccna-2e-portfast-disable-one` and `ccna-2e-m-portfast-config-edge`. The 9300 configuration guide does not show it. The command reference page for 17.12 (Layer 2/3 Commands) is longer than the fetch limit, so its `spanning-tree portfast` entry could not be read. To verify on that page.
- Show-command output layouts and log message texts, such as `%CDP-4-NATIVE_VLAN_MISMATCH`, the `show interfaces status` and `show etherchannel summary` layouts, and `show ip route` with routing disabled in `ccna-2b-svi-routing-off-output`. These are realistic but not quoted from a fetched page.
- Windows `tracert` using ICMP (ping/traceroute questions): kept, not re-fetched.
- Root guard recovery once superior BPDUs stop: the 9300 page does not describe it. The questions concerned also cite "Enhance STP with Root Guard" (10588-74), which was not re-fetched.
- References to the old Catalyst 9500 16.5.1a "Configuring Interface Characteristics" page (6 SVI questions): kept, because it is a valid Cisco page and the 9300 17.12 page confirms the SVI facts. Moving them to the 17.12 page is optional.
- Titles: the 9800 best-practices page title "Cisco Catalyst 9800 Series Configuration Best Practices" is confirmed for the `technical-reference` URL. The `guide-c07-743627` URL carries the same title and was not re-fetched. The Meraki title was not re-fetched.

Duplicate pairs reviewed and kept, because both answers are right for their stems:
- `ccna-2a-ai-vlan-not-active` and `ccna-2b-svi-vlan-not-created` (different objective and context: assigning a nonexistent VLAN creates it, while `interface vlan` does not create the VLAN).
- `ccna-2a-allowed-vlan-add` and `ccna-2b-hv-migrated-vm-vlan`.
- `ccna-2c-ai-portfast-trunk` (WLC trunk) and `ccna-2e-portfast-trunk-host`.
- The interface status questions (inactive, disabled, notconnect) give consistent answers.

Observations without a change:
- Per-port MTU: the 9300 17.12 guide lists both "Configuring System MTU" and "Configuring Per-Port MTU". No question in the bank says that per-port MTU is unsupported.
- Half duplex is not supported on multi-Gigabit ports set to 1000 Mb/s. No question contradicts this.
