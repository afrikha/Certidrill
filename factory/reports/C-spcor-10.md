# C-spcor-10 — COURSE, SPCOR (350-501 v1.1), English only (2026-12-23)

Files in `content/spcor/course/chapters/`: `47-pim.en.md` (4.4.1), `48-mvpn.en.md` (4.1.4), `49-qos-services.en.md` (4.5.1, 4.5.2), `51-apis-rest-scripts.en.md` (5.1.1, 5.2.1). `wc -w`: 2172, 2175, 2135, 1975. `npx tsx factory/check-cert.ts spcor 47-pim 48-mvpn 49-qos-services 51-apis-rest-scripts`: 0 problem.

## Rule slip

**Once**, a www.cisco.com WebFetch was not alone in its message: the second part of the ASR 9000 "Congestion Management Commands" page went with a local `cat` of an ENCOR chapter. All the other www.cisco.com fetches were alone. No `curl` on www.cisco.com, no git, no sub-agent. One WebFetch of `docs.nvidia.com` was sent by mistake; it has nothing to do with the task and nothing from it was used.

## Sources (read 2026-12-23)

WebFetch returns extracts of the www.cisco.com pages, not the full text: check a sentence on the page before quoting it.

- **47**: IOS XR PIM commands https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/multicast/command/reference/b-multicast-cr-asr9000/m-pim.html (`rp-address … bidir`, `show pim topology`, `neighbor`, `rpf`); https://www.cisco.com/c/en/us/td/docs/routers/crs/software/multicast/command/reference/b-multicast-cr-crs/m-pim.html (`embedded-rp`, `show pim df winner`, `group-map`) and `m-mcast-routing-fwding.html` of the same book (`interface all enable`); IOS XR guide https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/multicast/configuration/guide/b-multicast-cg-asr9k-26xx/Implementing-layer3-multicast.html (SSM ranges, DR); IPv6 `ssm range` https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/multicast/26xx/configuration/guide/b-multicast-cg-ncs55k-26xx/implementing-multicast.html ; IOS XE IPv6 https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_ip6-mcast-pim-sm-0.html ; RFC 7761, 4607, 5015, 3956. The IOS XE IPv4 commands, the IGMP defaults and `spt-threshold` were not reopened: they come from the pages listed in `factory/reports/C-spri-5.md`.
- **48**: https://www.cisco.com/c/en/us/support/docs/ip/multicast/200512-Configure-mVPN-Profiles-within-Cisco-IOS.html (profiles, IOS XR lines); IOS XE https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipmulti_mvpn/configuration/17-x/imc-mvpn-xe-17-1-book/imc-cfg-mc-vpn.html (default and data MDT, tunnel interface, BGP MDT family); the ASR 9000 multicast guide above; RFC 6513, 6514, 6037.
- **49**: ASR 9000 26.x QoS guide, base https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/qos/configuration/b-qos-cg-asr9k-26xx/ : `config-mod-qos-service-packet-classification.html`, `config-modular-qos-congestion-avoidance.html`, `config-mod-qos-congestion-management.html`; command reference, base https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/qos/command/reference/b-qos-cr-asr9k/ : `Packet_Classification_Commands.html`, `Congestion_Management_Commands.html`; layout of `show policy-map interface` and `shape average` https://www.cisco.com/c/en/us/td/docs/routers/crs/software/crs_r4-0/qos/command/reference/qr40crs_chapter1.html ; IOS XE WRED https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-queue_management_and_congestion_avoidance.html ; IOS XE EXP marking https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-diffserv-tun-mode.html ; RFC 2698.
- **51**: IOS XR https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/programmability/configuration/guide/b-programmability-cg-asr9000-26xx/drive-network-automation-using-programmable-yang-data-models.html and `use-grpc-protocol-to-define-network-operation-with-data-models.html`; IOS XE RESTCONF https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/m_1718_prog_restconf.html ; https://developer.cisco.com/site/standard-network-devices/ ; NSO https://nso-docs.cisco.com/guides/development/core-concepts/northbound-apis and `/restconf-api`; loopback created with `ietf-interfaces` https://blogs.cisco.com/cisco-devnet/intro-to-programmability-3 ; https://requests.readthedocs.io/en/latest/user/quickstart/ ; RFC 8040, 9110.

Seen only in search extracts, page not opened: `match-all` as the IOS XE default (IOS XE 17.x MQC guides), `police cir … pir …` on IOS XE, the four gNMI operations (Cisco 8000 guide), bearer token of Crosswork Network Controller (DevNet; the page timed out).

## Doubts (no question may depend on these)

**47**
1. PIM-SM for IPv6: the NCS 5500 guide says it isn't supported on that platform. The course describes the protocol and the ASR 9000 and CRS commands. No question on platform support.
2. `embedded-rp` and `show pim df winner` were read in the CRS reference; the extract of the ASR 9000 reference doesn't show them. A question may ask what an embedded RP address means, not whether a platform has the command.
3. The IPv4 examples use `ipv4 access-list` with `permit ipv4 any <group>`. The effect of an ACL that overlaps the sparse and BIDIR ranges wasn't read: keep the ranges apart.
4. In the exhibits, flags were removed from `show pim topology`. Interfaces, addresses and metrics are adapted, and the metric of the loopbacks is counted as 0.
5. That IOS XR accepts `spt-threshold infinity` comes from C-spri-5; the extracts read today don't show its text.

**48**
6. The symptom "small streams pass, large ones stop after some seconds" (data MDT) is reasoning from the two trees, not a sentence of a page. Give the evidence in the stem.
7. Profile 0 discovery: PIM with an any-source group, BGP MDT family with SSM. The profile note says that the BGP family must be configured. Don't ask whether it is mandatory with an any-source group.
8. "Partitioned: the PE becomes a root only when receivers exist" summarizes the principle; no sentence read says it in these words. Say it in the stem.
9. "Only (S,G) entries create a data MDT" is stated for IOS XE only.
10. The return to the default MDT when the rate falls: RFC 6037 says that the PE stops announcing the data MDT. No timer in a question. The "few seconds" are 3 to 13 on IOS XE.

**49**
11. Default burst of an IOS XR policer: the guide says 2 ms, the command reference 100 ms. No question.
12. Default actions of a policer (conform, exceed, violate) weren't found on IOS XR: always write them in the exhibit.
13. The `match qos-group` page says "egress only" but shows an input example. The guide says egress only. A question can use the input `set`, output `match` pair, without asking whether the reverse is refused.
14. Drop probability between the two WRED thresholds: the IOS XE page says exponential, many texts say linear. Ask only "none, random, all".
15. EXP written by default at label imposition: the IOS XE page says that the IP precedence is copied. IOS XR was read for pseudowire headend only. State the marking in the stem.
16. `show policy-map interface`: labels and order come from a CRS reference; the counters are calculated for the example. `Taildropped` belongs to its queueing block.
17. TCP synchronization with tail drop is described on the IOS XE page without the term "global synchronization".

**51**
18. gNMI exists on IOS XE too (IOS XE 26 guide). The course says "in this course: IOS XR", as `course.yaml` does. A question must not present gNMI as absent from IOS XE.
19. HTTP codes for errors come from RFC 8040 and RFC 9110. The IOS XE page shows only 200, 201, 204 and a YANG Patch error. In a question on IOS XE, put the code in the exhibit.
20. The Cisco example sends `interface` as an object; the course sends a list with one entry, the form that RFC 8040 shows for a list. Don't ask which one is refused.
21. The scripts were parsed with Python and their logic checked, but not run against a router.

## Access

- `developer.cisco.com/docs/crosswork/…`: two WebFetch timeouts, then one `curl` (404). www.openconfig.net gNMI address guessed: 404. No refusal (401, 403, 429).
- No page addressed an instruction to an AI in what was read. RFC texts and the `requests` pages are in the private scratch folder only.

## Chapter to complete / correct

None known. `references` in `course.yaml` stay empty for these chapters (file not edited): use the list above, on accepted hosts. `blogs.cisco.com` was not checked against `lib/vendors.ts`.
