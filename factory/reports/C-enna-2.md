# C-enna-2 — course report (2026-12-22)

Chapters written, English only: `14-cisco-platform-integrations` (1.5.1), `15-integration-types` (1.7.1), `16-platform-choice` (1.8.1), `21-enterprise-agents` (2.1.1).

## Doubts (question writers: no question may depend on these)

1. **BrowserBot on Catalyst switches: minimum release.** ThousandEyes gives IOS XE 17.6.1 and SSD storage (supported switching platforms page). Cisco's programmability guide, read through WebFetch, appeared to say agent version 4.0 and IOS XE 17.18.1, also with an SSD. Safe: an SSD is required. No question on the release.
2. **BrowserBot on Ubuntu.** The Enterprise Agents page says that it works on Ubuntu only inside a Docker container; the BrowserBot page describes Ubuntu-based systems, and the virtual appliance is based on Ubuntu. The chapter gives no rule for Ubuntu. The BrowserBot status of the physical appliance was not found on the page searched.
3. **Control Hub path colors.** The help page says "Good: latency < 300 ms **or** loss < 3 %" and "Poor: latency > 400 ms **or** loss > 5 %"; the two overlap (200 ms with 6 % loss). The thresholds are not in the chapter.
4. **Control Hub test name.** Webex and older ThousandEyes pages say "automated session test"; current ThousandEyes pages say "dynamic test". That they are the same function is our reading.
5. **Service VPN or VPN 0.** ThousandEyes advises against VPN 0; Cisco accepts it for a single underlay link and recommends the service VPN for application monitoring. Safe: service VPN for application monitoring.
6. **SD-WAN Manager feature template and NTP.** That page says that the NTP source can't be changed; the page on advanced options for application hosting agents describes `TEAGENT_NTP_LIST`. No question on it.
7. **`app-hosting` address command.** Cisco's procedure lists `guest-ip`, its example and ThousandEyes use `guest-ipaddress`. The chapter uses `guest-ipaddress`.
8. **"Application communication" (1.8)** is not defined by Cisco. The two situations of chapter 16 are our reading, and the chapter says that the phrase is not defined.
9. **Catalyst Center page on data sources** was read in Release 3.2.x, through WebFetch (paraphrase). Safe: no application health score for Catalyst 9000 switches; it needs loss, latency and jitter from routers.
10. **SD-WAN Analytics history**: default 12 hours, up to one month in the period selector, "up to 12 weeks" in the release notes part. No question on a number.
11. **API status codes.** Only 429 was read on a ThousandEyes page; 401 and 403 are given in chapter 15 as general HTTP meanings.
12. **API limit (240 requests per minute per organization)**: documented as "subject to change"; give the value in the stem.
13. **Agent cluster.** The same page says that the tests of an unreachable member stay with it, and that tests are redistributed when a member is deleted or overloaded. Safe: a cluster is not high availability.
14. **Catalyst Center and ITSM.** The page read names no ITSM product.

## Rule deviation

- One message contained a www.cisco.com WebFetch (SD-WAN prerequisites page) **and** a no-op shell command (`true`), against the rule "one WebFetch, nothing else in the message". The page was read normally. The other www.cisco.com pages were each fetched alone, never with curl.

## Sources read on 2026-12-22

- ThousandEyes (`docs.thousandeyes.com/product-documentation/`, curl): enterprise-agents and its pages on installation, Cisco devices, firewall, proxy, clusters, utilization, upgrade, CA certificates; secure-client-integration; install-roomos; integration-guides (OpenTelemetry, custom webhooks, ServiceNow, PagerDuty, AppDynamics, Splunk, Meraki enrichment, Webex Control Hub, Catalyst Center, Meraki wireless); alerts; internet-insights; traffic-insights; event-detection.
- `developer.cisco.com/docs/thousandeyes/`: overview, authentication, rate-limits.
- `documentation.meraki.com`: Meraki Insight introduction, Web App Health, WAN Health, VoIP Health, Internet Outages, MX ThousandEyes configuration guide.
- `help.webex.com`: nymfj2d, ni3wlvw. `help.splunk.com`: AppDynamics application monitoring and end user monitoring, Splunk platform descriptions.
- `www.cisco.com` (WebFetch, paraphrased answers): Catalyst Center ThousandEyes integration; Monitor Application Health (3.2.x); AI Network Analytics and Client Health (3.3.x); platform guide 2.3.7; SD-WAN configuration group, VPN choice and prerequisites (26.x); Catalyst 9000 ThousandEyes agent; SD-WAN Analytics (first 100,000 of 124,590 characters).

## Notes

- Wrong or moved addresses (404) were dropped; no site refused access.
- `docs.thousandeyes.com` pages carry a pointer to `llms.txt` and `.md` versions, aimed at AI tools. Ignored.
- `references: []` in `course.yaml` was not edited; the links above and in the chapters can fill it.
- Tests (configuration of page load, agent-to-agent, thresholds) are left to chapters 23 to 27 and 41 to 46.
