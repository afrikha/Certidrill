# QZ-enarsi-34-ipv6-first-hop-security — report

Quiz `content/enarsi/quizzes/34-ipv6-first-hop-security.yaml`: 10 questions on 3.4.1 (7 single, 2 multi, 1 dragdrop). Positions 1-2 are difficulty 1, 3-5 are difficulty 2 and 6-10 are difficulty 3. `npx tsx factory/check-quiz.ts enarsi 34-ipv6-first-hop-security` gives 0 problem(s) and 0 warning(s), both before and after the reread.

## Sources fetched (2026-12-15)
- Catalyst 9300 IOS XE 17.15 security guide, the "Configuring IPv6 First Hop Security" and "Configuring Switch Integrated Security Features" chapters. Read through WebFetch: curl gets a 403 from Akamai.
- Catalyst 9300 17.16 security command reference: used for the `limit address-count 14` example. The `device-tracking policy` entry itself was not in the readable part.
- IOS XE 17.x IPv6 RA Guard guide (`match ipv6 access-list` verifies the sender's IPv6 address).
- RFC 4861 (an RA's source is the link-local address; a Cur Hop Limit of 0 means unspecified) and RFC 6105 (no protection on shared media).

## Not repeated from the mock exam
I read the 34 mock-exam questions on 3.4.1 (enarsi-3c-*). The quiz tests decisions those questions do not cover:
- M-flag check dropping a SLAAC router's RAs
- DHCPv6 lease overriding the stale lifetime
- DHCPv6 guard `preference max`
- shared media behind an unmanaged switch
- a centralized binding table for a switch without SISF
- RA guard checks against unspecified hop limit, preference and prefix list
- the RA guard sender ACL needing the link-local address
- lowering `limit address-count` together with source guard

## Doubts and points to check
- Following the FIX note on ch34, no question relies on a `guard` security level rejecting RA or DHCPv6 server messages. The Catalyst page states this only for the legacy IPv6 snooping policy. The chapter's exam trap (bindings section) and its symptom table still apply it to SISF device-tracking policies and need rewording (FIX-course).
- The prompts differ between Cisco guides. The router guide uses `config-ra-guard` and the Catalyst 9300 guide uses `config-nd-raguard`. The quiz uses the Catalyst form, as the chapter does.
- Q8: RA-A is dropped because RA guard blocks an "unspecified Hop Limit value" when a hop-limit check is configured (Catalyst page). That an unspecified hop limit is the value 0 comes from RFC 4861. The Cisco page does not give the number.
- Q8: no edge values are used. Cisco says the hop-limit check blocks values "greater than" or "lower than" the limit, and the DHCPv6 preference check verifies values "less than" or "greater than" the limit. Whether a value equal to the limit passes is not stated, so no question uses one.
- Q10: the claim that the existing entries keep working right after the limit is lowered rests on the SISF page: "the new (lower) limit is applicable only to new entries". After those entries age out they cannot be added again; the question asks only about the moment right after the change.
- Destination guard `enforcement always | stressed`: the Catalyst page does not explain the difference, so the quiz leaves it out.
- The chapter is consistent with the fetched pages for every fact the quiz uses.
