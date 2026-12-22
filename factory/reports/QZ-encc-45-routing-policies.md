# QZ-encc-45-routing-policies (2026-12-22)

10 questions, objective 4.3.2. Check: `0 problem(s), 0 warning(s)`. Types: single 5, multi 3, dragdrop 1, ordering 1. The correct option is the longest in 1 of 5 `single`.

Pages read on 2026-12-22 with WebFetch, one per message (summaries with short quotes): `vsmart-policy-operation.html` and `config-centralized-policies.html` (policies guide 26.x, the second one up to character 100,000), the SD-WAN command reference `config-cmd.html` (up to character 100,000), and the AWS page of the Cloud OnRamp guide. No access was refused.

## Doubts

- 03: that a router keeps building tunnels to the TLOCs that it learns, whatever the routes, comes from the chapter ("Without the TLOCs, no tunnel is built between branches"). The pages read today don't say it in one sentence.
- 09 and 10: the use of `set tloc-list` to change the next hop follows the command reference ("Direct matching routes or TLOCs to the TLOC or TLOCs in the named TLOC list") and the chapter. The complete policies are written for the questions and were not run.
- 10: "a shorter prefix remains" is the usual longest-match behavior. The stem says that no default route exists.
- 08: a preference that isn't configured is lower than 100; every route of the question gets a value, so nothing depends on it. In 07, the route of Hub1 has no preference, as in the chapter.
- No question on the order between `send-path-limit` and an outbound policy, nor on the direction or the zone of `export-to`.

## Chapter to complete / correct

Chapter `45-routing-policies`. No sentence was found wrong.

- Sequence 20 of the example, "Same, plus `set tloc-action primary`": the command reference asks to configure the service TE on the intermediate destination when a TLOC action is set, and gives the "disjoint underlay" limitation. To add: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/sdwan-cr-book/config-cmd.html
- "Applied `in` … the same preference would be stored in the Controller's table": confirmed by `vsmart-policy-operation.html` ("Inbound policies affect all the devices in the network domain").
- To add after "The prefix list contains 10.100.0.0/16 exactly": rejecting a more specific prefix doesn't block the destination while a shorter prefix is still advertised (question 10).
