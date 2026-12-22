# C-sncf-1 — Course chapters 00, 11, 12, 13 (300-710 SNCF v1.2), English only

## Files written

| File (`content/sncf/course/chapters/`) | Objectives |
| --- | --- |
| `00-getting-started.en.md` | none |
| `11-firewall-modes.en.md` | 1.1.1, 1.1.2 |
| `12-ngips-modes.en.md` | 1.2.1, 1.2.2 |
| `13-port-channels-ecmp-tracking.en.md` | 1.3.1, 1.3.3, 1.3.4 |

Each is at most 2,200 words by `wc -w` (table marks included). `check-cert.ts`: 0 problem in these chapters; `content:validate`: 0 problem.

## Access to the sources

- `www.cisco.com` answered normally to WebFetch on 2026-12-22: no 403. Two guessed command reference addresses (`s_9.html`, `s_10.html`) were 404.
- **Deviation:** the first reads were not spaced: several calls to `www.cisco.com` were sent in groups of two or three. After that, pages were read one at a time with about 25 seconds between them (a few follow-up questions on a page just read were not spaced).
- **Limit of the method:** WebFetch returns answers written by a small model, with short quotes, not the page itself. Long pages are cut and were read in parts, not always to the end. Facts below marked "summary" were not seen as a quote.

## Sources (10.x guides unless noted)

- Device Configuration Guide: `get-started-tfw`, `interfaces-settings-ifcs-overview`, `-ifcs-firewall`, `-ifcs-ips`, `routing-ecmp`, `routing-static`, `ha-scale-high-availability`, `ha-scale-cluster`, `access-rules`, `advanced-access-prefilter`, `advanced-access-file`, `network-policies-nat`, `identity-policies`, `objects-object-mgmt`. Administration Guide: `health-troubleshoot`.
- SLA Monitor fields: `docs.manage.security.cisco.com/cdfmc/t_configure_sla_monitor_objects.html` (cloud-delivered Management Center; the section was not returned from the 10.x guide).
- Threat Defense command reference: `configure firewall`, `show firewall`, `show bridge-group`, `show inline-set`, `show port-channel`, `show sla monitor`, `show track`.
- Tech notes: 200924 (inline pair and tap), 217802 (routing, ECMP, `show zone`).
- Chapter 00 facts: `R-cisco-15.md` and the profile.

## Profile traps checked

- Confirmed on a Cisco page: routed vs transparent, bridge groups, BVI, ARP; passive, inline, tap, Snort fail open; Fastpath vs Trust; prefilter and Security Intelligence before access control; failover vs state link; same model and version; NAT order; Malware Cloud Lookup vs Block Malware; Packet Tracer vs capture with trace; ECMP zones; tracked static routes.
- **To make precise in the profile:** (1) "passive vs active authentication": the identity chapter classes remote access VPN as an **active** source. (2) "non-IP traffic": the 10.x page speaks only of ARP, BPDUs and the allowed destination MAC addresses. It says nothing of CDP, IS-IS, MPLS or IPX; the chapter doesn't either, and no question should.
- Not taught here, so not checked: the other traps of the profile. Seen in passing for chapter 15: cluster control link MTU at least 100 bytes above the data MTU; the range 2561–8362 is not recommended.

## Doubts

1. **Exhibits.** Lines come from the quotes of the Cisco samples. Indentation and column spacing of `show inline-set`, `show zone`, `show bridge-group` and `show port-channel summary` are mine. `show bridge-group` is shortened (interfaces and IPv6 lines removed).
2. **Metric range:** 1 to 255 in the static route chapter, 1 to 254 in the ECMP chapter. The course gives no range: no question on it.
3. **Inline set MTU:** the guide says that the field isn't used; `show inline-set` still prints an MTU.
4. **TCP state bypass on inline sets** comes from tech note 200924 only, not from the 10.x guide.
5. **Snort fail open defaults:** the guide describes the behavior (down passes, busy drops); "on/off by default" is my reading, consistent with the `show inline-set` sample.
6. **Not seen on a Cisco page, general knowledge:** On mode needs On at the other end; why each failover unit needs its own EtherChannel; a tracked route returns when the target answers again; one flow stays on one member link (follows from the hash); an interface can be in an ECMP zone and a security zone.
7. **Tracking with ECMP routes:** the pages say nothing on combining them, so the course doesn't.
8. **Summary only:** the `/30` ARP warning, the drop of the first packet to an unknown MAC address, the ECMP hash fields.
