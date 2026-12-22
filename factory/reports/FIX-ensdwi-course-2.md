# FIX-ensdwi-course-2 — correction pass, ENSDWI chapters 41-62 and their quizzes

Scope: chapters 41-45, 51-54, 61, 62 and the quizzes with the same names. Chapters 00-36 and their quizzes were not touched. Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged. No file was created or deleted (apart from this report), and no bank question was edited.

Checks (2026-12-22):
- `npm run -s content:validate -- --cert ensdwi`: 683 files, 0 problem(s), 0 warning(s); course 0 problems; quizzes 0 problems, 0 warnings.
- `npx tsx factory/check-cert.ts ensdwi`: 0 problems.
- `npx tsx factory/check-quiz.ts ensdwi`: 0 problem(s), 0 warning(s).

Method: most facts were read in the local copies of the Cisco pages made by the C, Q, QZ and FIX tasks (15 to 22 December). The `bandwidth-downstream` entry and the API query-format page were read again online on 2026-12-22.

URL prefixes used below:
- `26x` = https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later
- `pol` = `26x`/policies/policies-configuration-guide
- `sec` = `26x`/security/security-configuration-guide
- `qos` = `26x`/forwarding-qos/forwarding-qos-guide
- `mon` = `26x`/network-monitoring/network-monitoring-guide
- `qcr` = https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide
- `cr` = https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/sdwan-cr-book/config-cmd.html

## Changed chapters

- `41-control-policies`: TLOC-list order made neutral, and both Cisco statements given (26.x guide: highest preference; command reference, data policy `set tloc-list`: lowest). The example no longer depends on it. "The commit fails" for overlapping site lists is replaced by "must be avoided" (Cisco calls the behaviour unpredictable). Sources: `pol`/sd-wan-centralized-policy/config-centralized-policies.html, `cr`, `pol`/policy_overview_12221/understand-vsmart-policy-processing-application.html
- `42-data-policies`: direction `all` is no longer called the default; `exceed` has no default, and rate, burst and exceed are all required (commit aborted otherwise); `mirror` is described as removed in the 26.2.1 command reference while some 26.x pages still show it; TLOC-list wording aligned with chapter 41. Sources: `pol`/policy_overview_12221/vsmart-policy-operation.html, `qcr`/m-policy-commands.html, `cr`
- `43-segmentation-topologies`: added that a site without a membership policy receives the routes of all its VPNs, a redistribution example for replicated routes, that OMP does not advertise leaked service-VPN routes, and that the hub needs every VRF that the spokes exchange (quiz 5, 9, 10). Sources: `pol`/policy_overview_12221/vsmart-policy-operation.html, `26x`/routing/routing-configuration-guide/route-leaking-between-vpns-ref/configure-route-leaking.html, `26x`/network-topology/network-topology/hub-and-spoke-ref/hub-and-spoke-configuration.html
- `44-application-aware-routing`: added ECMP over the data policy's local colors when none meets the SLA, the purpose of app probe classes, and that a recommendation needs an existing AAR policy for its application list (quiz 5, 9, 10). Sources: `pol`/AAR/app-aware-routing.html, `pol`/AAR/application-probe-class.html, `pol`/sd-wan-centralized-policy/config-centralized-policies.html
- `45-direct-internet-access`: added the source address of the tracker probes, the 2-second default of ICMP trackers, and the private destination that follows the NAT DIA default route (quiz 3, 9). Sources: `26x`/nat/nat-configuration-guide/nat-dia-tracker-sdwan/nat-dia-tracker-ios-information-about.html, `26x`/nat/nat-configuration-guide/nat-dia-tracker-sdwan/configure-nat-dia-tracker.html
- `51-service-insertion-cloud-security`: "up to 16 chains" is per Catalyst SD-WAN network, not per device; SIG tracker latency uses only the HTTP transaction time from 17.6.1a; source-only load sharing maps sources again when a tunnel fails; `redirect-dns` with an IP address works with the SSE action from 17.15.5. Sources: `qcr`/m-service-insertion-commands.html, `sec`/secure-internet-gateway.html, `pol`/sd-wan-centralized-policy/config-centralized-policies.html
- `52-security-features`:
  - TrustSec: `trusted` is optional, the effect of Trusted Off is stated, and TrustSec must be enabled on the physical interface and on all its subinterfaces. Source: `sec`/cisco-trustsec-integration.html
  - TrustSec: the OMP row no longer calls OMP a propagation method (the overlay prefixes are added to the FIB). Source: `sec`/omp-prefixes.html
  - Unified policy: Policy Mode, no migration of older policies as they are, rule-level profile preferred over device level. Source: `sec`/app-aware-firewall.html
  - URL filtering: one blocked category blocks the request. Source: `sec`/url-filtering.html
  - TLS proxy: URL-based rules need a NAT DIA route. Source: `sec`/ssl-proxy.html
- `53-qos`: `bandwidth-downstream` stays in kbps (confirmed); per-VPN QoS cannot be combined with per-tunnel QoS; adaptive QoS also adapts up in advance above 90 % usage; added `qos adapt history`; added that the 26.x QoS guide lists PLP as unsupported while the command reference documents it. Sources: `qcr`/m-sdwan-tunnel-interface-cmds.html, `qos`/per-vpn-qos.html, `qos`/adaptive-qos.html, `qos`/forwarding-qos.html
- `54-appqoe`: `max-preselect` 2 to 4 now reads as additional tunnels. The one-loss FEC rule is confirmed and kept. Sources: `pol`/sd-wan-packet-duplication/config_monitor_packet_duplication.html, `pol`/config_and_monitor_fec/config_forward_error_correction.html
- `61-authentication-monitoring-troubleshooting`:
  - Link SLA report renamed Link Performance in 26.2.1; three reports added (CPU/Memory/Energy, Upgrade Pre-check, Link SLA Change). Source: `mon`/reports-sdwan/about-reports.html
  - Alarms CLI dates from IOS XE 17.12.x; `exclude-certs` and `timeout` from 17.15.1a. Source: `qcr`/m-troubleshooting-commands.html
  - Webhooks: Webex and Slack from 20.15.1; custom channel from 20.16.1, source VPN 0 or 512. Source: `mon`/managing-alarms/alarm-notifications.html
  - Simulate Flows shows the next hop for the headers entered. Source: `mon`/flow-sim/simulate-flows.html
  - On Demand Troubleshooting: data types, backfill period and status added (quiz 7). Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/Monitor-And-Maintain/monitor-maintain-book/m-troubleshooting.html
  - One role and one scope per user from 20.13.1. Source: `26x`/user-mgmt/user-mgmt-guide/rbac-overview/restrictions-for-configuring-role-based-access-control.html
  - The unconfirmed RADIUS retransmit default is removed.
- `62-rest-api-software-images`: both session limits are given (250 and 100) and the figure is removed from the key points; remote servers use FTP, HTTP or SCP; the N-2 block concerns the upgrade of SD-WAN Manager itself from the GUI; `AND`, `OR` and `in` are explained (quiz 7). Sources: https://developer.cisco.com/docs/sdwan/browsing-returned-results-sorting-results-filtering-results-and-rate-limits, https://developer.cisco.com/docs/sdwan/authentication/, https://developer.cisco.com/docs/sdwan/query-format, https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/Monitor-And-Maintain/monitor-maintain-book/maintain.html

## Changed quiz questions (stem only; answers unchanged)

- `42-data-policies` q10: states that each packet is evaluated on its own, without session state. This condition is stated in the stem, not quoted from Cisco.
- `43-segmentation-topologies` q4: states that a router builds one BFD session to each remote TLOC that it receives. This condition is stated in the stem, not quoted from Cisco.
- `43-segmentation-topologies` q10: states that Hub1 must hold the routes of both VPNs, which decides answer d. This is a design requirement of the scenario, not a Cisco quote.
- `44-application-aware-routing` q8: states that Edge1 compares the average with the SLA at the end of each poll interval, because the 26.x page also says that the default values act "only every hour". Source: `pol`/AAR/configure-the-monitoring-of-data-plane-tunnel-performance.html
- `52-security-features` q8: states that ERP-ACCESS drops what it does not permit, so the implicit deny is not assumed.
- `61-authentication-monitoring-troubleshooting` q10: states Release 17.15.1a, the first release with `exclude-certs`. Source: `qcr`/m-troubleshooting-commands.html

## Not confirmed / left as is

- TLOC-list order: the two Cisco pages still contradict each other. No quiz answer depends on it.
- Overlapping site lists: 26.x confirms a failed commit for app-route policies; for control policies it says only that the behaviour is unpredictable.
- PLP on IOS XE and the `mirror` option: Cisco pages disagree. Both versions are in the chapters.
- Concurrent API sessions: 250 on one DevNet page, 100 on another.
- `/apidocs` for the bulk API (chapter 62) is not confirmed by an English bulk API page; the Manager troubleshooting page does give `/apidocs` for the API documentation. Left as is.
- "Only netadmin users view the running configuration" (chapter 61, quiz 61 q9) follows the RBAC page; the Users and Access page says "Only admin users". Left as is.
- `basic` role: "cannot be modified" follows the RBAC page; the Users page calls it a configurable group. Left as is.
- "The hub must have every VRF that the spokes exchange" (chapter 43) is a consequence of how the transport gateway re-originates routes; no Cisco page states it in these words.
- `factory/profiles/ensdwi.md`: no trap found outdated, not changed.

## Bank questions to change (not edited)

- `ensdwi-6b-swim-remote-server-manager`: the stem says "no FTP or HTTP server", but SCP is also supported. Say "no FTP, HTTP or SCP server" in the stem and in the explanation of option c. Source: maintain.html above.
- `ensdwi-6b-swim-remote-server`: the explanation says "a registered FTP or HTTP server"; add SCP. Same source.
- `ensdwi-4a-dp-plp-remark`: the answer follows the command reference and stays right; the explanation could mention that the 26.x QoS guide lists PLP as unsupported on IOS XE. Source: `qos`/forwarding-qos.html
- `ensdwi-5a-tls-limitations`: optional; the explanation could add that URL-based decryption rules need a NAT DIA route. Source: `sec`/ssl-proxy.html
