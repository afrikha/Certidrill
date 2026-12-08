# QZ-ccna-23-discovery-troubleshooting — end-of-chapter quiz (2026-12-07/08)

File: `content/ccna/quizzes/23-discovery-troubleshooting.yaml`, 10 questions `ccna-qz-23-01` to `-10`, English only, `status: draft`.

- Objectives: 2.3.1 (Q1, Q3, Q6, Q7), 2.4.1 (Q2, Q4, Q5, Q8, Q9, Q10).
- Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Types: single 7, multi 2 (Q3 "Choose three.", Q8 "Choose two."), dragdrop 1 (Q7). Positions 6–10: single, dragdrop, multi, single, single.
- Check: `npx tsx factory/check-quiz.ts ccna 23-discovery-troubleshooting` → 0 problem(s), 0 warning(s).
- Mock-exam overlap: the 97 bank questions of 2.3.1/2.4.1 cover almost every fact of the chapter, so the quiz tests other decisions: which item needs `detail` (Q1), exporting an EPC capture (Q2), per-port CDP + LLDP shutdown in both directions (Q3), two-point capture locating a forward-path loss (Q4; the bank's `cap-return-path` is the return-path case), choosing the source interface to reproduce user traffic (Q5), an AI assistant inferring a link that CDP on SW1 cannot show (Q6), CDP detail fields vs LLDP TLVs (Q7), reading an interactive extended ping (Q8), linear vs circular EPC buffer (Q9), comparing a default and a sourced traceroute to pinpoint the router missing a return route (Q10).

## Sources fetched
- Tech note 12778 "Understand Ping and Traceroute Commands": outgoing-interface address is the default ping source; interactive extended ping prompts; UDP probes, three per TTL, time exceeded, port unreachable ends the trace; `*` = probe timed out; `M` = could not fragment.
- Catalyst 9300 17.12 "Configuring Packet Capture": `export` to PCAP, export only after stop, buffer default linear, "In linear mode, when the buffer is full it discards new packets", circular discards the older packets, `limit duration`, `show monitor capture ... buffer brief`.
- CDP command reference (cdp-cr-a1): summary columns (no address), detail fields `Entry address(es)`, `Platform`, `Version`, `Native VLAN`.
- Catalyst 9300 17.12 "Configuring Cisco Discovery Protocol": defaults 60 s / 180 s, "directly connected devices".
- Catalyst 9300 17.12 LLDP chapter: `lldp transmit` / `lldp receive` descriptions, basic management TLVs (system name, system description, management address...).

## Doubts / unverified
1. Q7: that the LLDP System description TLV carries the software description is IEEE 802.1AB knowledge; the fetched Cisco page only lists the TLV. The exact IOS XE `show lldp neighbors detail` labels are not used in the item.
2. Q9: `monitor capture CAP buffer size 10` (without `circular`) is written from IOS XE syntax knowledge; the fetched page shows only `buffer circular size`. Default linear mode and its behavior are verified.
3. Q8 exhibit: prompts are those of the fetched tech note; some prompts are replaced by `...` and the `Type escape sequence` line is omitted to stay within 15 lines.
4. Q3: `no cdp advertise-v2` as a global command (distractor) is from the CDP command reference title list; its behavior (CDPv1 still sent) is from knowledge.
5. Q10 uses the ingress-interface address for each traceroute hop (usual IOS behavior, not stated on the fetched page).

## Chapter
No error found in chapter 23. Minor: the table row "LLDP: Disabled globally" is right, but the 17.12 guide's default table also lists interface transmit/receive as "Disabled", which the chapter does not mention (same doubt as report Q-ccna-2c, point 2).
