# QZ-enarsi-16-ospf-neighbors: end-of-chapter quiz, ENARSI chapter 16 (2026-12-15)

## Output
- `content/enarsi/quizzes/16-ospf-neighbors.yaml` has 10 questions in English only.
  - Objective 1.10.1: questions 2, 5 and 8.
  - Objective 1.10.2: questions 1, 3, 4, 6, 7, 9 and 10.
- Types:
  - Questions 1 to 5 are `single`: difficulty 1, 1, 2, 2, 2.
  - Questions 6 to 10 are difficulty 3: multi (choose two), ordering, single, dragdrop (reuse allowed), multi (choose three).
- `npx tsx factory/check-quiz.ts enarsi 16-ospf-neighbors` gave 0 problems and 0 warnings, before and after the candidate reread.

## Mock-exam overlap avoided
I read the 10 bank questions on 1.10.1 and 1.10.2 (`enarsi-1d-ospf*`) and tested other decisions:
- INIT meaning;
- the commands of the IPv4 address family;
- duplicate router ID;
- `ip ospf authentication null` to exempt one interface from area authentication;
- instance ID mismatch;
- identifying two mismatches in `show ip ospf interface` (dead interval and authentication type, with process ID, cost and retransmit as distractors);
- a hitless MD5 key rollover under a one-window constraint;
- an area mismatch in one address family only;
- DR, BDR and DROTHER states seen from several routers;
- virtual link authentication, including the `clear ip ospf process` needed because hellos are suppressed.

## Facts and sources (fetched on 2026-12-15 with curl and WebFetch)
- Tech note 13699 (Troubleshoot OSPF Neighbor Problems): neighbor states, duplicate router IDs ignoring hellos, the hello parameters that must match, and the `show ip ospf interface` layout.
- Tech notes 13683-11, 13688-16 and 13689-17:
  - the `show ip ospf neighbor` layout with 2WAY/DROTHER and Pri 0;
  - DR election by priority and then router ID;
  - the process ID is local;
  - the router ID does not need to be reachable.
- Tech note 13697-25:
  - the layout of the `show ip ospf interface` authentication lines;
  - the debug messages;
  - interface authentication overrides area authentication.
- Tech note 8313-27: area 0 authentication on the remote virtual ABR, the virtual-link `message-digest-key`, hellos suppressed, and the change taking effect only after `clear ip ospf process`.
- OSPF command reference A1 (`area authentication`, `ip ospf authentication [key-chain | message-digest | null]`) and I1 (`ip ospf message-digest-key` rollover: the router sends copies with each key and stops once its neighbors use the new key).
- IOS XE 17 OSPFv3 Address Families guide:
  - interface syntax `ospfv3 process-id area area-ID {ipv4 | ipv6} [instance instance-id]`;
  - the IPv4 address family needs an IPv4 address and IPv6 enabled;
  - each address family has its own adjacencies.
- RFC 2328 §10.5 (hello checks), RFC 5340 (Area ID and Instance ID verification, per-link processing, Instance ID default 0), RFC 5838 §2.1 (instance ID ranges per address family).

## Doubts and choices
1. **The router ID of an IPv6-only router is contradictory.**
   - The Cisco IOS IPv6 command reference says the router selects a router ID automatically when no IPv4 address is configured.
   - Other Cisco material and field reports say the process stays down until `router-id` is configured. RFC 5340 says only that the router ID cannot be taken from an IPv6 address.
   - I dropped a planned question on this, and no answer depends on it. The chapter does not address the case.
2. **Question 7 (MD5 rollover).**
   - The order rests on the command-reference rollover text. I did not use the `Send with youngest Key` debug line as a verification step: in tech note 13697-25 its meaning is ambiguous, because "youngest" is the most recently configured key.
   - Behaviour inferred from the documented rollover, not shown on a page: R2 drops the copy signed with key 1 and accepts the copy signed with key 2.
3. **Question 10.**
   - The `area virtual-link ... message-digest-key 1 md5` syntax comes from tech note 8313-27 (IOS 12.2). The IOS XE command reference only shows the `authentication key-chain` form of `area virtual-link`.
   - The option "reset OSPF with `clear ip ospf process`" names no router, as Cisco's note does not.
4. **Questions 6, 9 and 10.**
   - Exhibits follow layouts seen on the fetched pages and are cut to the relevant lines (titled "extracts").
   - The configurations in question 10 are written as configuration extracts, not as `show running-config` output, because I did not check how IOS XE displays keys without `service password-encryption`.
5. **Question 4.** It assumes that an interface with no `ip ospf authentication` command inherits the area type even without a key. This follows the command reference ("the authentication type for the area is used"). I did not verify what IOS sends with type 2 and no key.

## Chapter remarks (no change made)
- Chapter 16 does not mention RFC 5838's instance ID ranges (IPv6 unicast 0-31, IPv4 unicast 64-95). It says only that each address family uses its own range. Question 5 explains the ranges in an option explanation.
- I saw nothing wrong in chapter 16 against the pages listed above.
