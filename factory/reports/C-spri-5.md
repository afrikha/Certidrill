# C-spri-5 — course chapters 22 to 25 (multicast), SPRI, 2026-12-23

## Files

| Chapter | Objectives | Words (`wc -w`) |
| --- | --- | --- |
| `22-pim-sm-asm-ssm.en.md` | 2.1.2, 2.2.3, 2.3.3 | 2161 |
| `23-rendezvous-points-bidir.en.md` | 2.3.1, 2.3.2 | 2096 |
| `24-interdomain-msdp-mp-bgp.en.md` | 2.1.3, 2.2.2, 2.2.4, 2.3.4 | 2105 |
| `25-mldp-multicast-faults.en.md` | 2.2.5, 2.4.1, 2.4.2 | 2177 |

`npx tsx factory/check-cert.ts spri` with the four chapters: 0 problem.

## Sources (for `references` in course.yaml)

All read on 2026-12-23 with WebFetch, which returns extracts: check a sentence on the page before quoting it.

- IOS XR command reference, ASR 9000 (current): https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/multicast/command/reference/b-multicast-cr-asr9000/ — `m-pim.html`, `m_mr_msdp.html`, `m-igmp.html`, `m-mcast-routing-fwding.html`
- IOS XR guides: ASR 9000 26.x `Implementing-layer3-multicast.html` and `implementing-bgp.html` (Multiprotocol BGP); NCS 5500 26.x https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/multicast/26xx/configuration/guide/b-multicast-cg-ncs55k-26xx/implementing-multicast.html (`ssm range`, `static-rpf`, BSR, mLDP); Cisco 8000 24.x https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/multicast/24xx/configuration/guide/b-multicast-cg-cisco8k-r24xx/implementing-layer3-multicast-routing.html (separate multicast table)
- mVPN profiles on IOS XR (7, 8, 14): https://www.cisco.com/c/en/us/support/docs/ip/multicast/200512-Configure-mVPN-Profiles-within-Cisco-IOS.html
- IOS XE, https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-multicast/ip-multicast/ — `m_imc_basic_cfg-0.html`, `m_imc_msdp_im_pim_sim.html`, `m_imc_ssm_map-0.html`, `m_imc-inband.html`, `m_ip6-pimv6-anycast-rp-xe.html`; `m_ip6-mcast-add-sup-mbgp-xe.html` in the IP routing guide
- BIDIR on IOS XE (`show ip pim interface df`): https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipmulti_pim/configuration/xe-3s/asr903/17-1-1/b-imc-pim-xe-17-1-asr900/m-bidirectional-pim.html
- Tech notes: https://www.cisco.com/c/en/us/support/docs/ip/ip-multicast/16450-mcastguide0.html (RPF, TTL, `INVALID_RP_JOIN`, order of the RPF tables), `13726-57.html` (`show` commands), `9356-48.html` (Auto-RP: highest address wins) in the same folder
- RFC 7761, 4607, 5015, 5059, 4610, 3446, 3618, 4611, 4760, 4875, 6388, 6826, 8815 (text read)

## Doubts (no question may depend on them)

- **BGP unicast routes and RPF on IOS XR.** The guide lists what feeds the separate multicast table (BGP multicast routes, multicast-intact, IGP routes). That BGP *unicast* routes are absent is read from this list; no sentence says it. Chapters 24 and 25 (the multidomain case) rest on it. A question must put the rule in the stem. For IPv6 on IOS XE the page says it outright.
- **Default priority of a candidate RP**: 1 in the IOS XR command reference, 0 on IOS XE, 192 in RFC 5059. Give the value in the stem.
- **`ssm range` on IOS XR**: not stated whether a configured list replaces 232.0.0.0/8 or adds to it. The course lists both ranges.
- **BIDIR and anycast RP on IOS XR**: the current guide says "not supported", but names release 4.2.1. Not in the course.
- **PIM anycast RP (RFC 4610) for IPv4 on IOS XR or IOS XE**: no page found, only IPv6 on IOS XE. That page has an inconsistent example (two different anycast addresses): don't copy it.
- **Phantom RP**: the unowned address is in RFC 5015 and in the IOS XR guide (preferred redundant RP for BIDIR). The two-mask method is on no Cisco page read; it is longest match only. That OSPF announces a loopback as a /32 by default was not opened on a page today. Two questions at most.
- **In-band mLDP**: SSM only on IOS XE; the Cisco 8000 guide says shared-tree-only. Don't ask which trees it supports on IOS XR.
- **BSR border on IOS XR**: no command found; `ip pim bsr-border` is given for IOS XE only.
- **IOS XR `show mrib route` and `show mfib route`**: only fragments seen. Use `show pim topology`, `show pim group-map`, `show pim rpf`, `show msdp sa-cache`, `show mpls mldp neighbors`.
- **`show pim rpf` with a source address** was not seen: don't write that form.
- **Exhibits**: layouts come from Cisco samples; addresses, interfaces and counters are adapted. In `show pim topology` (chapter 22) the combination of a local receiver and a remote source on the RP is mine, consistent with RFC 7761 (immediate and inherited lists). The IOS XE outputs of chapter 25 are shortened.
- `ip msdp cache-rejected-sa` was seen in search extracts of the IOS command reference, not on an opened page. The IPv4 form of `address-family … multicast` on IOS XE is not shown in the course (only IPv6 was seen).
- MSDP passwords: the IOS XR reference shows only `password {clear | encrypted}` (MD5). No keychain found, so no password command is shown.

## Chapter to complete / correct

- `course.yaml`: `references` are empty for the four chapters; use the list above.

## Rules and access

- **One slip**: one message held a www.cisco.com WebFetch and a second WebFetch (rfc-editor.org). All other www.cisco.com calls were alone in their message. No `curl` on www.cisco.com.
- No refusal. Two old command-reference addresses (ASR 9000 4.2, IOS `imc_s1.html`) returned a general support page; the current references were used instead.
- No instruction addressed to an AI in the pages. No git, no sub-agent, `course.yaml` untouched. RFC texts are in the private scratch folder.
