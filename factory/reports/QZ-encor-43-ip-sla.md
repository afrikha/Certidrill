# QZ-encor-43-ip-sla — report

Quiz `content/encor/quizzes/43-ip-sla.yaml`: 10 questions on 4.4.1 (6 single, 2 multi, 1 dragdrop, 1 ordering; difficulties 1,1,2,2,2,3,3,3,3,3). `npx tsx factory/check-quiz.ts encor 43-ip-sla` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Pages fetched (2026-12-08)

- Catalyst 9300 IOS XE 26.x Network Management guide, "Configuring Cisco IOS IP Service Level Agreements" (updated 2026-09-28).
- Catalyst 9300 IOS XE 26.x IP Addressing Services guide, "Configuring Enhanced Object Tracking" (updated 2026-09-28).
- Catalyst 9300 IOS XE 26.x IP Addressing Services guide, "Configuring HSRP".

## Mock-exam overlap

The 18 bank questions on 4.4.1 (`encor-4b-*`) were read first. The quiz avoids their decisions: responder control protocol (bank: timestamps, Cisco-only), default frequency (bank: default life), HTTP operation without responder (bank: ICMP toward a third-party next hop), Boolean OR list, interface/route tracking versus IP SLA tracking, operation-type matching, delete-and-recreate on 17.12 (bank: `configure replace` on 17.15), missing HSRP preempt on the peer (bank: default decrement), state plus reachability tracks on one operation with cumulative decrements, Boolean AND list with mixed state/reachability tracks.

## Doubts and inferences

- **Responder syntax (chapter 43, logged doubt).** The fetched 26.x page still has the conflict: the syntax line reads `ip sla responder {tcp-connect | udp-echo} ipaddress ip-address port port-number`, while its example is `ip sla responder udp-echo 172.29.139.134 5000` (without keywords). No question uses the responder command syntax.
- **Q9, cumulative decrements.** The HSRP page says configured decrements are cumulative for tracked *interfaces* that have priority values (the default 10 is non-cumulative). The question applies this to two tracked *objects* that each have an explicit `decrement 15`. This is an inference: no fetched page says it for objects.
- **Q10, `object` lines under a Boolean list.** The EOT page gives the syntax `track N list boolean {and | or}`, but it shows the `object N` subcommand only in the weight and percentage procedures. The exhibit uses `object 1` / `object 2` under `track 3 list boolean and` (inferred to be the same subcommand).
- **Return code with no reply.** No question uses a return-code name for a timeout (the name "Timeout" is on no fetched page, see FIX-encor-bank-assurance). The questions say "neither OK nor OverThreshold" / "gets no reply".
- **Facts beyond the chapter's wording, taken from the EOT page:** Boolean AND/OR semantics (Q4, Q10; the chapter only names Boolean lists), the three conditions of the `ip routing` interface track, and `track ip route ... reachability` (Q5 distractors). Q8 uses the HSRP preempt definition (the chapter says only "provided it is configured to preempt").

## Chapter or Cisco documentation remarks (for FIX-course)

- Chapter 43, "Object tracking": "Source it from the primary interface … so that the test keeps using the primary link even after the default route moves to the backup". The fetched page says only that `source-interface` specifies the source interface. It says nothing about pinning the egress path. In the chapter's example the target 203.0.113.1 is directly connected anyway. Not tested: Q10 pins its remote probe with a static host route instead.
- The IP SLA page conflicts with itself on UDP jitter defaults: the concept section says "ten packet-frames … every 10 ms", but the `interval` keyword says "the default value is 20 ms". The chapter (and the bank) use 20 ms. The quiz does not use it.
- In the page's own example, `show ip sla configuration 10` shows "Pending trigger", Life 3600 and notInService right after `ip sla schedule 10 start-time now life forever`, which is inconsistent. The chapter's exhibit (an operation that was never scheduled) is not affected.
- The EOT page describes `show track brief` as "Displays VTP status and configuration…", a Cisco documentation error. The chapter's use of `show track brief` is fine.
