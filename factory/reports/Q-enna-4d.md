# Q-enna-4d — questions ENNA, domain `insights`, objectives 4.4.1, 4.5.1

48 files `content/enna/questions/insights/enna-4d-*.yaml`, all `draft`, English only. Validator: `48 files, 0 problem(s). Types: single=35 multi=8 dragdrop=3 ordering=2`.

- Per objective: 4.4.1 = 22 (16 single, 4 multi, 1 dragdrop, 1 ordering), 4.5.1 = 26 (19 single, 4 multi, 2 dragdrop, 1 ordering).
- Difficulty: 12 easy, 24 medium, 12 hard.
- Single answers: a 9, b 8, c 10, d 8. The right option is strictly the longest in 7 of 35 singles.
- Exhibits: 21 files, 15 lines at most per exhibit.

## Sources fetched

- ThousandEyes documentation, read with plain curl: alerts, alert rules, conditions, severity, default rules, clearing, suppression windows, notifications, optimizations, classic and custom webhooks, getting started; WAN Insights (capacity planning, estimating throughput, recommendations, capacity screen and modal); Device Layer, Traffic Insights, network tests.
- `www.cisco.com`, WebFetch (extracts, not raw text): policing and shaping 19645; IOS XE 17.x QoS scheduling (first 100,000 characters) and hierarchical scheduling; QoS At-a-Glance; congestion avoidance and EtherChannel (read, not used); SD-WAN NAT DIA, per-tunnel QoS, application-aware routing, hub-and-spoke.
- The ThousandEyes pages may carry a pointer for AI tools; none was used. No access was refused.

## Doubts (review)

- **`branch-to-branch-through-hub`**: the Cisco page says that spoke-to-spoke traffic crosses the transport gateway and that direct tunnels don't exist in this topology. That direct tunnels relieve the hub in both directions is arithmetic from the exhibit. The stem says that direct communication is allowed.
- **`provider-polices-300`**: the hierarchical scheduling page gives the case of a service rate below the access rate. "The queues of an uncongested interface stay empty" is general QoS reasoning.
- **`priority-class-too-large`**: the guide only says to consider starvation from 75 % of guarantees. "A little above the voice need" is our recommendation; the stem gives the 8 %.
- **`sampled-export`**: the page gives the 1/10 example for an interval of 10; the question uses 5.
- **`agents-switched-off`**: the exclusion of offline agents is documented; keeping the agents online for a drill is our advice.
- **`optimization-for-all-tests`**: the page says that the change applies to all the tests of the rule. Duplicating the rule first follows from the page on duplication, but no page gives this procedure.
- **`payload-invalid-at-end`**: the template line is the example of the Custom Webhooks page.
- **`too-much-ef`, `two-corrections-no-upgrade`**: shortened, invented counters; the figures agree with each other.
- **`circuits-worth-an-upgrade`, `evidence-for-capacity`, `site-survives-circuit-loss`**: the planning criteria are ours and are stated in the stems.
- Points of C-enna-8 avoided: clearing with fewer agents still failing, clear notification without the setting, partly overlapping sets under "the same", default thresholds without a value.

## Overlap with other batches

Compared with 1a to 1c, 3a to 3d and 4a to 4c as present at the end. One draft on a redirected webhook was replaced because `enna-1c-int-webhook-redirected` tests it. Close neighbors with a different decision: `impossible-utilization` and `enna-1b-capacity-override-wins`; `provider-polices-300` (which configuration) and `enna-3a-loss-periodic-policing` (which cause); `too-much-ef` (too much EF) and `enna-3c-priority-class-undersized`; `replay-incident-and-noise` and `enna-4a-same-agent-four-rounds`.

## Deviation

One `www.cisco.com` WebFetch (application-aware routing page) was sent in the same message as a local grep. The nine others were alone in their message. No git command.

## Chapter to complete / correct

No sentence was found wrong. To complete:

- **Chapter 46**, section `clearing-suppression`, sentence "If an agent stops sending data, ThousandEyes clears the alert automatically after 12 hours without data.": add that the current metric then reads N/A (No Longer Valid). Tested in `no-longer-valid`. Source: https://docs.thousandeyes.com/product-documentation/alerts/alert-clearing
- **Chapter 46**, section `check-configuration`, paragraph "**Agents behind a proxy.**": add that a stuck alert is cleared by unassigning the rule and waiting for a round. Tested in `proxied-agents-stuck-alert`. Same source.
- **Chapter 46**, section `replay-data`: add that the details of a new alert list only the agents still failing at that moment, not one that contributed earlier under "any of". Tested in `agent-missing-from-alert`. Source: https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/global-and-location-alert-conditions
- **Chapter 46**, section `tune`, sentence "**Alert Optimizations** can recommend a change to adaptive alerting when alerts open and close rapidly.": add that **Apply Changes** concerns all the tests of the rule. Tested in `optimization-for-all-tests`. Source: https://docs.thousandeyes.com/product-documentation/alerts/alert-optimizations
- **Chapter 47**, section `qos`: add per-tunnel QoS, for a hub that overruns a small spoke. Tested in `hub-overruns-small-spoke`. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/forwarding-qos/forwarding-qos-guide/per-tunnel-qos.html
- **Chapter 47**, section `topology`: add branch-to-branch traffic, which uses the hub circuit twice with a strict hub-and-spoke topology. Tested in `branch-to-branch-through-hub`. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network-topology/network-topology/hub-and-spoke-ref/hub-and-spoke-configuration.html
