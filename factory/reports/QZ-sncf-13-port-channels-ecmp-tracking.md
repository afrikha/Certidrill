# QZ-sncf-13-port-channels-ecmp-tracking — report

Quiz: `content/sncf/quizzes/13-port-channels-ecmp-tracking.yaml`, 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering). `check-quiz.ts`: 0 problem(s), 0 warning(s).

Coverage: 1.3.1 (q1, q4, q7, q10), 1.3.3 (q3, q6, q8), 1.3.4 (q2, q5, q9). The mock-exam questions of the three objectives were read first.

## Pages fetched (2026-12-22)

- 10.x Device Configuration Guide: Interface Overview, Static and Default Routes, ECMP, High Availability for Devices.
- Threat Defense command reference, `show p - show r` and `show s - sz`; tech notes 217802, 221692, 223114.
- Cloud-delivered Management Center: Configure an SLA monitor.

No refused page. WebFetch returns answers of a small model with short quotes, not the raw pages; two of the guide pages were read up to character 100000 only.

**Deviation from RULES-8:** one message contained two www.cisco.com calls (High Availability for Devices and `show s - sz`). Every other message had one at most.

## Doubts

1. q3: the guide says that, inside an ECMP zone, a flow moves to the new path "atomically and non-disruptively". Tech note 221692 shows an existing Telnet session that stays on Outside1 after a *tracked* route is removed while the interface is up. q3 uses a cut cable (interface down) and no tracking, so it doesn't depend on this difference.
2. q8: that FMC accepts the deletion of the zone as soon as the two metrics differ, before a deployment, follows from the rule ("cannot delete... equal-cost static routes"); no page describes this migration. After step 2 there are no equal-cost routes any more, so the question doesn't test ECMP combined with tracking (unsettled in the pipeline notes).
3. q9: the outage is deduced from the documented tracking rules; no Cisco page describes this mistake. The target is directly connected, so the result doesn't depend on how the probe is routed. The `show sla monitor configuration` extract uses real field names, with some lines removed.
4. q10: the symptom follows from the two documented hashes (`src-dst-ip` for the EtherChannel; addresses, incoming interface, protocol and ports for ECMP). The load table is a summary, not CLI output. The stem doesn't say that several proxies *always* use several members, only that they can.
5. q6 needs the longest-prefix rule, which chapter 13 doesn't state (it is on the static routes page and assumed at this level). `sncf-2d-rt-longest-prefix` (2.5.3) tests the rule alone, with another decision.

Not used, because unsettled: ECMP combined with tracking, metric range, LACP mode of the cluster control link, EtherChannel in a routed-mode bridge group.

## Mock-exam questions

No error found in the questions of 1.3.1, 1.3.3 and 1.3.4.

## Chapter to complete / correct

Chapter `13-port-channels-ecmp-tracking`:

- Section `ecmp-zones`, sentence "**Rerouting** through the other paths when one becomes unavailable." To complete: established connections move to another interface of the zone without being interrupted; without a zone, a flow whose path is lost is torn down after the conn-holddown period (15 seconds by default). Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/routing-static.html
- Section `ecmp-zones`, sentence "Equal-cost routes have the same destination and the same metric." To complete: a more specific route wins over equal-cost routes to a larger network, whatever its metric. Same source.
- Section `etherchannels`, table row "**Passive** isn't available on Secure Firewall and Firepower hardware". To complete: Passive is available on the ISA 3000 only. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/interfaces-settings-ifcs-overview.html
- Section `etherchannels`, table row "Load balancing | Hash of the source and destination IP addresses". To complete: this is the default, and the criteria can be selected on the ISA 3000 only. Same source.
- Section `etherchannel-high-availability`, sentence "it can't be modified while it is the failover link". To complete: disable high availability temporarily to change it. Same source.
