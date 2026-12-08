# QZ-encor-52-acls-copp — end-of-chapter quiz, ENCOR chapter 52 (ACLs and CoPP)

## Output
- `content/encor/quizzes/52-acls-copp.yaml`: 10 questions, `encor-qz-52-01` to `-10`, English only, `status: draft`.
- Objectives: 5.2.1 ×6 (Q1, Q3, Q4, Q6, Q7, Q9), 5.2.2 ×4 (Q2, Q5, Q8, Q10).
- Types: 6 single (Q1–Q5, Q8), 2 multi (Q7 choose two of 5, Q10 choose three of 6), 1 ordering (Q6), 1 dragdrop (Q9). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3.
- Check: `npx tsx factory/check-quiz.ts encor 52-acls-copp` gives 0 problem(s), 0 warning(s), before and after the reread.

## Avoiding the mock exam (54 encor-5b questions read)
Decisions not tested by the bank: numbered ACL ranges (Q1), `match protocol arp` as a class choice (Q2), IPv4 and IPv6 ACLs on the same interface (Q3), MAC ACL next to an IP port ACL for non-IP frames (Q4), `exceed-action transmit` (Q5), ordering ACL entries to meet a policy (Q6), `established` not covering UDP replies or the active-FTP data connection (Q7), the first matching class in a CoPP policy (Q8), noncontiguous wildcards and the position of port operators (Q9), a match-all CoPP class plus a policed class-default that turns the trusted-host deny into a 50-pps limit (Q10). The Catalyst 9000 `system-cpp-policy` topics are all covered by the bank (custom policy, forus sharing, rounding, defaults, running-config, FED statistics, classes), so no quiz question is built on them.

## Sources fetched (2026-12-08)
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: IPv4 ACLs (number table, MAC ACLs, `established` = ACK or RST and not valid for UDP, port operators, precedence); IPv6 ACLs (IPv4 and IPv6 ACLs on the same interface, wrong attach command gives an error, `ipv6 traffic-filter`).
- IOS XE 17.x Security and VPN Configuration Guide: IP Access List Overview (noncontiguous wildcards, inbound ACL filters traffic to the device too).
- IOS XE 17.x QoS Configuration Guide: Control Plane Policing (match criteria incl. `match protocol arp`, `match input-interface` not supported, echo requests handled in the forwarding plane but still subject to CoPP, input vs output); Applying QoS Features Using the MQC (match-all / match-any, "a packet belongs to the first class it matches"); Class-Based Policing (read, not cited).
- Cisco IOS QoS Command Reference N through P: `police rate (control-plane)`, action table (`transmit`; drop is the default exceed/violate action).
- RFC 959 (server opens the active-mode data connection from port L-1 = 20).

## Doubts and remarks
1. **`etype-6000` = EtherType 0x6000.** The 9300 guide lists the `etype-6000` keyword without its value. Q4 names only the keyword, never the number.
2. **Q4 "permit any any" keeps other non-IP frames.** The guide does not state the implicit deny of MAC ACLs; the final `permit any any` is in the option, and the explanation does not rely on the implicit deny.
3. **Q2 `match protocol arp`** is listed as supported on the IOS XE 17.x CoPP page; that page also warns that NBAR-based features may not work well on the control plane. No question depends on platform detail.
4. **Q5 command reference** is the generic Cisco IOS QoS command reference (ios-xml), not an IOS XE 17-specific book; the IOS XE 17 CoPP guide uses the same `police rate ... pps` / `conform-action` / `exceed-action` syntax.
5. **Q7 active FTP** relies on RFC 959 plus the `established` definition; no Cisco page states the FTP consequence directly.
6. **Cisco table error (for information):** the IP Access List Overview says `10.1.2.0 0.0.252.255` "matches any even-numbered network in the range of 10.1.2.0 to 10.1.254.0"; with 252 the last two bits are checked, so it matches third octets 2, 6, 10… only. Q9 uses `0.0.254.255`, where the even-octet reading is exact.
7. **Chapter 52 remarks (FIX-course):** the chapter teaches the router-side CoPP class order only implicitly ("tested against the next class"); first-matching-class is stated in chapter 14. The chapter does not mention that an inbound interface ACL also filters traffic addressed to the device, nor that `drop` is the default exceed action; both are on fetched Cisco pages. The known chapter 51/52 VTY named-ACL point is not touched by this quiz.
