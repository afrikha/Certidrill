# C-enarsi-6 — course ENARSI, chapters 44, 45, 46 (English only)

Checks: `npx tsx factory/check-cert.ts enarsi 44-ip-sla 45-netflow 46-catalyst-center-assurance` reports `course problems (your chapters): 0`. `npm run content:validate -- --cert enarsi --course --chapters 44-ip-sla,45-netflow,46-catalyst-center-assurance` reports `0 problem(s)` for these chapters. No `.fr.md` file was written. course.yaml, objectives.yaml and blueprint.yaml were not touched.

| Chapter | Objective | Sections | Words (with code / prose only) |
| --- | --- | --- | --- |
| 44-ip-sla | 4.5.1 | operations-responder, configure-schedule, verify-troubleshoot, tracking-objects, key-points | 2,392 / 2,166 |
| 45-netflow | 4.6.1 | flows-and-components, export-formats, fnf-configuration, fnf-troubleshooting, key-points | 2,002 / 1,814 |
| 46-catalyst-center-assurance | 4.7.1 | assurance-data, network-health, device-health, connectivity-path-trace, issues-events, key-points | 2,219 / 2,180 |

## Sources fetched (WebFetch, 2026-12-15)

- IOS XE 17.x IP Addressing Configuration Guide (routers, `www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/`):
  - IP SLAs Overview.
  - UDP Jitter.
  - ICMP Echo.
  - ICMP Path Echo.
  - TCP Connect.
  - Proactive Threshold Monitoring.
  - Configuring Enhanced Object Tracking (`m_iap-eot-xe.html`).
- Catalyst 9300 IOS XE 26.x pages:
  - Configuring Cisco IOS IP SLAs (network management guide).
  - Configuring Enhanced Object Tracking (IP guide).
- IOS XE 17.x IP Routing guide, "PBR Support for Multiple Tracking Options" (`m_iri-pbr-mult-track-0.html`).
- Cisco IOS Debug Command Reference I–L (`db-i3.html`): `debug ip sla error` and `debug ip sla trace`.
- IOS XE 17.x Network Services Configuration Guide (`.../17-x/ntw-servs/b-network-services/`):
  - Flexible NetFlow Overview.
  - v9 Export Format.
  - IPFIX Export Format.
  - NetFlow V5 Export Protocol.
  - Flow Sampling.
- Catalyst 9300 17.15 Configuring Flexible NetFlow: timeout and exporter defaults, and the configuration-mode prompts.
- Tech note 226065, "Troubleshoot Netflow on IOS XE" (updated 2026-06-17).
- RFC 7011 and RFC 3954 (rfc-editor.org).
- Catalyst Assurance User Guide 3.3.x, the newest on Cisco's user-guide list (27 Oct 2026):
  - Network health score and KPI metrics.
  - Monitor network health.
  - Device 360.
  - Client health.
  - Path traces, do a path trace, path trace limitations.
  - About issues, view open issues.
  - Manage global issue settings.
  - Automatic issue resolution.
  - View device events.
  - Telemetry settings.
  - Assurance overview.

## Exhibits and their layout source

| Exhibit | Layout seen on |
| --- | --- |
| `show ip sla configuration 30` (first 12 lines only, up to "Vrf Name:") | 9300 26.x IP SLA page, `show ip sla configuration` sample |
| `show track 1` (the "Tracked by" lines left out) | IOS XE 17 EOT page, `show track 2` sample |
| `show flow interface` | IOS XE 17 Flexible NetFlow Overview, `show flow interface` sample |
| `show flow exporter statistics`, `% Network not in table` | Tech note 226065 (VRF scenario) |

Not shown as output, because I saw no layout I could check: `show ip sla statistics` for an echo operation, `show ip route track table`, `show flow exporter`, `show sampler`. Chapter 46 has no CLI.

## Inferences and points to review

- **IP SLA without `vrf` uses the global table** (chapter 44, VRF exhibit). The ICMP echo page says only that `vrf` "allows monitoring within MPLS VPNs". "Global table otherwise" is inferred. The chapter also says VRF-Lite, which the page does not name.
- **UDP jitter default interval: Cisco contradicts itself.** The IOS XE 17 router page gives 10 ms between packets. The 9300 26.x page gives 20 ms in the keyword description and the sample output, but 10 ms in its overview. The chapter states no default and says to set the interval explicitly. ENCOR chapter 43 states 20 ms.
- **Permanent responder port.** The router UDP jitter page says that a permanent port configured on the responder for a sender makes jitter read zero. The chapter uses this as a troubleshooting fact and an exam tip. The page's wording is brief.
- **Responder syntax.** The keyword form `udp-echo`/`tcp-connect` + `ipaddress` + `port` (+ `vrf`) is described in prose only. Only `ip sla responder` is shown as a command, as the router jitter page does. Same doubt as ENCOR chapter 43 (the 9300 example omits the keywords).
- **Delay range 1–180 s** comes from the 9300 26.x EOT page. The IOS XE 17 router EOT page gives no range.
- **`show track` exhibit**: it follows a configuration without `delay`, because I saw no layout for the delay lines. Delay is described in prose only.
- **HSRP tracking**: no HSRP command is given (I did not fetch the HSRP page). The chapter says only that HSRP can follow a track and that it appears under "Tracked by".
- **PBR `verify-availability`**: the router page's example uses the old `ip sla monitor` and `track rtr` syntax. The chapter combines the verified `set ip next-hop verify-availability ADDR SEQ track N` line with `track N ip sla M`, which the EOT page names as the replacement for `track rtr`.
- **Threshold monitoring.** "RTT violations of non-jitter operations: SNMP traps only" is taken from the support table, as WebFetch summarized it.
- **NetFlow v9 on IOS XE.** The IOS XE 17 router guides document NetFlow only as Flexible NetFlow. The chapter therefore treats "v9" in topic 4.6 as the export format, and does not teach traditional `ip flow ingress` NetFlow.
- **NetFlow export defaults.** The exporter defaults (DSCP 0) and the cache timeouts (inactive 15 s, active 1800 s) come from the 9300 17.15 page. The router overview shows the same timeout values in sample output only. The default template timeout and the default collector port are on no Cisco page, so the chapter states neither. Port 4739 is the IPFIX default from RFC 7011, not an IOS XE default.
- **`show flow exporter statistics` exhibit.** In tech note 226065's VRF case, "Records added: 0" appears next to a populated cache. The chapter does not interpret "Records added". It uses only "Successfully sent: 0" together with a populated cache.
- **Catalyst Center menu paths.** Cisco's pages give the Issues and Events dashboard as both "Assurance > Issues and Events" and "Assurance > Dashboards > Issues and Events". The chapter says "the Issues and Events dashboard under Assurance".
- **Client health SNR threshold.** The page says 10 dB in one place and 9 dB in another. The chapter does not use SNR.
- **Path Trace and live probes.** The page does not say whether Path Trace sends probes. The hop label "Trace Route" and a limitation about traceroute timeouts suggest that it can. The chapter says only that Path Trace uses collected topology and routing data and requires CDP.
- **Routing-protocol issues in Assurance.** I found no Cisco page that lists BGP, OSPF or EIGRP adjacency issues for routers. The chapter mentions only "BGP flap", from the auto-resolution page.
- **Router issue example "IP SLA threshold syslog → user-defined issue".** This is an illustration of the documented "Create an Issue" link on syslog events. No page shows it for IP SLA specifically.
- `course.yaml` `references` for 44–46 are empty (not my file). Suggested references:
  - 44: the IOS XE 17 "Configuring IP SLAs UDP Jitter Operations" and "Configuring Enhanced Object Tracking" pages.
  - 45: the IOS XE 17 "Flexible Netflow Overview" and tech note 226065.
  - 46: the Assurance 3.3.x "Understand network health score and KPI metrics" and "Do a path trace" pages.
