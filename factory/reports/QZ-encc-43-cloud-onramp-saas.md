# QZ-encc-43-cloud-onramp-saas (2026-12-22)

10 questions, objective 4.2.1. Check: `0 problem(s), 0 warning(s)`. Types: single 7, dragdrop 1, ordering 1, multi 1. The correct option is the longest in 1 of 7 `single`.

Pages read on 2026-12-22 with WebFetch, one per message (summaries with short quotes): `cloud-onramp-saas.html` (20.15.1 and later) and `cor-saas.html` (earlier releases, both parts) of the Cloud OnRamp guide 26.x. No access was refused.

## Doubts

- 03: two exits have the same loss, so the latency decides. Cisco doesn't publish how loss and latency are combined (same reservation as `encc-4b-saas-local-exits-choice`). The status name `gateway` is on the 20.15.1 page.
- 06, third report ("about three minutes"): the page gives two to four minutes without a tracker.
- 07: the design (client sites, gateway site with SIG tunnels) follows the chapter and the `probe-path {branch|gateway}` command of `cor-saas.html`. The 20.15.1 page says that SIG exits apply to Release 17.18.x and earlier, and SSE exits after it: the stem gives Release 17.15.1a.
- 10: the measurements are invented. The rule "difference with the best path interface" and its example (2 % and 5 ms give 12 % and 55 ms) are on `cor-saas.html`. GigabitEthernet2 is the best interface on both criteria, so the unpublished weighting doesn't matter.
- `encc-qz-43-06` and `-08` use facts that bank questions also test (tunnel interface on an internet-only circuit, monitoring before steering), in a different decision.
- No question on templates or policy groups for this feature, nor on the vQoE as a criterion other than as a wrong option.

## Chapter to complete / correct

Chapter `43-cloud-onramp-saas`. No sentence was found wrong.

- "An exit can also be a tunnel to a cloud security service: a SIG tunnel from Release 17.6.1a, an SSE tunnel from Release 26.1.1." The page of releases 20.15.1 and later gives "Supported releases: Cisco IOS XE Catalyst SD-WAN Release 17.18.x and earlier" for the SIG option. To reread and say whether SIG exits remain in 26.x: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-saas.html
- "loopback and dialer from 17.13.1a": `cor-saas.html` also says "You can't select a loopback interface" (probably for vEdge or older releases). To reread; not tested.
