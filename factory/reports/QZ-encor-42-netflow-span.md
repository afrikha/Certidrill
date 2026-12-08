# QZ-encor-42-netflow-span — report

File: `content/encor/quizzes/42-netflow-span.yaml`, 10 questions (4.2.1: 4, 4.3.1: 6; 6 single, 2 multi, 1 dragdrop, 1 ordering; difficulties 1,1,2,2,2,3,3,3,3,3). `npx tsx factory/check-quiz.ts encor 42-netflow-span`: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08, WebFetch)
- Catalyst 9300 IOS XE 17.15 Network Management Configuration Guide: Configuring Flexible NetFlow, Configuring SPAN and RSPAN, Configuring ERSPAN.
- Catalyst 9300 IOS XE 17.15 Command Reference, Network Management Commands (cache, monitor session destination `ingress`, ERSPAN `header-type`, `mtu`, `vrf`, `ip ttl`/`ip dscp`).
- Plain curl to www.cisco.com returns 403 (Akamai); only WebFetch worked.

## Choices to avoid the mock exam (37 questions on 4.2.1/4.3.1 read)
New decisions: record needs a `match` (q1), `remote-span` (q2), active vs inactive vs update timeout and the 30-second minimum (q3), destination-port `ingress` for IDS resets (q4), `header-type 3` for timestamps (q5), Layer 3 port-channel: port-channel or members, not both (q6; the mock covers only the Layer 2 case), ERSPAN origin/destination address mapping (q7), RSPAN path in order (q8), ERSPAN source session in a VRF (q9), aggregation without the source-port key and unidirectional input monitor (q10).

## Doubts / inferences
- q10: "aged out about 30 seconds after the last packet" relies on the documented inactive-timeout behaviour; exact export instant depends on the cache scan. UDP traffic chosen on purpose so that no TCP FIN/RST-based aging question arises (not documented on the 9300 page).
- q9, option b explanation: the guide documents `vrf` in the source submode of a destination session only in its MPLS section ("configure the source VRF"); the explanation stays general.
- q5: the command reference lists `header-type` only in `config-mon-erspan-src` mode; that the destination session cannot set it is inferred from that.
- Reference titles follow the form already used in the bank (`Network Management Configuration Guide, ... - Configuring ERSPAN [...]`); WebFetch returned the ERSPAN page title as "Configuring ERSPAN [Cisco Catalyst 9300 Series Switches] - Cisco".

## Chapter / mock remarks (not edited)
- Chapter 42 does not mention the 17.15 restriction "A flow monitor cannot be shared across Layer 3 physical interfaces and logical interfaces"; no question depends on it (q6 uses one monitor on one group only). Worth a line in FIX-course.
- The SPAN command reference usage guidelines say "EtherChannel ports can be destinations" while the configuration guide says the destination "cannot be an EtherChannel" (a member port leaves its group): the mock question encor-4a-span-destination-port-channel follows the configuration guide; consistent with the chapter.
- The ERSPAN guide's sample output shows MTU 1500 while the stated default is 9000 bytes (Cisco page inconsistency; chapter gives 9000, consistent with the text).
