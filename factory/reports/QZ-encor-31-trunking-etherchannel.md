# QZ-encor-31-trunking-etherchannel — end-of-chapter quiz, ENCOR chapter 31 (2026-12-08)

## Output
- `content/encor/quizzes/31-trunking-etherchannel.yaml`: 10 questions, `encor-qz-31-01` to `-10`, English only, all `status: draft`.
- Objectives: 3.1.1 ×4 (01, 03, 06, 08), 3.1.2 ×6 (02, 04, 05, 07, 09, 10).
- Types: 7 single, 2 multi (07, 08), 1 dragdrop (06). Difficulty: 1, 1, 2, 2, 2, then 3 ×5. Positions 6–10 use multi and dragdrop. No ordering item: I found no procedure in this chapter with one defensible order that the bank does not already test.
- Check: `npx tsx factory/check-quiz.ts encor 31-trunking-etherchannel` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Sources fetched (2026-12-08, Catalyst 9300, IOS XE 17.15.x)
- VLAN Configuration Guide, Configuring VLAN Trunks: DTP modes, default `dynamic auto`, `nonegotiate` only with access or trunk, "to autonegotiate trunking, the interfaces must be in the same VTP domain", allowed-VLAN membership rule (VLAN enabled + known to VTP + in the allowed list).
- Layer 2 Configuration Guide, Configuring EtherChannels: `channel-group` creates the port-channel interface on Layer 2 ports, standalone/suspended behaviour, min-links and max-bundle, hot-standby promotion, the LACP priority order (system priority, system MAC, port priority, port number), the controlling-system rule, load-balancing methods and the `show etherchannel summary` layout.
- Layer 2 Configuration Guide, Configuring Optional Spanning-Tree Features: EtherChannel guard, BPDU guard, root guard and loop guard.
- Command Reference, Layer 2/3 Commands: `port-channel load-balance` keywords and default `src-mac`, `port-channel min-links` (2–8, default 1, must be less than max-bundle), `lacp max-bundle` (1–8), `lacp port-priority` and `lacp system-priority` (1–65535), `lacp rate`, `channel-protocol`, `show spanning-tree`.
- Command Reference, VLAN Commands: `switchport trunk allowed vlan` keywords (`except` inverts the list, `remove` edits the current list).
- Command Reference, Interface and Hardware Commands: `show interfaces trunk` and `show interfaces switchport` layouts.

## Exhibits
- Q06 copies the four-block `show interfaces trunk` layout from the Interface and Hardware command reference.
- Q09 gives a configuration plus a plain description of the `show etherchannel summary` flags, because I saw no layout for a member list that wraps onto several lines.
- Q10 uses a technician's note, because I did not fetch a `show lacp sys-id` layout.

## Doubts and choices
1. **Chapter 31 LACP doubt (I versus s).** No question uses the `I` flag or the state of LACP members that have no partner.
2. **LACP port number.** The guide's `show lacp internal` example gives Fa1/1 the port number 0x103 and Fa1/2 the number 0x102, so the LACP port number does not always follow interface order. Q10 is built so that port priorities alone decide; no answer depends on the port-number tie-break.
3. **Q07, which switch's hash applies.** No fetched page says in so many words that the load-balance method acts only on frames the switch sends into the channel. The guide's figure describes it, though: the switch uses source-based and the router destination-based distribution, each for its own traffic into the channel. I relied on that reading.
4. **Q08, static trunks across VTP domains.** The guide says autonegotiated trunking needs the same VTP domain, and that `switchport mode trunk` trunks "even if the neighboring interface is not a trunk interface". The answer (static trunk on both ends works; a dynamic end fails) rests on those two statements. No page I fetched shows the DTP domain-mismatch syslog message.
5. **Q03, `except`.** The command reference says `except` accepts IDs 1 to 1005 and inverts the list. It does not say whether the inverted list covers extended-range VLANs, so the stem states that future VLANs are numbered below 1000.
6. **Possible inconsistency in the trunk guide (not used).** The VLAN Trunks chapter says that for trunk ports in an EtherChannel, a change to the allowed-VLAN list "propagates" to all ports in the group. The EtherChannel chapter says a change on a physical port affects only that port, and that you must make the change on every port. Chapter 31 and the bank follow the second reading (the member is suspended). No quiz question depends on it. FIX-course may want to note it.
7. **Native VLAN mismatch (not used).** Chapter 31 says a native VLAN mismatch "leaks traffic between VLANs". With PVST+ or Rapid PVST+, the bank's PVID question (encor-3a-native-pvid-inconsistent) has the ports blocked for those VLANs instead. FIX-course may want to say that the leak happens only when spanning tree does not block the inconsistent port.

## Overlap with the mock exam
I read all 74 bank questions on 3.1.1 and 3.1.2 first. The closest topics, and how each quiz question differs:
- encor-3b-lb-router-mac: there, many sources send to one router MAC and the fix is `src-mac`. In Q07, one source sends to many hosts, and the trap is configuring the method on the wrong switch.
- encor-3b-lacp-system-priority: there, SW2 is in control because of its system priority. In Q10, SW1 is in control despite a higher MAC address, and the trap is applying both ends' port priorities.
- encor-3b-hot-standby: there, one member fails and a standby port takes over. In Q09, several members fail and the result is checked against min-links.
- encor-3a-vtp-domain-dtp: there, the question asks why the trunk does not form. In Q08, the domains must stay separate and the question asks which changes fix the link.
