# Q-dcaci-6b — questions report (2026-12-22)

45 questions, domain `anywhere`, prefix `dcaci-6b-`: 23 on 6.2.1 (`ms-*`) and 22 on 6.3.1 (`rl-*`), English only, all draft.

- Types: 32 single, 8 multi, 3 dragdrop, 2 ordering (the mix of the task adds up to 46, so one single less). Difficulty: 11 easy, 23 medium, 11 hard. 14 questions have an exhibit, in the `exhibits:` field only.
- `CERT=dcaci npx tsx factory/validate.ts --prefix dcaci-6b-`: 0 problem(s). `content:validate`: 0 problem(s), 0 warning(s).

## Sources

All downloaded on 2026-12-22: Multi-Site white paper (2024), Remote Leaf white paper (updated August 25, 2026), Multi-Pod white paper (title and link only, its facts come from the chapter), Remote Leaf sub-pages of the Layer 3 Networking Configuration Guide 6.2(x) (April 2026), and two Nexus Dashboard 4.3.1 articles (Orchestration; Schemas and Application Templates).

## Exhibits

- Nothing was run on a fabric. `rl-tunnel-destination` uses the layout of a Cisco example of `show interface tunnel`, with other addresses. The two router configurations follow the requirements of the guide and the style of the Cisco IPN sample; they were not tested.
- The other exhibits are tables of settings, addresses or findings, not device output. No output of `show dcimgr repo` is shown, because Cisco pages give no layout for it.

## Doubts and points for review

1. **Names in Nexus Dashboard 4.3.1** (doubt 8 of C-dcaci-6): the Schemas article confirms the label `L2 Stretch`, but calls the second option `Inter-Fabric BUM Traffic Allow`, where the chapter says "Intersite BUM Traffic Allow". The questions say "BUM traffic between sites allowed". The chapter could add the current label. The third option is `Optimized WAN Bandwidth`; `ms-optimize-wan-bandwidth` describes it without its label.
2. **`ms-optimize-wan-bandwidth`**: the default (on for bridge domains created in the orchestrator, off for imported ones) and the short interruption come from the 2024 white paper; not checked on 4.3.1.
3. **`rl-spines-unreachable`**: the white paper says that remote endpoints expire after 15 minutes; the guide says 300 seconds or 900 seconds, depending on the traffic. The question places the failure one hour earlier, and no option depends on the exact timer.
4. **`rl-all-uplinks-lost`**: only the white paper describes this behavior. The stem excludes back-to-back links.
5. **`rl-tep-pool-capacity`**: the guide gives the calculation for a /28 pool; I applied it to a /27. The same page says "Use a subnet mask of /24 or lower", which is ambiguous, so no question depends on it.
6. **`rl-pod-loss-external-prefixes`, `rl-dhcp-relay-private-pool`, `ms-mtu-fixed-isn`**: the symptoms are deduced from the documented behavior.
7. **`ms-arp-flooding-on-apic`**: the white paper documents the broken ARP exchange. Restoring the setting by a new deployment of the template is deduced from the drift reconciliation.
8. **Avoided**: Layer 3 multicast on remote leaf switches (the sources disagree), VLAN 5 (the guide still asks for it with Multi-Pod, the white paper says it is no longer needed), 10 Mbps bandwidth, shared or dedicated uplinks for the L3Out (changed in 6.1(1)), remote leaf resiliency groups (recent feature), CloudSec, scale figures, control plane MTU of 9150 bytes in the wizard.
