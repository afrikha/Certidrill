# Q-ensld-4b — QUESTIONS, ENSLD (300-420 v1.1), domain `services`, English only

36 questions in `content/ensld/questions/services/`, prefix `ensld-4b-`: 4.2.4, 4.3.1, 4.3.2, 4.3.3 = 9 each. Types: single 26, multi 6, dragdrop 3, ordering 1. Difficulty: 8 easy, 19 medium, 9 hard. 14 questions have an exhibit. `factory/validate.ts` and `content:validate`: 0 problems.

## Sources (read 2026-12-22)
- WebFetch extracts (made by a small model, long pages partly read): IOS XE 17.x QoS guide (scheduling, queue limits and WRED, Management Plane Protection, control plane policing); Catalyst 9300 QoS 17.14 and CoPP 17.18; Catalyst 9600 Ethernet management port 17.14; IOS XE hardening guide (first part); out-of-band best practices paper; SNMP command reference (`snmp-server ip dscp`); RFC 4594 (up to section 4.7).
- PDF text extracted locally, relevant parts only: EasyQoS design guide (December 2017).
- Process: several pages, including www.cisco.com pages, were requested in the same step on two occasions, not one by one as the rules ask. No page refused access. One guessed URL (`m_qos-hrhcl-queue-sch.html`) returned 404.

## Doubts
- `prio-switch-fixed-copp`: the 17.18 guide says in its restrictions that ICMP, SSH and SNMP share a class, while its queue table is less explicit (it names Telnet, ping, SNMP and "host traffic"). The stem gives the shared class as a fact.
- `prio-copp-class-split`, `seg-lateral-movement`, `prio-image-distribution`: engineering reasoning from the general rules; no Cisco page read shows these exact designs.
- `oob-telemetry-and-console`: a cellular router with asynchronous ports is described generically, no model named.
- `oob-port-limited-mibs`: the two MIBs come from the Catalyst 9600 17.14 guide; the stem gives the limit as a fact without naming the platform.
- The out-of-band paper says itself that it isn't a Cisco validated design. It discourages L2VPN and L3VPN for the transport of the management network; this is not tested.
- The EasyQoS guide describes a retired tool (APIC-EM). It is cited for principles only (33 %, 25 %, no WRED in the priority queue).

## Points for review
- Overlap with `ensld-4a-`: two questions (always-on policer, queue limit from a delay) were replaced because 4a already tests them. `q-voice-borrows-idle` is the opposite case of `4a-explicit-priority-policer`. `q-one-template-many-rates` (remaining bandwidth) and `4a-one-template-many-rates` (parent shaper and percentages) are close: keep both only if the difference is judged sufficient.
- Scenario figures are invented and stated in the stems or exhibits. The totals of `q-allocation-review` (100 % in each option) and `prio-backup-link-share` were checked.
- `seg-flow-outside-vrf` and `seg-mpp-ipv6-gap` show short configurations that have not been run on a device.

## Chapter to complete
- 42: fair queuing inside a class (one FIFO queue per class by default; a large flow delays the small ones; ineffective on a policy attached to a tunnel interface).
- 43: control plane policing doesn't apply to the dedicated management interface of an IOS XE router (it connects directly to the route processor), so a flood must be filtered in the out-of-band network.
