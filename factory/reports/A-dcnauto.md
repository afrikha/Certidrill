# A-dcnauto — architect report (2026-12-22)

Cisco concentration exam of CCNP Data Center and CCNP Automation, Automating Cisco Data Center Networking Solutions v2.0 (300-635 DCNAUTO), code `dcnauto`, English only.

## Files written

- `content/dcnauto/objectives.yaml`: 5 domains (`foundation`, `iac`, `programmability`, `operations`, `ai`), 26 groups, **29 objectives** (5 / 7 / 7 / 7 / 3), extracted by script from `factory/sources/cisco/300-635-v2.0.txt`.
- `content/dcnauto/blueprint.yaml`: generated from ENAUTO's; only the header, certification, version, `maxPerObjective`, level titles and domains differ (checked with `diff`). 90 min, 55–65 questions (hypothesis, said in the header), pass 80/100, weights 0.15 / 0.25 / 0.25 / 0.25 / 0.10.
- `content/dcnauto/course/course.yaml`: 6 modules, **28 chapters** (`00-getting-started` + 27), `00` and `11-yang-models` free, all draft, `references: []`.
- `factory/plans/dcnauto.json`: professional, `bankTotal: 683`; each objective in exactly one chapter of its own domain (asserted by the script).
- `factory/profiles/dcnauto.md`: 350–500 words.

## Checks

- `npx tsx factory/check-cert.ts dcnauto`: `referential OK: dcnauto v300-635 DCNAUTO v2.0, 5 domains, 29 objectives`; 57 course problems, all expected (28 missing chapter files + 29 objectives covered by no section).
- `npm run -s content:validate -- --cert dcnauto`: the same 57 only; nothing on blueprint or objectives.
- `lib/vendors.ts`: nothing refused. 19 sample URLs (grpc.io, protobuf.dev, opengitops.dev, docs.kernel.org/networking, pyang, gNMI, gNOI, CiscoDevNet, Terraform Registry, man7, Genie, Nautobot, NetBox, tcpdump, Requests) pass `isDocsUrl` for cisco.

## Decisions

- **maxPerObjective 4**: foundation 3, the four others 4.
- **Split 2.3 and 2.4** as the task asks: device half first (`.1`), controller half second (`.2`); the group title keeps the full topic text.
- **Codes 3.3.a / 3.3.b** are 3.3.1 "Bash" and 3.3.2 "Python Scripting"; the group title ends with Cisco's "using".
- **Two merges only**: 4.1 + 4.2 (41) and 5.1 + 5.2 (51). If 51 does not fit 2,200 words, split it (29 chapters).
- **4.6 and 4.7 are one objective each, so one chapter each** (45, 46). 46 (veth, bridges, VLANs, subinterfaces, bonds, captures) is the tightest chapter: the task's idea of two chapters would need a split of 4.7, which the task does not list.
- Boundaries between neighbouring chapters are in the `course.yaml` header. `00` has 10 minutes, as ENAUTO.
- `cisco.nd`, `cisco.dcnm` and the Terraform providers `ndfc`, `dcnm`, `nd` are named, not used in code.

## Read on the documentation today, useful to the writers

NX-OS 10.6(x) Programmability Guide unless said otherwise. Read through a page summariser: reopen the page before quoting a value.

- **NETCONF**: `get` and `get-config` need an explicit namespace and filter for OpenConfig and device models, otherwise an error; namespace `http://cisco.com/ns/yang/cisco-nx-os-device`; candidate, running, startup; confirmed commit 600 s.
- **gNMI**: configured under the gRPC feature; Get accepts JSON only; no wildcard in Set or in ON_CHANGE. OpenConfig specification: Set order is delete, (union_replace), replace, update; `sample_interval` is in nanoseconds in the protocol, whereas the telemetry CLI uses milliseconds.
- **gNOI**: no separate configuration; OS Install, Cert Rotate and Cert Install are not supported.
- **Telemetry**: `sample-interval 0` = event-based; `use-vrf`, management VRF if none is set. The part read does not call the method "dial-out" in its text (only `mdtDialout`).
- **NX-API CLI**: the page contradicts itself on the default state (Security section: disabled; Transport section: HTTPS enabled by default). Do not ask about the default; show `feature nxapi`. Chunking: show commands only, XML output only.
- **NX-API REST**: that chapter documents PUT and POST replace but neither the login call nor class queries. Look for them on developer.cisco.com.
- **Python**: `cli()` returns raw text, `clid()` JSON (exception if the command has no structured output), `clip()` prints and returns nothing; `source` runs from `bootflash:scripts`.
- **Bash**: the page warns not to use `sudo su -` ("the system hangs"); packages with `dnf`.
- **POAP** (Fundamentals guide): USB before DHCP; `#md5sum=` line in the script, `.md5` companion files; the USB script name appears both as `poap_script.py` and `poap.py`: do not ask it.
- **Nexus Dashboard**: templates have properties, variables, annotations and content, with `$$name$$`; policy priority 1 to 1000, default 500, lower number first (Dynamic Load Balancing policies: up to 2000); Push Config runs no compliance check. Template creation is off by default since 4.1.1: say it in the course, build no answer on it.
- **ACI Design Guide**: "1 bridge domain = 1 EPG = 1 VLAN" is "commonly referred to as a network-centric design"; one tenant can mix both designs.
- **Linux**: `vlan_filtering` is off by default on a bridge, default PVID 1; bonding default mode is balance-rr, only 802.3ad uses LACP.
- **Jinja**: an undefined variable prints as an empty string by default, other operations fail; `trim_blocks` and `lstrip_blocks` off by default; no `break` or `continue` by default.
- **Genie**: `genie learn`, `genie parse`, `genie diff`, with default exclusions in `diff` (`--no-default-exclusion`, `--exclude`).

## Left out or not verified

- **`dcos-` prefixes, `dohost`, `ip netns` names on NX-OS**: not found on the Bash page, so not in the profile.
- Not reopened today, taken from R-cisco-20: DPUs and Hypershield, Nexus Dashboard MCP server, provider and collection status. vPC with 802.3ad bonds and MTU traps come from the task's list, not checked on a page.
- `cisco.nxos.nxos_vlans` page: lists the states but says nothing on connections or check mode; the NX-OS platform options page does for connections.

## Doubts and access

- **registry.terraform.io** answers with its title only (JavaScript page): the arguments of `nxos` and `aci` could not be read there. Chapters 25 to 27 need another accepted source, the provider repositories on GitHub (`/CiscoDevNet/`), not tried here.
- No site refused access. Very long pages are read in parts (telemetry, ACI Design Guide): use the offset.
- Question count 55–65 is a hypothesis. "gNMI and gRPC" in 4.4 is read as gNMI dial-in and gRPC dial-out (R-cisco-20).
- Question load at 683: about 24 per objective in domains 2 to 4, 23 in `ai`, 20 in `foundation`; 1.3 (DPUs) and 4.1 (simulation) are thin for that number.
