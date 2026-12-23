# Task Q-spri-1c — role QUESTIONS, certification SPRI, domain `unicast`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/spri.md`.

Write **60 standalone questions** (no case study, no series) in `content/spri/questions/unicast/`, id prefix **`spri-1c-`**:

- `1.5.7`: 6 questions
- `1.5.8`: 6 questions
- `1.5.9`: 10 questions
- `1.5.10`: 9 questions
- `1.6.1`: 4 questions
- `1.6.2`: 3 questions
- `1.6.3`: 8 questions
- `1.6.4`: 6 questions
- `1.6.5`: 8 questions

Type mix for the batch (approximate): single 44, multi 10, dragdrop 4, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `spri-1a-`, `spri-1b-`, `spri-1d-` (other objectives).
Check: `CERT=spri npx tsx factory/validate.ts --prefix spri-1c-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-spri.md` first (facts checked, doubts, changed chapter numbers; the header of `content/spri/course/course.yaml` says which chapter owns a shared subject) and, in `factory/reports/R-cisco-33.md`, the guide list (§3.4, §3.5), the standards (§3.6), the traps (§3.7) and the doubts (anything marked [WS] or [TOC]: open the page before you use it). SPCOR, written in the same wave, is the core exam: it describes segment routing and configures the basics (`content/spcor/`). ENARSI and ENCOR teach OSPF, BGP basics, route maps, BFD and multicast basics on IOS XE (grep `content/{spcor,enarsi,encor}/`): start where they stop, and do not copy their text or their questions. IOS XR first, IOS XE second; every command or output says which system runs it. Configuration and `show` output go in ```` ```text ```` blocks with the prompt (`RP/0/RP0/CPU0:R1#` on IOS XR, `R1#` on IOS XE); every command, keyword and output field is one that you saw on a Cisco configuration guide, command reference or tech note for that system. If you can't find an output, use a small table of facts instead of inventing one. Documentation addresses and AS numbers only (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32, 10.0.0.0/8 for the core, AS 64496 to 64511 and 65536 to 65551). A troubleshooting question gives the evidence that decides and has one possible cause; recompute every metric, prefix range, label (SRGB base + index), RPF choice and best path. Default values that decide are in the stem, unless the current guide states them for the named system. No release number, hardware model, TI-LFA tiebreaker priority, TTL security with multihop on IOS XR, default prefix limit or IOS XR dampening default decides. No Telnet, no plain-text or Type 7 password: a keychain. 6to4 and multicast ASM between domains are taught as outdated; the phantom RP gets two questions at most. No automation, QoS, L2VPN, EVPN or L3VPN beyond 6PE and multicast. If a site refuses access, don't work around it: use another accepted source and note it. 

Current names and retired products: last bullet of `factory/profiles/spri.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/spri/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
