# Q-enarsi-4c — questions ENARSI, domain `services`, objectives 4.5.1, 4.6.1, 4.7.1

72 files `content/enarsi/questions/services/enarsi-4c-*.yaml`, all `draft`, English only. `CERT=enarsi npx tsx factory/validate.ts --prefix enarsi-4c-`: `72 files, 0 problem(s). Types: single=52 dragdrop=5 multi=12 ordering=3`. `npm run content:validate -- --cert enarsi --prefix enarsi-4c-`: 0 problems, 0 warnings.

| Objective | Count | single / multi / dragdrop / ordering | Difficulty 1 / 2 / 3 |
| --- | --- | --- | --- |
| 4.5.1 IP SLA and tracking (`sla-`) | 24 | 17 / 4 / 2 / 1 | 6 / 12 / 6 |
| 4.6.1 NetFlow v9, FNF, IPFIX (`nf-`) | 24 | 18 / 4 / 1 / 1 | 6 / 12 / 6 |
| 4.7.1 Catalyst Center Assurance (`cca-`) | 24 | 17 / 4 / 2 / 1 | 6 / 12 / 6 |

- Multi: 10 "Choose two." with 5 options, 2 "Choose three." with 6 options. No scoring NOTE.
- Single answers spread: a 12, b 14, c 13, d 13.
- Exhibits: 20 of 72. That is 20 of the 48 IP SLA and NetFlow questions; the Assurance questions are in prose, because the topic has no CLI.
- Avoided the PBR `verify-availability` decisions already tested by `enarsi-1b-pbr-*`. No other ENARSI question covered these objectives.

## Exhibit layouts and where I saw them

| Exhibit | Layout seen on |
| --- | --- |
| `show ip sla statistics N details` (UDP jitter, extract) | IOS XE 17 "Configuring IP SLAs UDP Jitter Operations" sample |
| `show ip sla configuration` (pending, notInService) | Catalyst 9300 26.x "Configuring Cisco IOS IP Service Level Agreements" sample |
| `show track` (IP SLA state, over threshold) | IOS XE 17 "Configuring Enhanced Object Tracking" sample |
| `show flow interface` | IOS XE 17 "Flexible Netflow Overview" sample |
| `show flow monitor ... cache` header counters | IOS XE 17 "Flexible Netflow Overview" sample |
| `show sampler` | IOS XE 17 "Using Flexible NetFlow Flow Sampling" sample. The truncated "Users" line is left out. |
| `show flow exporter statistics` | Tech note 226065. Indentation follows chapter 45, because the tech note page prints these lines flush left. |
| Sampler full-mode error message | Error text quoted on the flow sampling page. I could not confirm whether a leading `%` precedes it, so it is shown without one. |

The other exhibits are configuration extracts built from the syntax on the fetched pages.

## Sources fetched (2026-12-15)

- **IOS XE 17 IP Addressing guide:**
  - IP SLAs Overview.
  - UDP Jitter, UDP Jitter for VoIP.
  - UDP Echo, ICMP Echo, ICMP Path Echo, ICMP Jitter.
  - TCP Connect.
  - Proactive Threshold Monitoring.
  - Enhanced Object Tracking.
- **Catalyst 9300 26.x:** IP SLA page and EOT page.
- **IOS XE 17 Network Services guide:**
  - Configuring HSRP.
  - Flexible Netflow Overview.
  - v9 Export Format, IPFIX Export Format.
  - Flow Sampling.
  - Flexible NetFlow—IPv4 Unicast Flows.
- **Catalyst 9300 17.15:** Configuring Flexible NetFlow.
- **Tech note 226065.**
- **RFCs:** RFC 7011 and RFC 3954.
- **Catalyst Assurance 3.3.x:**
  - Network health score and KPI metrics.
  - Monitor network health, device health.
  - Client health score.
  - Path trace limitations, do a path trace.
  - About issues, view open issues.
  - Global and user-defined issue settings.
  - Automatic issue resolution.
  - Telemetry settings.

## Course and documentation conflicts (FIX-course candidates)

- **ch44, exam trap "if it is jitter toward that device, IP SLA cannot measure it": wrong.**
  - The ICMP jitter operation needs no responder. It measures per-direction jitter, latency and loss toward any RFC 792 device that answers ICMP Timestamp messages.
  - Limits: accuracy is undetermined toward non-Cisco devices, and it gives no MOS or ICPIF.
  - `enarsi-4c-sla-icmp-jitter-third-party` relies on this.
- **ch44 says UDP jitter reports MOS and ICPIF.** The VoIP page says that the `codec` option must be specified to generate MOS and ICPIF (g711alaw, g711ulaw, g729a). `enarsi-4c-sla-mos-codec` relies on this.
- **ch46, client health "average of onboarding and connected scores": wrong.** The 3.3.x client health page says *sum*, for example wired 4 + 6 = 10, or 4 + 2 = 6 with link errors. No question uses it.
- **ch46, WAN Link Utilization "system-generated WAN tag".** The 3.3.x monitor-network-health page says the WAN tag must be assigned manually to the port. No question depends on how the tag is set.
- **ch46, reachability "checked every minute, three failed pings", and the 15-minute "Unreachable network devices" correlation.** I did not find these on the fetched pages. No question uses them.
- **ch46, auto-resolution table lists router "errors" among the 24-hour issues.** The page's table has an error rule only for switches. The question uses only "Router experiencing high CPU utilization", which the page lists.

## Not confirmed word for word (review)

- **`debug ip sla error 10` with an operation number.** It comes from chapter 44, whose source (debug command reference `db-i3.html`) now returns 404 for me. The ICMP echo page confirms only that `debug ip sla error` and `debug ip sla trace` exist and are recommended.
- **IP SLA defaults:**
  - Confirmed: life 3600 s, ageout never, frequency 60 s (9300 26.x prose).
  - Shown only in sample output: timeout 5000 ms and history lives kept 0.
  - The router ICMP echo page gives no defaults.
  - No question depends on the UDP jitter default interval (10 vs 20 ms, see pipeline notes).
- **`ip sla responder udp-echo ipaddress A port N`.** The VoIP page shows it, and the TCP connect page shows the `tcp-connect` variant. The permanent-port-gives-zero-jitter rule is on both jitter pages.
- **VRF behaviour of an operation without `vrf`.** That it uses the global table is inferred, as in chapter 44; the pages say only that `vrf` monitors within VPNs. Used in `enarsi-4c-sla-echo-vrf`.
- **`collect ipv4 tos` is not shown on any fetched page.** The ToS question describes the non-key field in prose and uses only `match ipv4 tos`, which is in Cisco's sample record.
- **Exporter `dscp 46`.** The DSCP range 0–63 is in the IPFIX page and chapter 45; the value is a distractor only.
- **Threshold notifications.** The page says non-RTT violations other than timeout, connectionLoss and verifyError produce syslog only. So `react jitterAvg ... action-type trapOnly`, which chapter 44 also uses, may produce syslog messages rather than SNMP traps. `enarsi-4c-sla-rising-falling` therefore includes `ip sla logging traps` and asks about "notifications" without naming the channel.
- **HSRP.** Preempt and default decrement 10 are from the IOS XE 17 HSRP page. No IP SLA example of `standby track` was on the fetched part of the page; the track object syntax comes from the EOT page.
