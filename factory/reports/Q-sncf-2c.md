# Q-sncf-2c — question report (2026-12-22)

46 questions in `content/sncf/questions/configuration/`: 8 for 2.3.4, 14 for 2.4.1, 14 for 2.4.2, 10 for 2.5.1. Types: 33 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 11 easy, 24 medium, 11 hard. 15 exhibits, all tables or settings in our own layout, plus one custom Snort 3 rule; no CLI output. `factory/validate.ts --prefix sncf-2c-` and `content:validate`: 0 problem(s).

## Sources

- Device guide 10.x: `encrypted-traffic-eve`, `discovery-app-detection`, `objects-object-mgmt`, `interfaces-settings-ifcs-overview`, `access-rules`, `access-intrusion`, `objects-certs`, `interfaces-settings-platform`, `get-started-deployment`, `get-started-device-registration`. Admin guide 10.x: `health-health`.
- Snort 3 guide: tuning with rules, editing, base policy, recommendations, access control rule pages. Snort 3 Rule Writing Guide (docs.snort.org): service rules, content, flow, direction, fast_pattern.
- Pages read with WebFetch, which returns a small model's extract, not the page. **Deviation from the rules**: most WebFetch calls to www.cisco.com were sent in groups of two to four, not one page at a time. No refusal; one guessed docs.snort.org address was 404. `encrypted-traffic-eve` and most of `access-intrusion` were also read in full text, from the copies saved by R-cisco-15.

## Doubts

- **Variable sets**: the 10.x object page is cut before this section (the extract stops at certificate enrollment). `ir-home-net` rests on the 10.x intrusion chapter for the recommendation to adapt the default variables; the wording "define HOME_NET, then exclude it from EXTERNAL_NET" and the default values in the exhibit come from the 7.0 guide and a search extract of the 7.2 guide. Recheck on a 10.x page.
- **`obj-override-domain-value`**: the priority of a device override over a domain override is an extract of the 10.x page; the domain and device layout is ours.
- **`ir-layer-priority`**: the priority order is documented; the action values in the four layers are an example.
- **`ir-threshold-count`**: three events for 35 matches is arithmetic from the definition of the type Threshold (one event per count, then the counter restarts).
- **`dev-time-based-rule`**: the symptom is deduced from the default time zone (UTC) and the use of the platform time zone by time-based policies.
- **`dev-manual-enrollment`**: the last step (trustpoint in the VPN policy) joins the enrollment procedure and the VPN guidelines of the same page.
- **Reference titles**: the full form of the 10.x chapter titles follows the titles already used in the bank when WebFetch gave a short one.

## Avoided

EVE levels and default state, menu paths, literal limit per network object (100 or 1,000 on the same page), policies that accept interface groups other than NAT, prefilter and QoS, registration key length, SnortML base policies.

## Chapter to complete

- 21: network wildcard objects (discontinuous mask, IPv4, Snort 3; access control, prefilter and NAT policies), used by `obj-wildcard-mask`.
- 21: source and destination ports of one rule must share the transport protocol, used by `obj-port-protocols`.
- 21: FQDN objects use the DNS servers of the platform settings, not those of the Management interface (the chapter gives only the first half), used by `obj-fqdn-dns`; FQDN objects are accepted in access control, prefilter and manual NAT rules only, used by `obj-fqdn-where`.
- 25: definition of the threshold types Limit, Threshold and Both, used by `ir-threshold-count`.
