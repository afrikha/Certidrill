# QZ-ccna-42-nat-pat — end-of-chapter quiz, CCNA, chapter 42 (2026-12-08)

## Output
- `content/ccna/quizzes/42-nat-pat.yaml`: 10 questions on 4.3.1, English only.
- Types: single 7, dragdrop 1 (6), multi 1 (8, choose two), ordering 1 (9). Difficulty 1,1,2,2,2,3,3,3,3,3.
- Check: `npx tsx factory/check-quiz.ts ccna 42-nat-pat` → 0 problem(s), 0 warning(s).

## Decisions tested (kept apart from the 40 `ccna-4b-*` NAT mock questions)
Role of the NAT ACL; PAT supports only known-port protocols; static PAT with `udp`; static NAT needs no ACL or pool and persists; static global address overlapping the dynamic pool; requirement → NAT form (dragdrop); half-subnet wildcard (0.0.0.127) leaves new DHCP hosts untranslated; LAN-to-DMZ traffic between two inside interfaces is not translated, static mapping both ways (multi); inside-to-outside order with ACLs (the mock covers outside-to-inside); inbound ACL must match the static PAT global address and global port 2222.

## Sources fetched (WebFetch, 2026-12-08)
IOS XE 17.x IP Addressing guide "Configuring NAT for IP Address Conservation" (both parts); tech notes "Configure Network Address Translation" (13772-12) and "Understand the NAT Order of Operation" (6209-5).

## Doubts and unverified facts
- Q8: no fetched page says in so many words that traffic between two `ip nat inside` interfaces is not translated; it rests on "`ip nat inside source` translates the source of IP packets that travel inside to outside" (13772-12) and the chapter's interface-role rule. That the DMZ server's own outbound sessions use its static address rests on "enables both inside and outside hosts to initiate a connection" (13772-12).
- Q5: Cisco says "ensure the IP address for static mapping doesn't overlap with dynamic NAT addresses"; the consequence (PAT could hand the address out) is an inference.
- Q7: discontiguous wildcard 0.0.0.254 accepted in a standard ACL (distractor) is standard IOS behaviour, not on a fetched page. The `show running-config | include` and `show ip nat translations | include tcp` lines are trimmed outputs in the format of the chapter.
- Q10: `established` matching only packets with ACK or RST (so not a new SYN) is standard ACL behaviour, not on a fetched NAT page.

## Chapter issues
- `extendable` ("lets the same inside local address appear in more than one static entry"): not found on the fetched IOS XE 17 NAT page except inside the syntax of `ip nat outside source static ... extendable`; not used in the quiz. Please verify against the command reference.
- Exam trap "global doesn't mean public ... even if it is itself a private address in a lab": Cisco's IOS XE 17 page defines inside global as "a legitimate IP address assigned by the NIC or service provider". The chapter's point is fine pedagogically, but it contradicts the vendor wording; consider softening it. Not used in the quiz.
