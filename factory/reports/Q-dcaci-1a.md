# Q-dcaci-1a — questions, DCACI domain `infrastructure` (2026-12-22)

41 questions, English only, `draft`: 1.1.1 = 8, 1.1.2 = 8, 1.2.1 = 11, 1.3.1 = 14. Types: 30 single, 7 multi, 3 dragdrop, 1 ordering. Difficulty: 10 easy, 21 medium, 10 hard. 14 questions have an exhibit.

Check: `CERT=dcaci npx tsx factory/validate.ts --prefix dcaci-1a-` → 0 problem(s).

All the cited pages were downloaded on 2026-12-22 (HTTP 200) and read as text.

## Doubts for the reviewer

1. **Older pages.** The Design Guide is dated June 2024 (release 6.0). `moquery` options are cited from the 1.x object model CLI guide, the only Cisco page found with the full syntax; the filter form `fault.Inst.code==` is in the Design Guide. The REST guide is "4.2(x) and later".
2. **Exhibits.** The JSON objects (`faultInst`, `aaaModLR`, `fvAEPg`) are conversions of Cisco XML or property lists, shortened, with other names. They were not sent to an APIC. In `dcaci-1a-correlate-audit-fault`, the DN of the deleted domain relation is built from the naming rules, not copied from a page. The tables (cabling plan, shard placement, VDS settings, health scores, fault list) are summaries, not command output; the shard placement is illustrative.
3. **`dcaci-1a-five-apic-shards`.** The state of each shard is deduced from the documented rule (three replicas, minority = read-only); Cisco gives no such example.
4. **`dcaci-1a-order-cluster-reduction`** follows the best practices page of the 6.2(x) guide (target size first, then decommission from the highest ID). The same guide also has a **Delete Node** option in the GUI, which is not mentioned.
5. **`dcaci-1a-correlate-audit-fault`** says only that F0467 appears after the domain association is deleted, not that traffic stops (doubt 8 of C-dcaci-1).
6. **`dcaci-1a-partial-post`** relies on the documented update rule (unspecified properties are unchanged); property names and values come from the `cisco.aci` module and the course, not from this guide.
7. **`dcaci-1a-vapic-host-maintenance`**: the vSphere Replication distractor rests on the absence of any Cisco mention.
8. **Release-specific facts kept out**: warm standby, mixed physical and virtual clusters, standby virtual APICs, per-switch squelch policies (6.1(3)). Infra VLAN 3914 appears in exhibits only; no answer depends on the number.
9. **AWS**: the bandwidth (10 Gbps) and latency (50 ms) come from the AWS deployment guide, written for release 6.0(2).

## Boundaries

Fabric discovery (1.4.1: registration, `show discoveryissues`, TEP pool) is left to the other batch. Syslog and SNMP export of faults is left to 5.2.1 (`dcaci-5a-`).
