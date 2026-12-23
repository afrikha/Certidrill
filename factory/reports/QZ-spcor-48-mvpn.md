# QZ-spcor-48-mvpn — end-of-chapter quiz, SPCOR, chapter 48

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/48-mvpn.yaml`, all on 4.1.4 ("Describe": no command asked). Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.

- Check: `npx tsx factory/check-quiz.ts spcor 48-mvpn` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, b, b, d. The right answer is never the only longest option (06: four equal options). 04 and 06 keep their order (`shuffle: false`).
- Compared with the 11 bank questions of 4.1.4 and with the SPRI questions on mLDP and Tree SID. Nearest neighbors: `spcor-4a-mvpn-stream-worth-moving` and `spcor-4a-mvpn-ingress-replication-load` (10 compares the load of the two designs, link by link), `spcor-4a-mvpn-dd-bgp-routes` (names and functions; 08 reads the type numbers and concludes on the receivers).

## Calculations to check again

- 10, design G: PE1 - P1 = 10 + 2 + 0.5 = 12.5; P1 - PE4 = 2 (data) + 0.5 (default) = 2.5; P1 - PE5 = 0.5. Design R: PE1 - P1 = 20 + 2 + 0.5 = 22.5; P1 - PE4 = 2; P1 - PE5 = 0.

## Sources (read 2026-12-23)

RFC 6037, 6388, 6513, 6514 (text, sections used); IOS XE multicast VPN guide 17.1 and the tech note on the mVPN profiles of IOS XR (extracts by WebFetch). Design 1 of question 06 is profile 5, design 2 profile 25, design 3 profile 12, design 4 profile 14; the numbers aren't in the quiz.

## Doubts

- 07, t3: reasoned from the two trees, as doubt 6 of C-spcor-10 says. The stem gives the deciding facts (no rendezvous point, trees only for the PIM-SSM range of the P routers).
- 07, t1: a missing BGP MDT family would give the same symptom; it isn't in the list of causes.
- 06: the definition of "partitioned" is in the stem, because no page read says it in these words.
- 05: the customer's RP in the VRF of the PEs follows from the PIM adjacency between CE and PE (RFC 6037, section 3) and from the rule that all the routers of a domain need the same RP. No Cisco sentence read says it for the VRF.
- Not asked: a pool of data groups smaller than the number of streams. No page read today confirms the sharing.

## Chapter to complete / correct

- `48-mvpn`, section `data-mdt`, sentence "If the pool is smaller than the number of streams, several streams share a tree.": no source found today (RFC 6037 and the IOS XE 17.1 guide, https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipmulti_mvpn/configuration/17-x/imc-mvpn-xe-17-1-book/imc-cfg-mc-vpn.html , don't say it): find a page or remove it.
- Same chapter, section `core-trees`: RFC 6388 can be named as the source of mLDP ("Leaf nodes initiate P2MP LSP setup"): https://www.rfc-editor.org/rfc/rfc6388.txt

## Access and rules

Every www.cisco.com WebFetch was alone in its message. One web search limited to www.cisco.com went with a local command, without a WebFetch. No `curl` on that site, no refusal, no instruction addressed to an AI noticed. No git, no sub-agent, no page saved in the repository.
