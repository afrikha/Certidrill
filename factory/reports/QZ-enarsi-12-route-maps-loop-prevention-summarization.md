# QZ-enarsi-12-route-maps-loop-prevention-summarization — end-of-chapter quiz, ENARSI chapter 12

File: `content/enarsi/quizzes/12-route-maps-loop-prevention-summarization.yaml`, 10 questions `enarsi-qz-12-01` to `-10`, English only, all `draft`.

Check: `npx tsx factory/check-quiz.ts enarsi 12-route-maps-loop-prevention-summarization` → 0 problem(s), 0 warning(s). I ran it again after rereading the quiz as a candidate.

## Layout

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.2.1 | 1 | single | `show route-map` to list entries with their match and set clauses |
| 2 | 1.3.1 | 1 | single | OSPF inter-area loop prevention: area 0 as hub, ABRs use only backbone summary LSAs (RFC 2328 §3.2, §16.2) |
| 3 | 1.5.1 | 2 | single | ASBR `summary-address ... not-advertise` with the right mask (/20, not /16) |
| 4 | 1.2.1 | 2 | multi (2 of 5) | Two ways to tag every redistributed route: `redistribute ... tag 100`, or an empty-match `permit` entry with `set tag` (traps: `match tag`, exact `0.0.0.0/0`, deny entry) |
| 5 | 1.3.1 | 2 | single | Distribute-list filter with a deny-only ACL blocks everything (implicit deny) |
| 6 | 1.3.1 | 3 | multi (2 of 5) | `as-set` aggregate: the contributing AS drops it (AS_SET loop check), and component flaps keep updating it |
| 7 | 1.5.1 | 3 | single | EIGRP interface summaries, arithmetic: /21 + /22 for twelve /24s without overlapping 10.8.12.0/22 |
| 8 | 1.2.1 | 3 | single | Moving from a standard ACL to a prefix list: the prefix list checks length, so `le 32` is needed |
| 9 | 1.5.1 | 3 | multi (2 of 5) | Loop after `no discard-route internal` with a default route back: restore the discard route or add a static Null0 route |
| 10 | 1.2.1 | 3 | dragdrop (reuse) | Outcome of each route through a deny/permit/permit route map (AND of match types, `le 24` excludes /25, first match wins, implicit deny) |

Objectives: 1.2.1 ×4, 1.3.1 ×3, 1.5.1 ×3. Positions 6–10 use single, multi and dragdrop. Single answers: c, b, d, b, d, c.

## Not in the mock exam

I read the 66 bank questions on 1.2.1, 1.3.1 and 1.5.1 first. Every decision here differs from theirs:
- Q8 also uses a prefix list, but it tests ACL-versus-prefix-list matching (`le 32`). The bank's `enarsi-1a-rm-prefix-list-ge-le` asks for a /24-only entry.
- Q9 asks which changes stop a loop. `enarsi-1b-sum-ospf-discard-routes` asks what discard routes are and what their distances are.
- Q6 asks why a CE drops the aggregate and why it flaps. `enarsi-1b-sum-bgp-as-set` asks for the fix (add `as-set`).
- Q10 uses a different route map and different traps from `enarsi-1a-rm-multi-redistributed-routes`, and it is a matching item.

The quiz of chapter 11 (another agent) was also checked: no shared decision.

## Sources fetched (2026-12-15)

- OSPF Command Reference A through ip ospf demand-circuit: `discard-route` (both on by default, internal 110, external 254, purpose "prevents routing loops", `no discard-route internal` shown in the running configuration), `area range` (ABR only, `not-advertise`), `default-information originate`.
- IOS XE 17.x Configuring OSPF: `summary-address {ip-address mask | prefix mask} [not-advertise] [tag tag] [nssa-only]`, with "not-advertise keyword to filter out a set of routes".
- IOS XE 17.x Protocol-Independent Features: in route maps, `match ip address` takes a standard ACL (destination network address) or a prefix list; no match command means everything matches; `distribute-list {acl} out [interface-name | routing-process | as-number]`.
- Protocol-Independent Command Reference S through T: `set metric-type {internal | external | type-1 | type-2}`, not for BGP; `set tag`; `show route-map` "Displays the configured route maps" (from a Related Commands table only, because the page was cut before the full entry).
- Catalyst 9300 16.9 command reference: `redistribute` `tag` keyword ("32-bit decimal value attached to each external route"), `route-map` default action permit, AND of match commands, deny behaviour.
- Tech note 49111 (route maps with redistribution): first match, AND/OR, ACL deny means no match, empty permit and deny entries, implicit deny.
- Catalyst 9300 17.17 Configuring BGP: prefix list `ge`/`le`, implicit deny, sequence numbers in steps of 5, aggregate needs one more-specific route, atomic aggregate without `as-set`, `as-set` warning ("continually withdrawn and updated").
- Tech note 5441 (Understand Route Aggregation in BGP): `as-set` makes an AS drop an aggregate that contains its own number, and it can cause constant flaps.
- RFC 4271 §9.1.2 (loop detection scans the full AS path) and §9.2.2.2. RFC 2328 §3.1, §3.2 and §16.2.
- IOS XE 17.x EIGRP guide: `ip summary-address eigrp` per interface, summary metric equal to the lowest component metric, local discard route with AD 5, split horizon on by default. Tech note 16406: split horizon, poison reverse, Null0 summary lines.

## Doubts and unverified points

- **Prefix list rule.** The 17.17 BGP guide writes it as "len < ge-value < le-value < 32", with strict signs. Taken literally, that would forbid `le 32`, which the chapter and every Cisco example use (`0.0.0.0/0 le 32`). Q8 relies on `le 32` and `ge 24 le 32`; I read the guide's sentence as a typo for ≤.
- **`show ip policy` and `show ip protocols`.** Their descriptions in the Q1 explanations come from general IOS knowledge. No fetched page shows their output.
- **Default OSPF type E2 for redistributed routes** (Q8, Q10). I did not re-read it this run: it comes from the 9300 16.9 `redistribute` entry, as C-enarsi-1 recorded. The part I fetched was cut before the `metric-type` default.
- **Several `ip summary-address eigrp` commands on one interface** (Q7). This is standard behaviour, but no fetched page states it in so many words.
- **Keyword order** of `redistribute eigrp 100 subnets tag 100` (Q4) was not checked against a running-configuration sample.
- **Left out on purpose:**
  - EIGRP `auto-summary` default, which the pipeline logs as contradictory.
  - Classic-mode floating summary AD: the IOS XE 17 EIGRP guide shows `ip summary-address eigrp 100 0.0.0.0 0.0.0.0 250`, while Q-enarsi-1b reports that the command reference removed the AD argument in IOS XE 3.2S. Chapter 12 teaches the classic form with 250, so this is a chapter point for FIX-course.
  - OSPF conditional default with `default-information originate route-map`: only Cisco Community posts describe what "the route map is satisfied" means.
  - `set metric +n` (tech note 49111), whose behaviour differs between protocols.
- **`match interface` (redistribution).** The command reference entry could not be fetched (pages cut). I did not use it.
- **Exhibits.** Configuration and `show running-config | section` only. No `show` output layout is reproduced.
- **Chapter.** I found no wrong statement in chapter 12 for the facts used here, apart from the floating-summary point above.
