# QZ-spri-15-bgp-route-advertisement — end-of-chapter quiz, SPRI, chapter 15

Date: 2026-12-23. 10 questions in `content/spri/quizzes/15-bgp-route-advertisement.yaml`, all on 1.5.1. Types: 7 single, 1 multi, 1 ordering, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 15-bgp-route-advertisement` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, c, a, d, c, b. The right answer is the longest option in none of them.

## Pages read

- IOS XR: BGP guide 26.x (characters 0 to 300,000: eBGP policy, distances 20, 200, 200); routing policy guide 26.x (prefix-set lengths, default drop, inline sets); ASR 9000 BGP command reference (`aggregate-address`, `allowas-in`, `bgp enforce-first-as disable`, automatic soft reset); Cisco 8000 page on routing policy enforcement; NCS 540 BGP guide 7.8.x (`soft-reconfiguration inbound always`, `next-hop-self`, `summary-only`, iBGP routes into an IGP).
- RFC 4271 and RFC 8212, downloaded from rfc-editor.org.

## Doubts

- Position 5: the meaning of `!` in `show bgp summary` comes from the chapter. The enforcement page read today doesn't mention it. The answer also follows from the stem (no filter was translated).
- Position 3: the spelling of `show bgp advertised neighbor ... summary` comes from the chapter, whose author read it in an old reference (release 3.9). The stem gives the result of each command, so the spelling decides nothing.
- Position 4: the Cisco page also asks for `clear route *` after `bgp redistribute-internal`. The question asks only which line is missing.
- Title of the NCS 540 page: the extract gave the title of the guide only; the chapter name was added from the search result. To check.
- Exhibits are composed, not captured.

## Chapter to complete / correct

- Nothing wrong.
- Optional addition to `15-bgp-route-advertisement`, section `origin`, after "The command `bgp redistribute-internal` permits it, at the risk of a loop.": `clear route *` is needed to reinstall the BGP routes. Source: https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/routing/78x/b-bgp-cg-78x-ncs540/bgp-overview.html

## Access and rules

- Every www.cisco.com WebFetch of this quiz was alone in its message. (Two slips happened while chapter 11 was being written: see its report.)
- No refusal. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
