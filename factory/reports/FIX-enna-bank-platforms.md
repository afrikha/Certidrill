# FIX-enna-bank-platforms — `enna-1a-*`, `enna-1b-*`, `enna-1c-*` (137 questions)

13 files changed. Validator: 41, 46 and 50 files, 0 problem(s). `content:validate --cert enna`: 0 problem(s), 0 warning(s). Ids, objectives, types, difficulty and `status: draft` are unchanged. The right option is strictly the longest in 4 of 30 singles (1a), 8 of 33 (1b) and 8 of 37 (1c).

## Changed files

- `enna-1a-hops-hidden-by-nat`: the stem now says that the firewall log shows the ICMP type 11 messages without a NAT translation and dropped, so the answer no longer rests on "may not". https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/configuring/firewall-configuration-for-enterprise-agents
- `enna-1a-path-beyond-proxy`: the same guide confirms that network data to the target requires bypassing the proxy and permitting direct connections. Explanation completed, second reference replaced by this guide. Same URL.
- `enna-1a-snmp-source-address`: the `show ... | include` line is removed (newer releases can display a numbered list in another form); the exhibit shows configuration lines only. Cisco page for `snmp-server community ... ro <access list>` cited. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/configuration/xe-16/snmp-xe-16-book/nm-snmp-cfg-snmp-support.html
- `enna-1b-site-quality-rounds`: the stem defines the rule as at least three of the last five hourly rounds. Answer recomputed: 15:00. Option d explains that the rounds needn't be consecutive. https://docs.thousandeyes.com/product-documentation/wan-insights/how-it-works/wani-and-thousandeyes-alerts
- `enna-1b-cc-score-and-agent-test`: score from loss, latency and jitter confirmed; option d now gives the interval of five minutes. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-2-x/cisco-catalyst-assurance-user-guide-3-2-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01000.html
- `enna-1c-int-hole-after-collector-outage`: the stem says that the tests ran and that their results are visible in ThousandEyes. The API reference is now a page that can be read and that shows the test results endpoint. https://docs.thousandeyes.com/product-documentation/getting-started/getting-started-with-the-thousandeyes-api
- `enna-1c-int-stream-stays-silent`: rewritten, see "Comparison with the quiz". https://docs.thousandeyes.com/product-documentation/integration-guides/opentelemetry/automatic-disabling
- `enna-1c-bl-quantile-factor-change`: the two factors are now an assumption of the calculation. Thresholds recomputed: 101 and 141 ms. https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/dynamic-baselines
- `enna-1c-bl-three-classic-conditions`: grammar of option c. Thresholds recomputed: 450, 480 and 490 ms. Same URL.
- `enna-1c-int-event-detection-to-oncall`: limit confirmed, and dated December 2026. https://docs.thousandeyes.com/product-documentation/event-detection
- `enna-1c-int-rules-for-appdynamics`: same. https://docs.thousandeyes.com/product-documentation/integration-guides/custom-built-integrations/appdynamics-for-alert-notifs
- `enna-1c-plat-review-of-proposal`: same decision as `enna-1c-plat-shops-two-products` (Meraki Insight without users). The wrong row is now Internet Insights in place of WAN Insights; references replaced. https://docs.thousandeyes.com/product-documentation/wan-insights/introducing/wan-insights-key-components
- `enna-1c-plat-wifi-join-time`: the cited page doesn't describe authentication or DHCP for a wireless client. Reference replaced by the Client Health chapter, explanation aligned with it (AAA and DHCP services, RSSI, SNR). https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-2-x/cisco-catalyst-assurance-user-guide-3-2-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0111.html

## Notes settled without a change

- `enna-1a-target-for-udp-test`: the three exclusions are confirmed (UDP target behind a NAT without a public address, agent on a Meraki appliance, Endpoint Agent). https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/configuring/nat-traversal-for-agent-to-agent-tests
- `enna-1c-plat-sites-outside-fabric`: the Cisco page says that the data is exported from SD-WAN Manager to SD-WAN Analytics. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/vAnalytics/vAnalytics-book/vAnalytics.html
- `enna-1a-routes-with-private-as`: hosted collector and BGP Route Collector module confirmed. https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/private-bgp-monitoring
- `enna-1b-sdwan-agent-addresses`, `enna-1b-sdwan-vpn0-two-links`: unique address, load balancing in VPN 0, service VPN and data policy confirmed. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/integrations/integrations-guide/monitoring-with-thousandeyes/provision-cisco-thousandeyes-enterprise-agent-in-a-service-vpn.html
- `enna-1c-plat-next-after-clean-network` and `enna-1c-plat-agents-on-saas-servers`: opposite answers on purpose, with the reason in each stem.

## Comparison with the quiz

`enna-qz-15-08` and `enna-1c-int-stream-stays-silent` used the same scenario and led to the same action (enable the integration again). The quiz isn't modified. The bank question now gives the failure periods of four streams and asks which one was disabled: 11 hours, 20 + 10 hours with a successful export between them, 26 hours, 18 hours.

## Not confirmed / left as is

- `enna-1c-int-shared-request-limit`: the page of the API limits on developer.cisco.com couldn't be read in this pass (it needs JavaScript). The limit of 240 is given in the stem; the code 429 of the explanation wasn't read again.
- `enna-1a-dd-security-settings`: the facts are confirmed, but on four pages. Two are cited, because the brief asks for one or two.
- Placement questions `enna-1a-two-points-in-one-branch`, `enna-1a-separate-wan-from-breakout`, `enna-1a-healthy-agent-poor-calls`, `enna-1a-payroll-from-guest-network`: deduction from the data of the stem; the pages confirm the placement rules only.
- `enna-1c-bl-sunday-measurement`, `enna-1c-bl-new-provider-old-limit`: busy and quiet hours are general practice, not a quoted sentence.
- `enna-1b-site-quality-rounds`: the page gives no worked example of a sliding window; the rule is therefore written in the stem.

## Priority for the human review

- `enna-1c-int-stream-stays-silent`: new scenario and new exhibit.
- `enna-1c-plat-review-of-proposal`: new wrong row and new explanation.
- `enna-1a-path-beyond-proxy`: the guide confirms the bypass, but that an agent in the proxy's subnet represents the company's internet access is a reading of the topology.
- `enna-1a-hops-hidden-by-nat`: the log is an invented fact added to the stem.

## Access and deviation

- **Rule broken once**: one fetch of www.cisco.com (Client Health score page) was sent in the same message as a local command. The other fetches of this site were alone in their message. No curl on this site, no git command.
- The ThousandEyes pages carry a pointer to `llms.txt` for AI tools: ignored.
- developer.cisco.com: two fetches timed out, and the downloaded pages contain no text.

## Chapter to complete / correct

- **13-wan-insights**, "A quality rule "3 out of 5 times in a row" therefore needs at least 3 bad hourly rounds, so it can't fire in the first minutes of a problem." To complete: the 3 rounds are counted among the 5 rounds considered, and needn't be consecutive. Source: https://docs.thousandeyes.com/product-documentation/wan-insights/how-it-works/wani-and-thousandeyes-alerts
- **15-integration-types**, "After 12 more hours of failure, the integration is **disabled**, and somebody must enable it again." To complete: any successful export resets the counter to zero. Source: https://docs.thousandeyes.com/product-documentation/integration-guides/opentelemetry/automatic-disabling
- **11-agent-types-placement**, "Behind a proxy, their network part stops at the proxy." To complete: for network data up to the target, an Enterprise Agent must bypass the proxy, and the firewall must permit it. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/configuring/firewall-configuration-for-enterprise-agents
