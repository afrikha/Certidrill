# Task C-spri-1 — role COURSE, certification SPRI (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/spri.md`, `content/spri/objectives.yaml` and `content/spri/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/spri/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/spri.md)
- `11-ospf-is-is-compared` — objectives: 1.1.1
- `12-ospf-multiarea-faults` — objectives: 1.2.1, 1.2.2
- `13-is-is-multilevel-faults` — objectives: 1.3.1, 1.3.2

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts spri 00-getting-started 11-ospf-is-is-compared 12-ospf-multiarea-faults 13-is-is-multilevel-faults`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Read `factory/reports/A-spri.md` first (facts checked, doubts, changed chapter numbers; the header of `content/spri/course/course.yaml` says which chapter owns a shared subject) and, in `factory/reports/R-cisco-33.md`, the guide list (§3.4, §3.5), the standards (§3.6), the traps (§3.7) and the doubts (anything marked [WS] or [TOC]: open the page before you use it). SPCOR, written in the same wave, is the core exam: it describes segment routing and configures the basics (`content/spcor/`). ENARSI and ENCOR teach OSPF, BGP basics, route maps, BFD and multicast basics on IOS XE (grep `content/{spcor,enarsi,encor}/`): start where they stop, and do not copy their text or their questions. IOS XR first, IOS XE second; every command or output says which system runs it. Configuration and `show` output go in ```` ```text ```` blocks with the prompt (`RP/0/RP0/CPU0:R1#` on IOS XR, `R1#` on IOS XE); every command, keyword and output field is one that you saw on a Cisco configuration guide, command reference or tech note for that system. If you can't find an output, use a small table of facts instead of inventing one. Documentation addresses and AS numbers only (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32, 10.0.0.0/8 for the core, AS 64496 to 64511 and 65536 to 65551). A troubleshooting question gives the evidence that decides and has one possible cause; recompute every metric, prefix range, label (SRGB base + index), RPF choice and best path. Default values that decide are in the stem, unless the current guide states them for the named system. No release number, hardware model, TI-LFA tiebreaker priority, TTL security with multihop on IOS XR, default prefix limit or IOS XR dampening default decides. No Telnet, no plain-text or Type 7 password: a keychain. 6to4 and multicast ASM between domains are taught as outdated; the phantom RP gets two questions at most. No automation, QoS, L2VPN, EVPN or L3VPN beyond 6PE and multicast. If a site refuses access, don't work around it: use another accepted source and note it. 

Current names and retired products: last bullet of `factory/profiles/spri.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/spri/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
