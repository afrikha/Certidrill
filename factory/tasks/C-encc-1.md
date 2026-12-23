# Task C-encc-1 — role COURSE, certification ENCC (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/encc.md`, `content/encc/objectives.yaml` and `content/encc/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/encc/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/encc.md)
- `11-internet-based-connectivity` — objectives: 1.1.1, 1.1.2
- `12-private-connectivity-mpls-colocation` — objectives: 1.2.1, 1.2.2
- `13-sdci-cross-connect` — objectives: 1.2.3

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts encc 00-getting-started 11-internet-based-connectivity 12-private-connectivity-mpls-colocation 13-sdci-cross-connect`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Read `factory/reports/A-encc.md` first (facts checked, doubts, points for the writers) and the names and versions of `factory/reports/R-cisco-23.md`. ENSDWI teaches SD-WAN, ENCOR and ENARSI teach BGP, OSPF and IPsec, ENSLD the private connections to the cloud (grep `content/{ensdwi,encor,enarsi,ensld}/`): stay on the connection to a cloud, a SaaS or a secure internet gateway, and do not copy their text or their questions. Take the tunnel parameters, limits and behavior of the cloud side from the provider's page, the IOS XE syntax from the 17.x guides, with strong algorithms only (no 3DES, MD5 or DH group 2). Give in the stem or exhibit every provider value that decides. A configuration that spans the two ends must agree on both (addresses, ASN, keys, proposals). If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/encc.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/encc/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
