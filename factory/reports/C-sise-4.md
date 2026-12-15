# C-sise-4 — Course chapters 33, 41, 42, 43 (300-715 SISE v1.2), English only

## Files written

| File | Objectives | Prose words (code blocks and markers excluded) |
| --- | --- | --- |
| `content/sise/course/chapters/33-sponsor-guest-portals.en.md` | 3.3.1 | 2,184 |
| `content/sise/course/chapters/41-profiler-services.en.md` | 4.1.1 | 2,017 |
| `content/sise/course/chapters/42-profiler-probes.en.md` | 4.2.1 | 2,083 |
| `content/sise/course/chapters/43-coa-endpoint-identity.en.md` | 4.3.1, 4.4.1 | 2,176 |

No `.fr.md`, course.yaml, objectives and questions untouched. Status draft (course-level).

## Checks

- `npx tsx factory/check-cert.ts sise 33-sponsor-guest-portals 41-profiler-services 42-profiler-probes 43-coa-endpoint-identity`: referential OK, **course problems (your chapters): 0** (all chapters: 7, other agents' files).
- `npm run content:validate -- --cert sise --course --chapters 33-sponsor-guest-portals,41-profiler-services,42-profiler-probes,43-coa-endpoint-identity`: 0 problems, 0 warnings.

## Sources (fetched on 2026-12-15)

- Cisco ISE 3.5 Administrator Guide chapter PDFs on www.cisco.com (`.../b_ise_admin_3_5/`): Guest and Secure Access (guest, sponsor), Asset Visibility (profiling, probes, profiler CoA, endpoint identity groups, endpoints, import, custom attributes), Deployment, Secure Wired Access (network devices, CoA port), Threat Containment (network device profiles, CoA template), Maintain and Monitor (ANC, endpoint purge, Live Sessions). The HTML pages were truncated by the fetcher, so the PDFs were read with pdftotext.
- Cisco ISE 3.5 release notes; ISE licensing page; Cisco ISE Performance, Scalability, and Best Practices guide (probe recommendations).
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: Device Sensor, Change of Authorization support, Configuring RADIUS (dynamic-author syntax and prompt).
- RFC 5176.
- `curl` to www.cisco.com returns 403 (Akamai); WebFetch worked.

## Doubts and unverified points

1. **RADIUS probe default (ch42)** — main doubt. The ISE 3.5 Administrator Guide says the RADIUS probe runs by default. A Cisco Live session (BRKSEC-3519, ciscolive.com, not an accepted source) says it has been disabled by default since 3.3 and hidden in 3.5. The chapter follows the guide; a reviewer should confirm on a 3.5 node.
2. **Feed service and Administrator Modified policies (ch41)**: the 3.5 guide says in one passage that the feed replaces Administrator Modified policies with the current Cisco version, and in another that they and their children are not overwritten. The chapter states the contradiction and recommends duplicating (Cisco's own advice).
3. **Certainty factor (ch41)**: the 3.5 guide says the total certainty "must exceed" the policy's minimum; the chapter follows it. The behavior when the total exactly equals the minimum is not confirmed on another Cisco page; an exam item that hinges on equality should be avoided.
4. **Hotspot `LastAUPAcceptanceHours` (ch33)**: present in the 3.5 guest chapter (1 to 999 hours) but not in the 3.5 release notes, so it may be a patch feature; removed from the chapter.
5. **HTTP probe "enabled by default" (ch42)**: per the guide; not confirmed elsewhere.
6. **Profiler CoA naming (ch41, ch43)**: the per-policy default is called "Global Settings" in the field table and "General Setting" in the procedure. The chapter says "the global setting".
7. **Endpoint purge (ch43)**: the guide says "by default, Cisco ISE deletes endpoints and registered devices older than 30 days" without naming the rule or condition. The system default purge rules (Unknown, Profiled, Failed Authentication, Random MAC) are 3.5 patch 5 and were excluded; the strict reprofiling of anomalous behavior is patch 4 and was excluded.
8. **SNMP CoA vs RFC 5176**: the Secure Wired Access chapter says third-party devices need RADIUS CoA per RFC 5176 for complex flows, while the Threat Containment chapter also allows CoA by SNMP. The chapter presents the network device profile options.
9. **Switch `dynamic-author` port**: no default is documented on the IOS XE 17.15 page; the example sets `port 1700` to match the ISE Cisco profile, as in SCOR chapter 62.
10. **ANC CoA type** (reauth or port bounce for Quarantine) is not documented; the chapter only says a CoA is triggered.
11. **"A wrong shared secret gives no response" (ch43)**: deduced from RFC 5176 (silent discard), not from an ISE page that shows the Live Logs entry.
12. **Guest suspend sends CoA Terminate, posture/BYOD CoA type**: suspend → Terminate is in the guest chapter; for posture and BYOD the chapter says only "a CoA" (type not verified for 3.5).
13. **Probe recommendations (ch42)**: the earlier wording "enable only the probes you need because each adds PSN load" was replaced by the Performance guide's explicit recommendations (device sensor first, DHCP relays over SPAN, SNMP polling at least 8 h, NetFlow selectively, pxGrid probe on 1-2 PSNs, disable unused probes on small deployments).
14. **Device sensor page (IOS XE 17.15)** has typos (the DHCP filter example uses the LLDP prompt); the chapter only uses the CDP filter-list example. `ip helper-address` with two helpers was confirmed only in a Catalyst 9600 tech note example.
15. **Sponsor groups note**: the guest chapter mentions "default Identity Group Guest_Portal_Sequence" in a sponsor-group note, which looks like a documentation error; ignored.
