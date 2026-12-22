# Q-ensld-4a — QUESTIONS, ENSLD (300-420 v1.1), domain `services`, English only

46 questions in `content/ensld/questions/services/`, prefix `ensld-4a-`: 4.1.1 = 19, 4.2.1 = 9, 4.2.2 = 9, 4.2.3 = 9. Types: single 33, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 23 medium, 11 hard. 18 questions have an exhibit. `factory/validate.ts` and `content:validate`: 0 problems. `services/` was empty when the batch was written: overlap with `ensld-4b-` (4.2.4, queuing) to be checked in review.

## Sources (read 2026-12-22)
- WebFetch extracts (made by a small model, long pages partly read): tech notes 19645 and 10106; IOS XE 17.x QoS guide (marking, scheduling, policing, MQC, class-based shaping, hierarchical scheduling PDF); RSVP Scalability Enhancements; Catalyst 9300 QoS guide 17.14; NBAR guide 16; Unified CM 12.5 call admission control; per-tunnel QoS for DMVPN; RFC 2211, 2212, 2475, 2597, 2698, 2998, 4594, 8622.
- PDF text extracted locally, relevant parts only: EasyQoS design guide (December 2017), Collaboration System 10.x SRND, chapter Call Admission Control.
- Process: several www.cisco.com pages were requested in the same step on four occasions, not one by one as the rules ask. No page refused access. One guessed URL (`m_qos-hierarchical-scheduling.html`) returned 404.

## Doubts
- `clinic-backup-admission`: RSVP on the customer's routers with a provider that ignores it follows RFC 2998 (transparent RSVP) and the SRND (dynamic changes, unequal backup). No Cisco page read shows this exact topology.
- `rsvp-pool-mismatch`: the rule "the pool must match the priority queue" is Cisco's; the effect of a larger pool is deduced from it.
- `one-template-many-rates`: Cisco's page says that a shape percentage refers to the parent shaper; for the child classes, the EasyQoS guide uses percentages under a parent shaper. The page also describes `bandwidth percent` relative to the nominal rate of a physical interface. The question names no command.
- `policer-burst-too-small`: the tech note says that a small burst size throttles TCP; the calculation with the round-trip time is ordinary TCP arithmetic, not a Cisco figure.
- `switch-refresh-default`: the 17.14 guide says that the default trust mode is DSCP. That older switches reset the marking is stated as a fact of the scenario.
- `nbar-placement`: the restriction on asymmetric flows was read in the 16 guide; for 17.x it was seen in a search extract only.
- The EasyQoS guide and the SRND are old documents (retired tool, 10.x release). They are cited for principles only.

## Points for review
- Scenario figures are invented and stated in the stems (loads, delays, pools, drop rates). Calculations checked: 44.96 Mbit/s with 24 bytes of overhead, 166 packets for 100 ms at 20 Mbit/s, 4 Mbit/s between CIR and PIR, 500,000 bytes for 100 Mbit/s and 40 ms.
- `merged-marking-plans` shows both markings in the exhibit and doesn't depend on which source is right (CS3 and CS5). No other question uses these two classes. The CS1/LE choice isn't tested.
- Configuration extracts have not been run on a device.

## Chapter to complete
- 41: the two IntServ services (guaranteed: calculated bound on the queuing delay, RFC 2212; controlled load: behavior of an unloaded network, RFC 2211); the names of the RFC 2475 elements (classifier, meter, marker, shaper, dropper, per-hop behavior); routers without RSVP pass its messages transparently (RFC 2998).
- 42: sizing of a shaper's queue from the accepted delay (rate x delay); effect of the round-trip time on the burst size of a policer; one numeric example of overhead accounting.
