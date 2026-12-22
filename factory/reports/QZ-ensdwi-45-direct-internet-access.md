# QZ-ensdwi-45-direct-internet-access — report

`content/ensdwi/quizzes/45-direct-internet-access.yaml`: 10 questions on 4.5.1, all `draft`, English only. `npx tsx factory/check-quiz.ts ensdwi 45-direct-internet-access`: 0 problem(s), 0 warning(s).

- Types: 5 single (1, 3, 4, 5, 8), 3 multi (2, 6, 9), 1 ordering (7), 1 dragdrop (10). Difficulty 1, 1, 2, 2, 2, then 3.

## Sources (WebFetch, 2026-12-22)

- NAT Configuration Guide 26.x: NAT DIA, NAT DIA IPv4 over IPv6 tunnels, advertising NAT routes through OMP, NAT DIA trackers, configure and verify NAT DIA trackers.
- Policies Configuration Guide 26.x: configure centralized policies, policy operation, policy processing and application (policy components page also read, not cited).
- Qualified Command Reference: tracker commands.

WebFetch returns summaries with short quotes, so wording was not compared line by line with the full pages.

## Deductions, not Cisco sentences

- q7: the order combines the tracker page (withdraw, then reinstall), the Boolean `and` definition and the multiplier definition. No Cisco page lists these five events.
- q8: no page describes a VPN without a second default route. The answer is routing logic; it matches the chapter's exam trap.
- q9: the values come from two Cisco samples, `[6/0]` for the NAT DIA route and `[251/0]` for the OMP route. No fetched page states that the NAT DIA route wins over the OMP default route by administrative distance; the comparison is standard IOS XE routing.
- q10: the exhibit follows the data-policy example of the NAT DIA page, extended to three sequences. The sequence 11 layout (accept, no other action) is the same example without the NAT lines. "Accept without a NAT action follows normal routing" is deduced, as in the bank question `ensdwi-4c-policy-default-drop`.
- q4: Cisco defines `from-service` and `from-tunnel`; the symptom is deduced from the definitions.
- q2: "each branch becomes an internet edge" comes from the chapter. Cisco's benefit list covers only the bandwidth and performance side.

## Points avoided (contradictory sources)

- `nat fallback` and NAT timeouts: not used.
- `redirect-dns`: the 26.x page says that `redirect-dns umbrella` needs no explicit `nat use-vpn 0`, and also that redirect DNS must be configured through `nat use-vpn 0` to reach DIA. The second sentence may concern the other forms of `redirect-dns`. The chapter follows the first one. No question depends on it.
- The policy processing page gives reject as the default action, the centralized policy page says data packets are dropped by default. q10 states `default-action drop` explicitly.

## Overlap with the mock exam

- q6 reuses the tracker ranges and the two-member limit (`4c-tracker-defaults`, `4c-multi-tracker-rules`), but asks for the invalid items of a plan.
- q7 includes the withdrawal tested by `4c-tracker-withdraw`, with a group, `and`, and the recovery.
- q5 uses the capacity figures explained in `4c-port-exhaustion`, for a calculation.

## Chapter 45

No error found. Possible additions: the probe source is the address of the transport interface (q3; the chapter says only "from the transport interface"); the 2-second default interval of ICMP trackers, since the table gives 60 seconds without saying that it applies to HTTP; the explicit rule that a private destination without a specific route also matches the NAT DIA default route (q9).
