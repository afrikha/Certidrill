# C-spcor-3 — COURSE, SPCOR (350-501 v1.1), English only (2026-12-23)

Files written in `content/spcor/course/chapters/`:

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `18-management-plane-ddos.en.md` | 1.6.1, 1.6.2, 1.6.3, 1.6.4 | 2,163 |
| `19-data-plane-security.en.md` | 1.7.1, 1.7.2, 1.7.3, 1.7.4 | 2,060 |
| `21-is-is-areas-routes.en.md` | 2.1.1, 2.1.2 | 1,982 |
| `22-is-is-metrics-topologies.en.md` | 2.1.3, 2.1.4 | 1,998 |

`npx tsx factory/check-cert.ts spcor` on the four chapters: 0 problem.

## Rule slip

**Once**, a www.cisco.com WebFetch was not alone in its message: the ASR 9000 RTBH tech note (116386) went with an empty shell command (`true`). All the other fetches of that site were alone. No `curl` on www.cisco.com, no git, no sub-agent.

## Figures recomputed

- 18: 200 machines × 1 Mbps × 50 = 10,000 Mbps; the two peering routers add up to 7,000 + 3,000 = 10,000 Mbps.
- 21: system IDs of 10.0.0.21, .11, .29; 10.10.32.0/24 to .39.0/24 → 10.10.32.0/21; default route 10 + 70 = 80, leaked prefix 30 + 20 = 50.
- 22: 10 + 10 = 20 against 10 and 1000; IPv6 through R2 = 20.

## Sources (read 2026-12-23)

www.cisco.com pages were read with WebFetch, which returns extracts: check a sentence before quoting it. `R-sec`, `R-ip`, `R-rt`: prefixes of R-cisco-32, section 3.6. `SEC/` = https://sec.cloudapps.cisco.com/security/center/resources/ ; `X17R/` = https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/

- **18**: `R-sec` `configuring-aaa-services.html` (whole page, three parts: task IDs, method lists, fallback, accounting, TACACS+ over TLS); `SEC/Cisco-IOS-XR-HardeningGuide` (management plane protection, no HTTP server on IOS XR); `SEC/IOS_XE_hardening` (TACACS+ and RADIUS, section "Traffic Identification and Traceback", classification ACLs); `SEC/guide_ddos_defense.html` (three categories, amplification, names of the six phases); `SEC/service_provider_infrastructure_security.html` (six phases, traceback phase, backscatter traceback, sinkhole, scrubbing); RFC 8907, 9887, 2865, 8040, 6750, 6585, 3882.
- **19**: uRPF: `R-ip` `Implementing-cisco-express-forwarding.html`, https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/security/b-system-security-cr-cisco8000/m-urpf-commands-8k.html , https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/interface/command/ir-cr-book/ir-i1.html (IOS XE: default route, null interface, access list), RFC 3704. ACL: `R-ip` `Implementing-access-lists-and-prefix-lists.html`, https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/ip-addresses/command/reference/b-ip-addresses-cr-asr9000/b-ipaddr-cr-asr9k_chapter_01.html (counter output), `SEC/IOS_XE_hardening` (infrastructure ACL). RTBH: https://www.cisco.com/c/en/us/support/docs/routers/asr-9000-series-aggregation-services-routers/116386-configure-asr9000-00.html , https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-route-filtering-and-policy-enforcement/remotely-triggered-blackhole-filtering.html , `SEC/ipv6_remotely_triggered_black_hole` (full configurations on both systems), RFC 5635. MACsec: `R-sec` `implementing-macsec-encryption.html` (first 100,000 of 241,773 characters), https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/macsec/configuration/xe-17/macsec-xe-17-book/m_wan_macsec_MKA_support_enhancements.html
- **21, 22**: `R-rt` `implementing-is-is.html` (whole page, two parts); IS-IS commands https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5000/routing/b-ncs5000-routing-cli-reference/b-ncs5000-routing-cli-reference_chapter_01.html (metric, metric styles, propagate, redistribute, overload bit); output formats https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-1/routing/command/reference/routing_cr41xr12k_chapter3.html (old release 4.1); IOS XE: `X17R/m_irs-ovrvw-cf.html`, `X17R/m_irs-netd-0.html`, `X17R/m_ip6-route-mult-isis-xe.html`, https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-route-isis-xe.html , https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_isis/command/irs-cr-book/irs-l1.html ; RFC 1195, 5120, 5302, 5305, 5308.

## Doubts (no question may depend on these)

1. **1.6.1 Traceback.** Cisco doesn't define it in the topics. Two Cisco documents use the word in the sense of the chapter (traceback phase, "Traffic Identification and Traceback"), so the reading is now sourced. The same word also names a software crash stack in logs: the stem must say that attack traffic is followed.
2. **Six phases.** The DDoS guide says "reaction", the older white paper "mitigation"; both name phase 5. Don't oppose the two words in the options.
3. **DDoS categories.** Volume, application and low rate are Cisco's three. Other sources have a "protocol" or "state exhaustion" category for the SYN flood: don't ask for the category of a SYN flood.
4. **TACACS+ "encrypts".** Cisco's IOS XE hardening guide says that the payload is encrypted; RFC 8907 and 9887 say obfuscated. Port 300 comes from RFC 9887; the IOS XR page says that there is no dedicated port and accepts TLS 1.2 too. Name the RFC in a stem.
5. **IOS XR: wrong shared key.** The AAA page says that the router doesn't try the next server of the group in this case. Not in the chapter, and not for a question without the fact in the stem.
6. **uRPF on IOS XR.** The IOS XR pages read don't mention Null0; the rule comes from the IOS XE reference, the service provider white paper and RFC 5635. The CEF page contradicts itself on IPv6 uRPF by line card, and says that some platforms fall back to loose mode. Some platforms need a hardware profile and a reload for strict mode. No question on platform support.
7. **RTBH on IOS XR.** Cisco has two forms: a static route to Null0 with a changed next hop (IPv6 document) and `set next-hop discard`. The ASR 9000 note says that, with uRPF, the router can't recurse to Null0, hence `discard`. The chapter teaches `discard` only on IOS XR. No question that calls the other form wrong. The text about `show route` paraphrases the note; no output is shown.
8. **ACL counters on IOS XR.** Hardware counting is on or off by default depending on the line card, and counts of permitted packets may need a hardware profile. The exhibit follows the format of the command reference (whose example is an egress one). Give the output in the stem, don't ask why a counter is absent.
9. **IPv6 ACL on IOS XR**: the implicit `nd-na` and `nd-ns` permits were read in a search extract of the command reference, not on the opened page. "An explicit deny any any matches first" follows from the order of entries.
10. **ACLs and packets created by the IOS XR router**: the page says both that they aren't filtered and that SSH, ICMP and Telnet are. Left out of the chapter: no question.
11. **MACsec.** Key-server priority default: 16 on IOS XR, 0 on IOS XE; don't ask for it. The key chain example is composed from separate extracts, with a placeholder for the key. IOS XR and IOS XE treat the length of the CKN differently between old releases.
12. **`summary-prefix ... level` on IOS XR.** The guide's example shows `level 1`, while its text speaks of summarizing level 1 prefixes at level 2. The chapter uses `level 2` for a summary sent to the backbone, as SPRI chapter 13 does. Don't ask for the keyword alone.
13. **One area per router**: several L1 areas in one instance are new on IOS XR 26.4.1 (C-spri-1). The chapter says "in the usual design". Don't test the number of areas of a router.
14. **Two routers with the same system ID**: the effect in the chapter is general IS-IS behaviour; no page read today describes it.
15. **Metric of a passive loopback**: 0 on IOS XE; not found for IOS XR. The path totals count only what the text gives. Give the loopback metric in a stem, or ask for the cost to the router.
16. **Metrics above 63 in transition style**: the guide says only that they can't be used with the narrow style. "Keep them at 63 or less during the migration" is the safe rule, not a described fault.
17. **Default IPv6 mode of IOS XE**: the pages say that `multi-topology` turns the mode on, without the word "default". Show the configuration of both routers.
18. **Exhibits**: neighbors and counters are composed from the column headers seen in the references; values are invented and coherent. Newer IOS XR pages add an `Area` column to `show isis neighbors`.
19. **Commands not seen on a Cisco page read today**: `ipv6 traffic-filter` on IOS XE (the ENCOR and SPRI chapters use it). On IOS XE, the page for `show isis database verbose` was cut before its output. Privilege levels 0 to 15 on IOS XE are prior CCNA knowledge.

## Notes for the question writers

- 18: "describe" level only; the AAA extract isn't to be learned. Good stems: reject against no answer; which phase comes next; which router lets the attack in (flow table); 401 against 403; what the reaction must keep.
- 19: always give the route table, the interface of arrival and the mode for uRPF. For RTBH, say on which system and on which router (trigger or edge) the fault is.
- 21, 22: say whether loopback metrics are counted; give the metric style and topology mode of both routers.

## Access

- 404: one guessed address (access list commands of the ASR 9000 reference); the right one was found by search. Three guessed addresses of sec.cloudapps.cisco.com returned an empty page.
- No refusal (401, 403, 429). No instruction addressed to an AI noticed. Pages saved in the private scratch folder only.

## Chapter to complete / correct

None known. `references: []` stays empty in `course.yaml` (not edited): the addresses above can fill it.
