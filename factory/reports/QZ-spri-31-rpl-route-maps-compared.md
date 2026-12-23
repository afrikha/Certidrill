# QZ-spri-31-rpl-route-maps-compared — end-of-chapter quiz, SPRI, chapter 31

Date: 2026-12-23. 10 questions in `content/spri/quizzes/31-rpl-route-maps-compared.yaml`, all on 3.1.1. Types: 7 single, 2 multi, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 31-rpl-route-maps-compared` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, c, a, d, b, c, b. The right answer is the longest option in 1 of 7.

## Worked out by hand

- Position 6: with `continue 30`, a route in VIP and LONG jumps over `deny 20`. The page on `continue` describes this case.
- Position 7: `deny 15` comes before entry 20. A `drop` after `endif` gives the same result, because the policy goes on and `drop` refuses the route even after a `set`.
- Position 9: A refused twice (22 is between 16 and 24), B 200 against 80, C refused against accepted, D 80 twice (25 is more than 24).
- Position 10: 10.70.0.0/16 is inside 10.64.0.0/10 (second byte 64 to 127).

## Pages read

- IOS XR: ASR 9000 routing guide 26.x, "Implementing Routing Policy" (first 100,000 characters); RPL command reference of the Cisco 8000 (characters 0 to 195,432, in two parts).
- IOS XE: "BGP Route-Map Continue"; best practices for route maps (sequence numbers).
- WebFetch returns extracts, not the whole pages.

## Doubts

- No command was run on a router: the results are worked out from the documented rules.
- "A route map has no `or` between two types of conditions" (position 5) follows from the documented structure of the entries. No page read says it in these words.
- That the `deny` line of a prefix list means "no match" for the entry (position 10) comes from chapter 31. The best practices page, as extracted, doesn't cover it.
- `prepend as-path 64500 3`: the command reference shows the form `prepend as-path 73 5`. The meaning of the second number is that of chapter 31.

## Chapter to complete / correct

None found to be wrong. Optional, section `translation-traps`, point 4: the page on `continue` says that a route that matched a `permit` entry with `continue` is not processed by the implicit deny, and that `continue` can jump over a `deny` entry. A series of separate `if` blocks doesn't translate this last case: the jumped entry must become an `elseif`. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-route-map-continue.html

## Access and rules

- All the www.cisco.com fetches of this chapter were alone in their message. (The two slips of this group are in the reports of chapters 22 and 24.)
- No refusal, no instruction addressed to an AI noticed. No `curl` on www.cisco.com, no git command, no sub-agent, no page saved in the repository.
