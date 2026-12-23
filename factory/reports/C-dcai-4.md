# C-dcai-4 — chapters 26, 27, 31, 32 (2026-12-22)

Check: `npx tsx factory/check-cert.ts dcai …` → 0 problems in the four chapters; `content:validate --course --chapters …` → 0 problems.

## Choices where sources disagree
- **CNP**: receiver sends it (networking blueprint, NVIDIA DCQCN roles). The AI POD design guide wording is not used.
- **WRED on a no-drop class**: the NX-OS 10.6(x) PFC chapter says not to enable it; Cisco's validated designs do so with `ecn`. Chapter 31 states both and explains the difference (non-ECT packets are dropped). The explanation of the reason is mine; no question should rest on the warning alone.
- **PFC watchdog enabled by default?** The 10.6(x) examples section says "Watchdog is enabled by default", another passage says it "should be configured at global and also at an interface". Chapter 31 teaches the explicit configuration and does not state the default state. No question on it.
- **Shutdown time**: one sentence of the guide multiplies by the *internal-interface* multiplier, others by the shutdown (or interface) multiplier. Chapter uses interval × shutdown multiplier, replaced by the interface multiplier when set.
- **Number of no-drop classes**: three in the PFC chapter, two in the network-QoS chapter. Not stated as a number.
- **ECN thresholds**: 150/3000 KB (2023 CVD), 950/3000 KB (AI POD design guide). Both given with their source.
- **ConnectX RoCE DSCP**: no universal value; 24 used in examples, consistent between chapters 31 and 32.

## Less certain points
- The rule "RDMA MTU = highest power of two below the Ethernet MTU" is written for Cisco VIC (UCS guide). NVIDIA pages only show 4,096 maximum and an `active_mtu` of 1,024.
- C885A M8 "about 12.5 kW" is the installation guide's maximum; its GPU options are past last order (R-cisco-21): architecture example only.
- The 4+2 versus feed-loss reasoning (three supplies = 9 kW) is arithmetic on the published PSU figures, not a Cisco statement.
- Emission intensities, cluster A/B, link efficiency of 70 % and RTT of 40 ms are given example values, not facts.
- Nexus Dashboard Energy Management: only the data sheet was found for 4.x; no detail taught.
- Cisco's October 2025 overview says liquid-cooled switches are not yet available; the October 2026 rack-scale FAQ mentions liquid-cooled N9000 switches. Not taught.
- No Cisco page found on hybrid AI as a whole: chapter 27 rests on NIST SP 800-145, AWS, Microsoft, Kubernetes and Cisco SD-WAN, FlexPod (2022) and AI Defense pages.

## Sources and access
- `docs.nvidia.com/doca/…` and part of `docs.nvidia.com/networking/…` now redirect (302) to `networking-docs.nvidia.com`, which `lib/vendors.ts` does not accept. Pages read there; the course links to the accepted docs.nvidia.com URL, which redirects. Suggest adding the host.
- The CNP defaults (DSCP 48, priority 6, 4 µs) and the ECN sysfs paths come from the DOCA 3.6.0 archive pages on that host. Counters: DOCA Telemetry Service guide, seen in search extracts only.
- Long www.cisco.com pages were read through WebFetch summaries, not in full. The Intersight pages were read with Playwright.
- No site refused access. All figures recomputed by script. No git, no sub-agent.
