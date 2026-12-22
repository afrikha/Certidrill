# Q-dcai-2a — questions report (2026-12-22)

50 questions, English only, all draft: `2.1.1` 25, `2.1.2` 25. Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 25 medium, 13 hard. 16 questions have an exhibit. The correct answer is the longest option in 3 `single` questions of 37. `CERT=dcai npx tsx factory/validate.ts --prefix dcai-2a-`: 0 problem.

## Choices

- The task's mix adds up to 49, so there is one more `single` (37).
- Every figure was recomputed by script, in decimal units. The figures that decide are in the stem or the exhibit: bandwidth per GPU, latency per switch, microseconds per kilometer, oversubscription accepted, maximum of the scale units.
- Latency questions say "switches crossed", never "hops".
- Not asked, because of the review notes: Hypershield availability, switch models of Hyperfabric, default watchdog state, number of no-drop classes, NVLink compared with Ethernet.
- The candidate switches A to D of `bw-switch-radix-3000` are fictional models, not Cisco products.

## Doubts

- `www.cisco.com` pages were read through WebFetch, which summarizes. The titles of the references follow the style of the DCCOR bank. The title of the NVIDIA page is its main heading; the HTML title was not seen.
- `se-firewall-in-backend`: that a firewall doesn't belong in the backend is design reasoning, not a quote. The stem therefore requires no added latency between GPUs and inspection of the user traffic.
- `rd-upgrade-during-job`: the Cisco white paper describes GIR for the isolation of a switch before an upgrade. That the spines can be upgraded during a job and the leaf switches can't is deduced from the single port of each GPU.
- `rd-wcmp-share`: the shares are computed from the bandwidth. The NX-OS guide gives the same 80/20 split in its example with three spines.
- `or-live-protect`: the guide states monitor mode, review, protect mode, and that the update stays necessary. The first step (check the support) is deduced from "supported Cisco Nexus switches".
- `se-macsec-pfc-conflict`: "not supported" comes from the 10.6(x) security guide. To recheck when 10.7(x) guides are read.

## Chapter to complete / correct

- `22-network-redundancy-scalability-security`, section `security-controls`, "MACsec protects frames hop by hop on a physical link.": add that NX-OS doesn't support PFC or link-level flow control together with MACsec, so a lossless RoCEv2 link can't use both. Without this, the row "Encrypt the links between two buildings | MACsec at line rate" can be read as valid for the backend. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-macsec.html
- Same section, table row "Limit lateral movement between pods, see container traffic | Isovalent (Cilium, eBPF), default-deny policy with explicit allow rules": add that policies on the primary interface don't automatically protect a secondary (SR-IOV, RDMA) interface. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html
- Same section, table row "Shield a switch from a known vulnerability before the upgrade | Cisco Live Protect": add that it is an interim control that doesn't replace the update, and that a new shield starts in monitor mode before protect mode. Same source.
- Same chapter, section `failure-impact`, after the table: add planned maintenance. GIR isolates a switch before an upgrade; spines can be upgraded one at a time during a job, backend leaf switches can't. Source: https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-743245.html

## Access

No site refused access. Two guessed `docs.nvidia.com` addresses answered 404 (old HGX networking page, resiliency guide); the current pages were found through NVIDIA's index and a search. No git command, no sub-agent.
