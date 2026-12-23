# QZ-spcor-45-evpn — end-of-chapter quiz, SPCOR, chapter 45

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/45-evpn.yaml`, all on 4.1.1 (the only objective of the chapter). Types: 6 single, 1 multi, 2 dragdrop, 1 ordering.

- Check: `npx tsx factory/check-quiz.ts spcor 45-evpn` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: d, b, c, d, a, c. The right answer is the longest option in 1 of 6 (05, by 2 characters).

## To check again

- 06: RFC 7432, section 14.1.2: the label of the MAC route for the PE that announced the address; otherwise the label of the type 1 route per EVPN instance, if the type 1 routes of the segment exist too.
- 07: RFC 7432, section 17.3: withdrawal of the type 1 route of the segment, removal of the next hop by the distant PEs, then withdrawal of a MAC address when its entry ages out. An implementation can withdraw the MAC routes earlier, so the stem names the RFC.
- 10: RFC 7432, section 8.3.1.1: ESI label pushed first, then the label of the inclusive multicast route.
- 09: RFC 9135, section 5.3 (a host not yet learned is found through the type 5 route of its subnet).

## Doubts

- 08: the four symptoms are the ones of the table at the end of the chapter, or follow from the role of the route in RFC 7432. No Cisco page shows them. To read first in the human review.
- 05: "only one link active for a given VLAN without a link aggregation group" is in RFC 7432, section 8.5. The ASR 9000 page speaks of load balancing per service for single-active.
- The exhibits are tables of facts, not `show` outputs.

## Chapter to complete / correct

Nothing false found. Optional additions, tested by this quiz:

- Chapter `45-evpn`, section `loop-protection`, "**2. Split horizon.**": the ESI label is under the label of the type 3 route. Source: https://www.rfc-editor.org/rfc/rfc7432.txt (section 8.3.1.1)
- Same section, "**3. Aliasing.**": PE3 uses the label of the type 2 route for PE1 and the label of the type 1 route per EVI for PE2. Source: https://www.rfc-editor.org/rfc/rfc7432.txt (section 14.1.2)
- Section `evpn-services`, sentence "a type 5 route announces the whole subnet.": it is also the way to reach a silent host that no type 2 route announces yet. Source: https://www.rfc-editor.org/rfc/rfc9135.txt (section 5.3)

## Access and rules

- **One slip**: the only www.cisco.com WebFetch of this chapter (`evpn-features.html`) went out in the same message as a local shell command that read the saved RFC texts. No `curl` on that site.
- The page was read as an extract (first 100,000 characters). Its title was put together from the book and chapter titles. RFC 7432, 8214, 8317, 9135 and 9136 were downloaded from www.rfc-editor.org into the private scratch folder.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
