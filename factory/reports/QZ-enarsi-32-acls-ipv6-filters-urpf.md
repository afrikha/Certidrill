# QZ-enarsi-32-acls-ipv6-filters-urpf — report

Quiz `content/enarsi/quizzes/32-acls-ipv6-filters-urpf.yaml`: 10 questions, English only. Objectives: 3.2.1 x4 (Q1, Q4, Q6, Q8), 3.2.2 x3 (Q2, Q7, Q9), 3.2.3 x3 (Q3, Q5, Q10). Types: 5 single, 3 multi, 1 dragdrop, 1 ordering. Positions 6-10 use ordering, multi and dragdrop. `npx tsx factory/check-quiz.ts enarsi 32-acls-ipv6-filters-urpf`: 0 problem(s), 0 warning(s), before and after the reread.

## Not in the mock exam

I read all 35 mock-exam questions on 3.2.1-3.2.3 first. The quiz tests decisions they leave out:
- numbered ACL ranges;
- IPv4 and IPv6 filters together on one interface;
- IPv6 strict uRPF on a single-homed customer;
- explicit deny to get a drop counter;
- uRPF exception ACL with deny plus log-input;
- ordering ACL entries against a policy (with a /22 wildcard);
- an IPv6 /47 prefix match;
- first match with an inactive time range plus wildcard ranges;
- R1 as a DHCPv6 client (port 546) learning its default route from RAs;
- a uRPF lab mixing strict and loose mode, with no allow-default.

## Facts verified (WebFetch, 2026-12-15)

- **IP Access List Overview (IOS XE 17):** the ACL number ranges; "Only packets denied by explicit deny statements are counted"; one ACL per interface, protocol and direction.
- **Catalyst 9300 IPv4 ACLs (17.15):** one absolute statement per time range, several periodic ones, and NTP. The `show time-range` layout used in Q8 comes from this page.
- **IPv6 ACL guide (IOS XE 17):** the ASR 1000 has no implicit permits; `ipv6 traffic-filter`; IPv6 ACL names cannot begin with a numeral.
- **IPv6 command reference (permit):** the ICMPv6 keyword list (nd-ns, nd-na, router-advertisement, router-solicitation, echo-reply).
- **IP Switching command reference:** `ip verify` / `ipv6 verify unicast source reachable-via` syntax; allow-default ("sources found only through the default route are dropped" without it); the ACL is checked only for packets that fail the check.
- **uRPF ACL Support and Strict Mode pages:** logging through the ACL entry's logging option, suppressed drops, single-homed recommendation.
- **RFC 8415 §7.2:** clients listen on 546, servers and relays on 547.
- **RFC 4861:** routers send RAs and hosts send RSs.

## Doubts and points left out

- **IPv6 ACL implicit ND permits** are platform-dependent (pipeline note). Every IPv6 exhibit ends with an explicit deny and permits NS/NA explicitly, so no answer depends on them.
- **allow-default in strict mode:** the command reference does not say whether the default route must point to the receiving interface. Q10 has no allow-default, and its strict-mode packets fail for reasons that do not depend on it.
- **IPv6 uRPF strict mode:** the IP Switching command reference contradicts itself on whether `ipv6 verify unicast reverse-path` is strict or loose. I kept that command out of the options.
- **Command-output layouts:** the only output exhibit is `show time-range` in Q8, in the Catalyst 9300 page layout. The other exhibits are configurations as typed. No Cisco page I fetched shows IPv4 `show ip access-lists` output with match counters, so none appears.
- **Q8 time-range behaviour:** "an inactive time-range entry is skipped" follows the chapter and Cisco's "statements are in effect" wording. No fetched page states it literally.
- **Q4 distractor:** `clear ip access-list counters` was not refetched; it is a standard IOS command.
- **Chapter 32:** nothing wrong found beyond the ND point already logged in the pipeline.
