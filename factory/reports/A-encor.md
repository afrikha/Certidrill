# A-encor — architect report (2026-12-08)

Cisco CCNP Enterprise core exam, Implementing Cisco Enterprise Network Core Technologies v1.2 (350-401 ENCOR), code `encor`, English only.

## Files written

- `content/encor/objectives.yaml`: 6 domains, 27 groups (the numbered topics), **47 objectives** (32 lettered sub-items + 15 topics without sub-items), text verbatim from `factory/sources/cisco/350-401-v1.2.txt` (line breaks joined, page footers ignored; 4.1 keeps Cisco's "using such as debugs").
- `content/encor/blueprint.yaml`: version `350-401 ENCOR v1.2`, 120 min, 95–105 questions (hypothesis), pass 80/100, all-or-nothing scoring, typeMix 0.68–0.78 / 0.14–0.20 / 0.05–0.09 / 0.02–0.05, difficulty 0.25/0.5/0.25, no case study or series, `maxPerObjective: 4`, readiness and progression copied from `content/ccna/blueprint.yaml`, 10 new level titles (Trunk negotiator, EtherChannel bundler, Spanning tree tuner, OSPF area planner, eBGP peer, Overlay builder, Fabric engineer, Assurance analyst, Automation engineer, Enterprise core professional).
- `content/encor/course/course.yaml`: 7 modules (`intro` + 6 domains), **30 chapters** (`00-getting-started` + 29), `00` and `11-design-high-availability` free, all draft, `references: []`.
- `factory/plans/encor.json`: `level: professional`, `bankTotal: 1103` (= ceil(105 × 10 × 1.05)); each of the 47 objectives in exactly one chapter (checked by script), `00-getting-started` empty.
- `factory/profiles/encor.md` (497 words).

## Checks

- `npx tsx factory/check-cert.ts encor`: `referential OK: encor v350-401 ENCOR v1.2, 6 domains, 47 objectives`; 77 course problems, all expected (30 chapter files missing + 47 objectives covered by no section).
- `npm run -s content:validate -- --cert encor`: 77 problems, the same expected course problems only; no blueprint or objectives problem, no unknown code or vendor message.

## Decisions and unusual points

- **Domain codes** as the task names them: `architecture`, `virtualization`, `infrastructure`, `assurance`, `security`, `automation`. Domain titles verbatim ("Network Assurance", "Automation and Artificial Intelligence").
- **Groups 3.1, 3.2, 3.3** have the bare titles "Layer 2", "Layer 3", "IP Services" (verbatim topic text).
- **maxPerObjective 4** = ceil(105 × 0.30 / 11) + 1; architecture, security and automation also give 4, virtualization and assurance 3.
- **Chapter plan (30 incl. 00)**. Heavy topics split: 3.1 -> 31 (trunking + EtherChannel, both "Troubleshoot static and dynamic…") and 32 (spanning tree); 3.2 -> 33 (EIGRP vs OSPF), 34 (OSPF), 35 (eBGP); 3.3 -> 37 (NTP/PTP), 38 (FHRP), 39 (multicast). Merges, to stay within 30 chapters and single-digit ids per section: **2.1 + 2.3** in `21-virtualization-lisp-vxlan` (both descriptive; this puts 2.1/2.3 before 2.2 in chapter order); **3.2.d PBR + 3.3.b NAT/PAT** in `36-pbr-nat` (crosses two topics of section 3; chosen for word budget, both match traffic with ACLs/route maps); **4.2 + 4.3** (NetFlow + SPAN); **6.2 + 6.3** (JSON + YANG); **6.4 + 6.5** (APIs + response codes); **6.6 + 6.7** (EEM + orchestration tools). Writers of 21, 36, 42 and 63 should watch the 2,200-word ceiling.
- **`00-getting-started` minutes = 10** (as ccna and ccna-auto), not 15–25: the 15–25 range is applied to the 29 topic chapters (15, 20 or 25).
- **Profile traps** come from the task list; no protocol fact (port, timer, default) was added beyond what the task names, so nothing there needs verification beyond the course writers' usual checks.

## Doubts

- **Question count 95–105**: Certidrill hypothesis (not published), noted in the blueprint header.
- **Names bullet**: taken from R-cisco-6 §3 (release-notes renames, Catalyst Center and ISE product pages, SD-WAN support page); no page refetched. R-cisco-6 notes that Cisco's marketing SD-WAN page is now titled "Cisco SD-WAN" while the exam keeps "Cisco Catalyst SD-WAN": the profile keeps the exam wording.
- **SaltStack**: named in the task's trap list; its current product name was not verified. Writers should check before using it in an answer.
- `lib/vendors.ts`: `cisco.catalogOrder` already lists `encor`; nothing to add there. `lib/` not edited.

## Documentation hosts not in `lib/vendors.ts` (cisco)

Likely needed for references of 6.7 (agent vs agentless tools), not currently listed (checked against `docsHosts`):

- Puppet documentation: `help.puppet.com` (current docs host; older `www.puppet.com/docs/` pages) — not verified which one is current.
- Chef documentation: `docs.chef.io`.
- Salt documentation: `docs.saltproject.io`.

Possibly useful, optional: `www.json.org` (JSON grammar; RFC 8259 on `www.rfc-editor.org` is already allowed and suffices). Already listed and sufficient for the rest: `www.cisco.com` (IOS XE guides, SD-WAN, SD-Access, Catalyst Center docs), `developer.cisco.com` (Catalyst Center and SD-WAN Manager APIs), `www.rfc-editor.org` (LISP, VXLAN, PIM, MSDP, IGMP, NETCONF, RESTCONF, YANG, NTP), `standards.ieee.org` (802.1Q, 802.1AX, 802.1w/s, 802.1AE MACsec, IEEE 1588 PTP), `docs.python.org`, `docs.ansible.com`.
