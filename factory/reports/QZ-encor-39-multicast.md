# QZ-encor-39-multicast — report

Quiz `content/encor/quizzes/39-multicast.yaml`: 10 questions, all on 3.3.4, English only, status draft. Difficulty 1,1,2,2,2,3,3,3,3,3. Types: 6 single (01-05, 07), 2 multi (08, 09), 1 ordering (06), 1 dragdrop (10). Exhibits: 07 and 09, both configuration lines (no `show` output). `npx tsx factory/check-quiz.ts encor 39-multicast`: 0 problem(s), 0 warning(s), before and after the candidate reread.

Read first: the 27 mock-exam questions of 3.3.4 (`content/encor/questions/infrastructure/encor-3f-mcast-*`). The quiz avoids their decisions: no querier/DR election, no MAC overlap, no Anycast RP, peer-RPF, SA cache or MSDP basics, no Auto-RP listener, no `ssm default`/`range`, IGMPv3 requirement or SSM mapping, no bidir design, configuration or DF, no `spt-threshold infinity`, no first-hop or last-hop `show ip mroute` reading, no static-route RPF failure, no pre-SPT PIM-SM ordering, no IGMPv3 EXCLUDE-empty join.

## Pages fetched (all used as references)
- Catalyst 9300 IOS XE 17.15 multicast guide: Configuring PIM (static RP on every router "including the RP", ACL 1-99, "If no access list is configured, the RP is used for all groups", `override` only against Auto-RP/BSR, SPT switchover narrative including "The RP deletes the link to Router C ... triggers a prune message toward the source", bidir RP address "need not be a router, but can be any unassigned IP address", DF by best unicast metric); Configuring IGMP (IGMPv2 leave to 224.0.0.2, group-specific queries to the group, IGMPv3 INCLUDE/EXCLUDE, "inclusion trumps exclusion", snooping enabled globally and per VLAN by default); Configuring SSM (only (S,G) joins in the SSM range, no MSDP SA accepted/generated/forwarded, registers answered with register-stops, existing applications get no traffic in the SSM range); Technology Overview (224.0.0.0/24 sent with TTL 1 and not forwarded); Configuring MSDP (read, not cited).
- Catalyst 9300 IOS XE 17.15 command reference, IP Multicast Routing Commands (`show ip mroute` flags T, R, J, I).
- RFC 7761 (section 3.3: (S,G) join, drop of RPT copies, (S,G,rpt) prune; Update_SPTbit).
- RFC 3376 (section 3.2 merge rule: EXCLUDE lists intersected minus INCLUDE sources; section 6.2.1 router filter mode).

## Inferences and doubts
- 05: that R3 drops the shared-tree copies once the T flag is set rests on RFC 7761 section 3.3 ("starts to drop the packets for G from S that arrive via the RP tree") and the RPF rule of the chapter; no Cisco page states it for this exact topology.
- 06: the order (S,G,rpt) prune, then the RP pruning itself toward the source, follows the Cisco narrative and RFC 7761; the stem states that R2 has no other receivers so that the RP prune is certain.
- 09: "R2 never learns the source" assumes R2 is not on the register or data path of R1's source toward R5; with no receivers on R5, R5 answers the register with a register-stop and no native (S,G) flow is built. Reasoned from PIM-SM, not printed on a fetched page.
- 10: the per-source result is computed with the RFC 3376 merge rule (host-side section 3.2; the router-side state machine of section 6.4 gives the same EXCLUDE list {.20}); Cisco's guide states only the "inclusion trumps exclusion" case.
- `ip pim dr-priority` was not found on any fetched IOS XE 17.x page (configuration guide or 9300 command reference), so no question uses it.
- The IGMP guide is inconsistent about the querier timeout: "IGMP query timeout 60 seconds" in the defaults table versus "two times the query interval" in the querier election text; no question depends on it.

## Chapter remarks (not edited)
- Chapter 39 says the other routers re-elect the IGMP querier after "twice the query interval (default)"; the same 17.15 guide's defaults table lists an IGMP query timeout of 60 seconds. Worth checking in FIX-course.
- Chapter 39, bidir paragraph: stray comma in "toward the RP,." (typo).
- Chapter 39 does not mention that a router switching to the source tree drops shared-tree copies of the source (RPF on the (S,G) entry); question 05 is answerable from the RPF section, but an explicit sentence would help.
