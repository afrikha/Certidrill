# Task Q-spcor-1a — role QUESTIONS, certification SPCOR, domain `architecture`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/spcor.md`.

Write **56 standalone questions** (no case study, no series) in `content/spcor/questions/architecture/`, id prefix **`spcor-1a-`**:

- `1.1.1`: 10 questions
- `1.1.2`: 5 questions
- `1.1.3`: 5 questions
- `1.1.4`: 4 questions
- `1.2.1`: 3 questions
- `1.2.2`: 5 questions
- `1.2.3`: 8 questions
- `1.3.1`: 4 questions
- `1.3.2`: 4 questions
- `1.3.3`: 4 questions
- `1.3.4`: 4 questions

Type mix for the batch (approximate): single 41, multi 9, dragdrop 4, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `spcor-1b-`, `spcor-1c-` (other objectives).
Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-1a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-spcor.md` first (facts checked, doubts; the header of `content/spcor/course/course.yaml` says which chapter owns a shared subject) and, in `factory/reports/R-cisco-32.md`, the versions and names, the guide list (§3.6) and the doubts (anything marked [WS] or [TOC]: open the page before you use it). `factory/reports/R-cisco-33.md` §3.7 lists traps read on the IOS XR pages. SPRI, written in the same wave, is the concentration exam that goes further on BGP faults, RPL, multicast and segment routing (`content/spri/`). ENCOR and ENARSI teach OSPF, BGP basics, route maps, CoPP, QoS and NETCONF on IOS XE (grep `content/{encor,enarsi,spri}/`): do not copy their text or their questions. The reader has CCNA level: define a provider term before you use it, unless chapter 11 or 12 owns it. IOS XR first, IOS XE second; every command or output says which system runs it. Configuration and `show` output go in ```` ```text ```` blocks with the prompt (`RP/0/RP0/CPU0:R1#` on IOS XR, `R1#` on IOS XE); every command, keyword and output field is one that you saw on a Cisco configuration guide, command reference or tech note for that system. If you can't find an output, use a small table of facts instead of inventing one. Documentation addresses and AS numbers only (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32, 10.0.0.0/8 for the core, AS 64496 to 64511 and 65536 to 65551). Respect the verb of the topic: "Describe" topics (1.1 to 1.4, 1.6, 2.3, 2.7, 3.2, 3.3, 4.1, 5.1, 5.3 to 5.6) ask for behaviour, roles and choices, never for a command to remember. A fault question gives the evidence that decides and has one possible cause; recompute every metric, prefix, label (SRGB base + index), bandwidth and best path. "RPL" is spelled out in every stem (routing policy language or ring protection link). No release number, hardware model, rate, distance, gRPC TLS default or GTSM with multihop on IOS XR decides; behaviour that changed between IOS XR 24.x and 26.x is left out. No Telnet, no plain-text or Type 7 password: a keychain. RESTCONF on IOS XE only; no configuration of BGPsec or 802.1ah. 1.5.3 and 1.6.1 have no Cisco definition: the stem says what is looked for. Left to SPRI: dampening, MSDP, Auto-RP, BSR, SRLG, Tree SID, mapping server, 6PE, 6to4. If a site refuses access, don't work around it: use another accepted source and note it. 

Current names and retired products: last bullet of `factory/profiles/spcor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/spcor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
