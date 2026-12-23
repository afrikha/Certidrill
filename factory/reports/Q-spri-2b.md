# Q-spri-2b — questions, SPRI, domain `multicast` (2.3.1 to 2.4.2), 2026-12-23

## Result

- 52 questions, prefix `spri-2b-`, in `content/spri/questions/multicast/`. `CERT=spri npx tsx factory/validate.ts --prefix spri-2b-`: 52 files, 0 problem(s).
- Per objective: 2.3.1 11, 2.3.2 6, 2.3.3 7, 2.3.4 6, 2.4.1 13, 2.4.2 9.
- Types: single 37, multi 9, dragdrop 4, ordering 2 (the four type counts of the task add up to 53, so there is one single less). Difficulty: 13 easy, 26 medium, 13 hard.
- The right answer is the longest option, ties included, in 9 of 37 single questions (four of them have equal or purely numeric options).
- Phantom RP: two questions (`phantom-address`, `bidir-phantom-mask`).

## Compared with `spri-2a-`

Three drafts tested the same decision as a question of the other batch and were replaced: elements removed by SSM, session missing in a mesh group, missing policy in the BGP multicast family. Still close: `ts-register-filtered` (filter that drops the registers toward the RP; which line to add) and `spri-2a-register-stop-lost` (Register-Stop lost on the way back; which cause).

## Sources

www.cisco.com pages read with WebFetch, which returns extracts and not the whole text:

- IOS XR: ASR 9000 command reference (PIM, MSDP, IGMP chapters; forwarding chapter in part, not cited), ASR 9000 multicast and BGP guides 26.x, NCS 5500 multicast guide 26.x.
- IOS XE: "Configuring Basic IP Multicast", "Using MSDP to Interconnect Multiple PIM-SM Domains", "SSM Mapping", "Bidirectional PIM" (ASR 900).
- Tech notes 16450 and 13726.
- RFC 7761, 5015, 5059, 3446, 3618, 4607 (text read with curl on rfc-editor.org).

## Doubts

- Titles: those of the ASR 9000 multicast guide and of the IOS XE MSDP page were put together from the parts that the tool returned. Check them on the page.
- `show` exhibits are Cisco samples with other addresses, shortened. Layouts to compare with a device at review: `show pim neighbor` on IOS XR (the column that holds `B`; the page doesn't define the flag, so the stem does), `show ip rpf` with `RPF type: static mroute` (wording of the tech note), and the `Static-Override` lines of `show ip pim rp mapping`.
- `show mfib route`, `show mrib route` and `show pim rpf` followed by an address were not seen: not used.
- The IOS XE basic multicast page, as extracted, says that a lower BSR priority wins. RFC 5059 and the IOS XR guide say the highest: `bsr-two-priorities` names IOS XR and cites them.
- That the IOS XR multicast table has no BGP unicast routes is a deduction (C-spri-5): it is stated as a fact in the stem of `md-mcast-prefix-missing`.
- `bidir-phantom-mask`: that OSPF announces a loopback as a /32 was not opened on a page. The exhibit gives the two /32 routes, and the answer rests on them.
- `static-needs-override`: `ASM-GROUPS` permits all of 224.0.0.0/4, stated in the stem.
- `msdp-peer-overrides`: the page says that a peer setting overrides the global one; the example is ours.

## Chapter to complete / correct

- Chapter 23, section `auto-rp`: "On IOS XE, interfaces in sparse mode need `ip pim autorp listener`." To complete: `no ip pim dm-fallback` prevents groups without an RP from falling back to dense mode. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-multicast/ip-multicast/m_imc_basic_cfg-0.html
- Chapter 23, section `bsr`: "Each router chooses for itself. The rules are the same everywhere, so the results are too." To complete: the longest group prefix is compared first, then the priority, then the hash. Sources: the same page; https://www.rfc-editor.org/rfc/rfc7761.html (4.7.1)
- Chapter 24, section `msdp-configuration`: "A setting under `router msdp` applies to all peers, and a setting under the peer wins over it." Correct, nothing to change.

## Rules and access

- **One slip**: one message held a www.cisco.com WebFetch and a local shell command (a search in `content/`). All the other www.cisco.com calls were alone in their message. No `curl` on www.cisco.com.
- No refusal. No instruction addressed to an AI noticed in the pages. No git command, no sub-agent. Working files are in the private scratch folder only.
