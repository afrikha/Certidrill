# QZ-spcor-25-bgp-sessions-address-families — end-of-chapter quiz, SPCOR, chapter 25

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/25-bgp-sessions-address-families.yaml`: 2.4.1 six, 2.4.3 four. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 25-bgp-sessions-address-families` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, c, b, d, a. The right answer is never strictly the longest option (position 3: four numbers of two digits).

## Figures recomputed

- Position 3: 12 x 2 + 1 = 25 sessions; one reflector plus one session = 13; full mesh 12 x 11 / 2 = 66.
- Position 9: each service was followed on the two sessions that it crosses. Missing: EVPN on PE1, VPNv6 on PE2, VPNv4 on RR1 for PE3, and nothing else.
- Position 10: PE1 → RR1 (client) → RR2 (nonclient), with the common cluster ID in the list.

## Pages read

- www.cisco.com, with WebFetch (extracts): ASR 9000 26.x "Implementing BGP" (first 100,000 characters), Cisco 8000 pages on route reflectors and on address families, IOS BGP command reference A to B (one part).
- RFC 4456 (sections 6 to 8), RFC 4271, RFC 4760.

## Doubts

- Position 5: the extract says that an `af-group` groups the commands of one address family. That a neighbor group can hold both kinds of settings comes from the chapter and from "Neighbor groups can include session groups and address family groups".
- Position 8: the `!` after the number of prefixes was read in the chapter. The extract of the guide confirms the text "eBGP neighbor with no inbound or outbound policy; defaults to 'drop'".
- Position 10: the refusal comes from RFC 4456, section 8 ("SHOULD be ignored"). IOS XR has an option that accepts equal cluster IDs (`cluster-id allow-equal`, Cisco 8000 page), so the stem says that the default loop prevention is used.
- The title of the IOS BGP command page wasn't in the extract: it is the one of the mock-exam questions.

## Chapter to complete / correct

No sentence found wrong. Optional addition to `25-bgp-sessions-address-families`, section `reflector`, after "The reflector adds an originator ID and a cluster list, which stop loops": "A reflector ignores a route whose cluster list contains its own cluster ID. By default, this ID is the router ID of the reflector; two reflectors that share one ID therefore refuse each other's reflected routes." Sources: https://www.rfc-editor.org/rfc/rfc4456.txt (sections 7 and 8) and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-a1.html

## Access and rules

No refusal, no instruction addressed to an AI noticed. Each www.cisco.com WebFetch of this chapter was alone in its message. No git command, no sub-agent, no page saved in the repository.
