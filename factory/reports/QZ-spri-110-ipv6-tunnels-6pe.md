# QZ-spri-110-ipv6-tunnels-6pe — end-of-chapter quiz, SPRI, chapter 110

Date: 2026-12-23. 10 questions in `content/spri/quizzes/110-ipv6-tunnels-6pe.yaml`: 1.6.1 (3), 1.6.2 (2), 1.6.3 (5). Types: 7 single, 2 multi, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 110-ipv6-tunnels-6pe` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, a, c, d, c, a, c. The right answer is the longest option in 2 of 7 (one of them a tie).
- Recomputed: c633:640c = 198.51.100.12 (position 3); c058:6301 = 192.88.99.1 (position 8); hop limit 64 - 2 = 62 and 1,500 - 20 = 1,480 (position 7); 1,508 and 1,504 bytes with two labels and one label (position 10).

## Pages read

- IOS XE: manually configured tunnels, 6to4 tunnels, 6PE (MPLS guide 17.x, 2022). IOS XR: 6PE chapter of the L3VPN guide, release 7.11. All as extracts by WebFetch.
- RFC 4213 (sections 3.2 and 3.3), RFC 4798 (the part on the two labels) and RFC 7526 (section 4), read as text. RFC 3056 is cited for the prefix format; its text was downloaded, not reread.

## Doubts

- Tunnels: IOS XE only, because no IOS XR page was found.
- Position 5: the label value 2 and the common label are in the stem, and the question doesn't ask what IOS XR assigns.
- Position 8: the relay in the default route (`2002:C058:6301::`) is the anycast address written as a 6to4 prefix. The Cisco page read doesn't show this line; the decoding is arithmetic, and the removal of the route to 192.88.99.0/24 is in the stem.
- Position 10: the definition of the MPLS MTU used is in the stem, so the answer depends on no command and no default value. The calculation is for one direction only; in the other one, P2 - PE2 would carry two labels.
- The configurations are composed, not captured.

## Chapter to complete / correct

- Nothing wrong.
- Optional addition to `110-ipv6-tunnels-6pe`, section `6to4-outdated`, after the table of the relays: the anycast relay appears in a configuration as the next hop `2002:c058:6301::`, which is 192.88.99.1 (position 8). Source for the address: https://www.rfc-editor.org/rfc/rfc7526.txt
- Optional addition to section `6pe-forwarding-faults`, row "Large packets lost": after penultimate hop popping, one label remains, so the last link needs 4 bytes more, not 8 (position 10). Source for the two labels and the popping: https://www.rfc-editor.org/rfc/rfc4798.txt

## Access and rules

- Every www.cisco.com WebFetch of this quiz was alone in its message. (Three slips happened while chapters 16 and 17 were being written: see their reports.)
- No refusal. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
