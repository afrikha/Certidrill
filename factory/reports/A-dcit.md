# A-dcit — architect report (2026-12-23)

Cisco CCNP Data Center concentration exam, Troubleshooting Cisco Data Center Infrastructure v1.2 (300-615 DCIT), code `dcit`, English only.

## Files written

- `content/dcit/objectives.yaml`: 5 domains, 19 groups, **55 objectives** (14 / 11 / 8 / 9 / 13): 44 lettered sub-topics and 6 topics without sub-topics verbatim, plus 5 objectives from the split topics 1.2 (three) and 5.2 (two).
- `content/dcit/blueprint.yaml`: 90 min, 55–65 questions (hypothesis, said in the header), pass 80/100; mixes, readiness and progression values from `content/dcai/blueprint.yaml`; `maxPerObjective: 3`; 10 new level titles.
- `content/dcit/course/course.yaml`: 6 modules, **31 chapters** (`00-getting-started` + 30), `00` and `11` free, all draft, `references: []`. The header says which chapter owns each shared subject.
- `factory/plans/dcit.json`: `professional`, `bankTotal: 683`; every objective in exactly one chapter of its own domain (checked by script).
- `factory/profiles/dcit.md`: under 500 words.

## Checks

- `npx tsx factory/check-cert.ts dcit`: `referential OK: dcit v300-615 DCIT v1.2, 5 domains, 55 objectives`; 86 course problems, all expected (31 missing chapter files, 55 objectives covered by no section).
- `npm run -s content:validate -- --cert dcit`: the same 86, nothing on the blueprint or the objectives. `lib/vendors.ts` refuses nothing.
- Titles and objectives were generated from the saved exam text by script, not retyped.

## Decisions

- **maxPerObjective 3**: ceil(65 × w / n) + 1 = network 3, compute 3, storage 3, automation 3, operations 2.
- **Splits suggested by the task and not made: VXLAN EVPN (control and data plane) and upgrades (NX-OS, ACI, MDS).** Each is one objective, and every objective must be in one chapter. Chapters 16 and 51 hold them whole, 25 minutes each. If 2,200 words are too few, split the objective (objectives, course.yaml and plan change).
- **Merges to stay at 31**: PIM + FHRP (13); ACI discovery + access policies (17); VMM + tenant policies (18); chassis + IOM and fabric interconnect compatibility (22: 2.2.a, 2.4.c, 2.4.d); VIC + firmware compatibility + UCS upgrades (26: 2.4.a, 2.4.b, 2.5); NPV/NPIV + FCID (33); zoning + device alias + CFS (34); 5.3.b + 5.4 (53); 5.3.a + 5.6 (56). There is no separate "hardware interoperability" chapter.
- Densest chapters: 16, 17, 18, 34 and 42. DCCOR chapters 11 and 13 went over 2,200 words on fewer subjects taught from zero: writers must recall in a line and spend the words on symptoms.

## Weights for the task generator

Relative weight per objective, 1.0 = the average of its domain; each domain sums to its number of objectives. Average questions per objective at 683: network 12.2, compute 15.5, storage 12.8, automation 11.4, operations 10.5.

| Topic | Average | Per objective | Reason |
|---|---|---|---|
| 1.1 | 0.9 | 1.1.1 1.0; 1.1.2 1.0; 1.1.3 0.8; 1.1.4 0.8 | OSPF and BGP also carry the underlay and overlay; PIM and FHRP have fewer documented symptoms |
| 1.2 | 0.97 | 1.2.1 0.8; 1.2.2 0.8; 1.2.3 1.3 | vPC has the most distinct failures |
| 1.3 | 1.7 | one objective | A whole numbered topic in one objective |
| 1.4 | 0.97 | 1.4.1 0.8; 1.4.2 1.1; 1.4.3 0.8; 1.4.4 1.1; 1.4.5 1.0; 1.4.6 1.0 | Access policies and contracts have the most separate causes |
| 2.1 | 1.5 | one objective | A whole topic in one objective |
| 2.2 | 1.08 | 2.2.1 1.0; 2.2.2 1.2; 2.2.3 1.2; 2.2.4 0.9 | Network and storage list more items than the others |
| 2.3 | 1.5 | one objective | A whole topic: pinning, uplinks, failover |
| 2.4 | 0.63 | 2.4.1 0.7; 2.4.2 0.6; 2.4.3 0.6; 2.4.4 0.6 | Facts must be given in the stem, which limits variety |
| 2.5 | 1.2 | one objective | A whole topic, but it overlaps 2.4.b |
| 3.1 | 1.0 | 3.1.1 1.0; 3.1.2 1.2; 3.1.3 1.0; 3.1.4 0.8 | Credit starvation is specific to this exam |
| 3.2 | 1.0 | 3.2.1 0.8; 3.2.2 1.4; 3.2.3 0.9; 3.2.4 0.9 | Zoning is the most frequent cause and has the most states |
| 4.1 | 0.9 | 4.1.1 1.0; 4.1.2 0.8 | The scheduler has few failure modes |
| 4.2 | 1.03 | 4.2.1 0.9; 4.2.2 1.2; 4.2.3 0.8; 4.2.4 1.0; 4.2.5 1.2; 4.2.6 1.1; 4.2.7 1.0 | API codes, Ansible and Terraform give the richest evidence |
| 5.1 | 1.7 | one objective | Three platforms in one objective |
| 5.2 | 1.1 | 5.2.1 1.1; 5.2.2 1.1 | Equal: two products named side by side |
| 5.3 | 0.95 | 5.3.1 0.6; 5.3.2 1.1; 5.3.3 1.2; 5.3.4 0.9 | 5.3.a repeats 5.6.b and 5.6.c; 5.3.c holds three features |
| 5.4 | 1.2 | one objective | A whole topic, narrow |
| 5.5 | 0.9 | 5.5.1 0.9; 5.5.2 0.9 | Few documented symptoms |
| 5.6 | 0.77 | 5.6.1 0.7; 5.6.2 0.8; 5.6.3 0.8 | Shares its subject with 5.3.a |

With these weights the biggest chapters are 34 (about 41 questions), 26 (39), 22 and 42 (34), 24 (33); the smallest is 44 (11).

## Points for the writers (read on the documentation today)

www.cisco.com pages were read with WebFetch, which returns extracts: check a quote before copying it.

- **vPC and Bridge Assurance**: the NX-OS 10.6(x) troubleshooting guide says for a vPC in blocking state "Do not enable BA on the vPC." It is a different case from the peer link, which is port type network.
- **vPC and HSRP**: same guide: hosts that use the physical MAC address of one peer as gateway cannot get beyond their VLAN; the peer gateway feature is the workaround. VLANs allowed on a vPC and not on the peer link are suspended.
- **LACP**: a member without LACP PDUs is suspended by default; it is individual only with `no lacp suspend-individual`. The exhibit must show the setting or the port flag.
- **NPIV on MDS**: the 9.x guide says NPIV is enabled by default since 8.4(2) (DCCOR chapter 32 found two wordings). An "NPIV is missing on the core" question must show that it is disabled. The NPV page describes no symptom for it, nor for a server interface without an NP uplink in its VSAN; it does say that logins fail when the device is configured in a different VSAN.
- **Credits** (tech note 226524): TxWait counts in units of 2.5 µs; `tx-credit-not-available` means 100 ms at zero credits; credit loss recovery starts after 1 second on F ports and 1.5 seconds on E ports and uses a link reset (LR), without a link flap. The note does not define "slow drain" or "over-utilization" in the extract: take the definition from the MDS interfaces guide.
- **ACI discovery** (note 218031): 12 numbered checks of `show discoveryissues` (LLDP, infra VLAN, DHCP, versions, SSL certificate, time...). A leaf keeps the first infra VLAN it receives by LLDP; `infra-vlan-mismatch` appears in `lldpIf.wiringIssues`. Use only the node states that a page shows: this one has out-of-service, downloading-boot-script and in-service.
- **MACsec**: `show macsec mka session` prints Secured or Pending. The guide says a CKN mismatch makes the session fail (a fallback key can take over) and that a peer with cipher suites outside the enforced list stays pending. It describes no symptom for a CAK or confidentiality offset mismatch in the part read (the last fifth of the page was not read).
- **Drives** (UCS Manager storage guide 4.3): "Locked" = the disk key does not match the controller key. After Unlock Disk (local key) or Unlock For Remote (KMIP) the state is Foreign Secured, and the foreign configuration must be imported or cleared. A forgotten local key means lost data. I did not look for a 6.0 edition of this page.
- **SAN boot** (note 115764, old): check FLOGI, FCID and VSAN, then zoning, then target WWPN and LUN ID. A LUN seen at boot but not by ESXi probably means a missing driver.
- **Intersight troubleshooting page** (read in full through its own Markdown file in Playwright): all VLANs of a vNIC must be on one uplink or uplink port channel, or the profile deployment fails and the vEthernet goes down. Native VLANs that differ between Ethernet Network Group policies make the deployment fail. Device connector checks: Intersight Management enabled, DNS, NTP, firewall, proxy, certificate. A firmware upgrade needs the connector's access mode set to allow control.
- **UCS pinning differs by tool**: in UCS Manager, soft pinning brings the vNIC down without a VLAN fault, hard pinning drops only the VLAN with a warning (DCCOR chapter 23). State the mode.
- **Ansible**: "unable to open shell" generally points to authentication; the default command timeout is 30 seconds. **Terraform**: `plan -refresh-only` shows changes made outside Terraform; `-detailed-exitcode` changes the exit codes.

## Doubts

- Question count is a hypothesis; count, passing score and formats are not published. The 2.5 / 5.1 split is Certidrill's reading.
- Traps not listed above rest on DCCOR and DCACI chapters, which cite their Cisco pages, or on R-cisco-26; I did not reread those pages.
- The 10.6(x) addresses for HSRP, VRRP, OSPFv3 and PIM are still not captured: one search found only the index of the unicast guide (`N9K-CFG` + `unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/…_index.html`) and its PDF. Start from the index.
- "PIM without RPF neighbor" is kept as "no RPF path", the wording of DCCOR chapter 12.
- No page refused access and none addressed an instruction to an AI in the extracts read. One guessed Terraform address (state locking) answered 404 and is not used. Each www.cisco.com fetch was alone in its message. No git command, no sub-agent.
