# C-dcai-6 — report (2026-12-22)

Chapters written (English only): `37-lan-connectivity-vnic` (3.2.4), `38-nexus-dashboard-ai-fabrics` (3.3.1), `39-apic-ai-fabrics` (3.3.2), `310-hyperfabric-intersight` (3.3.3, 3.3.4). `check-cert.ts` and `content:validate`: 0 problems in the four chapters.

## Pages that disagree, and what the chapters say

- **RoCEv2 DSCP default in Nexus Dashboard 4.3.1.** The release notes say "24-31" (26 in 4.2.1, existing policies kept on upgrade). The two 4.3.1 settings pages (AI VXLAN, AI Routed) still say "The default value is 26". Chapter 38 gives both and tells the reader to use the exhibit. No question on the default.
- **AI QoS platforms.** The 4.3.1 guidelines say Cloud Scale only; the release notes and the adaptive routing list add Silicon One and N9164E-NS4-O. Chapter 38 says to check the model.
- **800G AI policy.** Its description in the settings page says "400 Gb": probably a documentation error. Not repeated.
- **GENEVE and RoCEv2 on two vNICs of one adapter.** Refused by the Intersight Help Center matrix, accepted by the VIC guide (Linux, ESXi). Chapter 37 states both. No question.
- **RoCEv2 and Layer 3.** The VIC guide lists "Layer 3 routing is not supported" for NVMe over RoCEv2; the protocol itself is routable. Chapter 37 separates the two.
- **ACI ECN buffer tuning.** Ranges are given in cells and percentages in one place, 1–100 in another. Chapter 39 gives no accepted range.
- **ACI DLB.** The 6.2(x) Fundamentals guide says it is not enabled on EX, FX and FX2, and does not describe the per-packet mode announced in the 6.2(1) release notes. The configuration path for that mode was not found.
- **Intersight on C885A M8.** "Currently limited to capabilities such as inventory display" is from the January 2026 design guide. The Help Center lists the C885A and C845A in standalone mode and has a C845A server family for profiles. Chapter 310 dates the limitation.
- **Hyperfabric license.** The data sheet: Premier is for the "full stack AI infrastructure option only". The key points of chapter 16 say "AI fabrics use the Premier tier", which is broader: to align.

## Not verified, or inferred

- **AI monitored** fabric type: only its name and its arrival in 4.3.1 were read. "Watching an AI fabric that something else configures" is my reading of the name.
- The add-switch workflow (Discover, Bootstrap, Preserve Config, roles, statuses) comes from the 4.1.1 inventory article; the guessed 4.3.1 address answers 404.
- Values 2+2, 1+1 and "3 impossible" for the PCIe Connectivity Policy: the page states 1, 2 or 4 GPUs, 1 or 2 per CPU, and that the second mapping copies the first. The table is my deduction.
- `noDropCos="cos4"` in the APIC JSON is adapted from the document's XML example (`cos0`), to match its CLI example (`cos 4`). The JSON form was not posted to an APIC.
- The three-vNIC table of chapter 37 and the storage design order of chapter 39 are examples of mine, built on documented rules and on the storage white paper's values.
- `show` commands of chapter 38: `show interface priority-flow-control` was read in the NX-OS 10.6(x) PFC chapter. The three others (`show policy-map interface`, `show queuing interface`, `show policy-map system type network-qos`) are the ones chapter 33 uses; I did not read them on a page for this task.
- No Hyperfabric page read gives QoS, PFC or ECN settings.

## Computed

16 + 1 = 17 completion queues, 19 interrupts; 32 + 2 = 34, next power of 2 = 64; ToS 186 = DSCP 46 + ECN `10`, 46 >> 3 = 5; RDMA MTU 1500 → 1024, 9000 → 4096; 16 servers × 8 rails = 128 NICs.

## Access

Long www.cisco.com pages were read through WebFetch in parts, one per message; quotes come from its extracts, not from the raw page. Intersight Help Center: Markdown and shadow DOM read with Playwright. No site refused access. No git command, no sub-agent.
