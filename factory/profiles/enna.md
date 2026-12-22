# Cisco CCNP Enterprise concentration exam (300-445 ENNA v1.0) — exam profile

- **Format** (checked 2026-12-22): 300-445 ENNA v1.0, only version; 90 minutes; **English only**; US$300; "performance-based questions, multiple choice, and drag-and-drop"; pass/fail; question count and passing score unpublished. Certidrill: 55–65 questions, pass at 80 %; single, multi, dragdrop, ordering, all or nothing. Exhibits ≤ 15 lines: test results, path visualization as a table of hops, waterfall as a table of phases, alert rules and dashboards as tables with documented fields only, BGP updates, IOS XE `show` output. Only layouts seen in documentation.
- **Level**: professional. ENCOR knowledge is assumed. Choose, configure, diagnose from data.
- **Stems**: 2–5 sentences plus an exhibit, then a precise question. Domain 3: data first, then the one diagnosis that follows from it. Changing values (thresholds, intervals, versions) are given in the stem.
- **Core topics**: agents, placement, integrations, platform choice; agent deployment, tests, web authentication; loss, routing, end-device, waterfall and security diagnosis; alert rules, dashboards, validation, capacity.
- **Classic traps**:
  - Agents: Cloud Agents see from outside and can't send web tests through a proxy; private applications need Enterprise or Endpoint Agents; BrowserBot runs page load and transaction tests, not HTTP server tests.
  - Methods: active, passive, Hybrid Type I (modified stream) and Type II (several coordinated streams).
  - Tests: agent-to-server is round trip, agent-to-agent gives each direction; DNS server against DNS trace; HTTP server, page load, transaction; MOS falls with codec, delay, loss and discards.
  - Path: loss at one hop that doesn't continue isn't traffic loss; forwarding against terminal loss; hop latency against end-to-end latency; ECMP; invisible MPLS tunnels.
  - Web: blocking, connect, wait (server) and receive (transfer) times.
  - End devices: Wi-Fi signal, gateway, then ISP; VPN underlay against overlay; network tests stop at the proxy.
  - Alerts: "any of" against "the same" agents; rounds met; location against global condition; dynamic baselines need history; a notification isn't the rule; suppression windows.
  - Security: hijack (wrong origin or more-specific prefix) against leak (path beyond its intended scope, origin often still RPKI Valid); Invalid against NotFound; mitigation changes the AS path; hijacked delegation against poisoned cache; BGP reachability isn't packet delivery.
  - Integrations: API polling (rate limits), webhook at an alert, OpenTelemetry stream.
- **Out of scope**: internal design of Splunk or ServiceNow, prices, licences, units, menu paths. No ThousandEyes digest authentication or syslog alert.
- **Difficulty**: 25 % easy, 50 % medium, 25 % hard (one detail decides).
- **Names checked on 2026-12-22**: Catalyst SD-WAN Manager and Analytics (formerly vManage, vAnalytics); Catalyst Center (Cisco DNA Center); Splunk AppDynamics; Meraki Insight; Cisco Secure Client (AnyConnect); ThousandEyes tags (labels), API v7. Former names are never a correct answer.
