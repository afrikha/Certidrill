# QZ-dcaci-31-stp-mcp — quiz report (2026-12-22)

`content/dcaci/quizzes/31-stp-mcp.yaml`: 10 questions, objective 3.1.1, English only, draft. Types: 5 single, 2 multi, 2 dragdrop, 1 ordering. `check-quiz`: 0 problems, 0 warnings.

## Sources

ACI Design Guide, APIC Fundamentals 6.2(x), APIC Layer 2 Networking Guide 6.2(x) (STP BPDU), APIC Basic Configuration Guide 6.2(x) (MCP interface policy, error-disabled recovery), tech notes 218194 and 222919. All were read through WebFetch, which returns summaries and short quotations, not the full text (cisco.com refuses curl).

## Points avoided

- Default of the global MCP initial delay (180 s), per-VLAN limit (256 or 2000), Per-VLAN Disable (6.2(3)), storm control shutdown, bridge domain defaults, menu path of the spanning tree interface policy.
- The action after the grace period on a strict port when Port Disable is cleared: Fundamentals does not state it.
- "No recovery event is enabled by default": not stated on the 6.2 page. Q5 says in the stem that the event is enabled.

## Points for the reviewer

1. Q4: no Cisco page read shows the `moquery` filter with code F2533. The syntax is that of chapter 31 and of the other fault queries of the bank; the meaning of F2533 is in tech note 218194. That `show mcp internal info vlan` shows topology changes is confirmed by the Design Guide and by tech note 222919 ("Last TC flush at").
2. Q5: the repeated disable and recovery cycle is deduced from the recovery policy and from the detection principle. No page describes it in these words.
3. Q6: the bridge domain is the same for both EPGs on purpose. The pages read do not say clearly whether BPDUs also cross between two bridge domains that use the same VLAN and pool.
4. Q7: that a port blocked by the external switch drops the MCP packets is deduced. The Design Guide says that MCP normally disables no link while spanning tree works, and that it keeps one port up.
5. Q9: for a cleared action in non-strict mode, Fundamentals says "syslog only, or disable the port" in the general text, but the short description of non-strict mode only says that the link is error-disabled. The quiz follows the general text and the chapter (Q2, Q9).
6. Q10: Cisco recommends raising the MCP CoPP rate and burst to 5000 with strict mode or a frequency below 2 seconds. This is not in the chapter and no option depends on it.

## Chapter 31: points to correct or complete

- Section "External design": "If SW1 and SW2 are also linked outside the fabric, the traffic can circulate" is too short. In the Design Guide, the loop comes from an external connection that bridges the two VLANs (for example a cable between an access port of VLAN 10 and one of VLAN 20). A trunk that keeps the VLANs separate, with spanning tree in each, does not create it.
- Table of loop protections: storm control "optional shutdown" is not supported from 4.1(1) (already reported in FIX-dcaci-bank-external).
- Strict mode: add that two strict ports that come up at the same time can both be error-disabled, and the CoPP recommendation above. Source: Fundamentals 6.2(x).
- No mock-exam question of 3.1.1 was found wrong.
