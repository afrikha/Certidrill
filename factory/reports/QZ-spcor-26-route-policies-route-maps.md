# QZ-spcor-26-route-policies-route-maps — end-of-chapter quiz, SPCOR, chapter 26

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/26-route-policies-route-maps.yaml`: 2.5.1 six, 2.5.2 four. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 26-route-policies-route-maps` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, d, c, b, d, b. The right answer is never strictly the longest option (tie in position 1).

## Policies followed by hand

- Position 6: 203.0.113.0/24 → 200; 203.0.113.64/26 → dropped by NO-LONG; 198.51.100.0/24 → 200, then 80; 192.0.2.0/24 → 80, although it isn't in the set; 10.30.0.0/16 → default drop; 203.0.113.0/25 → dropped by NO-LONG.
- Position 7: 20, 10, 30, implicit deny, 10.
- Position 10: 150 and 64496:500, then the `elseif` on the original community gives 200 and `done`; MED unchanged.

## Pages read

- www.cisco.com, with WebFetch (extracts): ASR 9000 26.x "Implementing Routing Policy" (first 100,000 characters), tech note 49111 (route maps and redistribution), IOS XE 17.x "Configuring IP Routing Protocol-Independent Features" (first 100,000 characters).

## Doubts

- Position 4 uses an access list, because note 49111 describes the `deny` line for access lists only. The chapter gives the same rule for a prefix list; no page read today states it for prefix lists.
- Position 7: note 49111 describes the rules of route maps for redistribution. Their use on a BGP neighbor (first match, implicit deny) comes from the chapter.
- Position 3: that `set metric` is the MED for a BGP neighbor comes from the chapter; the extracts show only the two commands.
- Position 10: no well-known community is used, because `set community` without `additive` keeps them on IOS XR (note of the pipeline).

## Chapter to complete / correct

- `26-route-policies-route-maps`, section `compared`, sentence "After a change of policy for a BGP neighbor, IOS XR evaluates the routes again by itself.": already reported by Q-spcor-2d (route refresh or soft reconfiguration needed). No question rests on it. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html
- No other sentence found wrong.

## Access and rules

No refusal, no instruction addressed to an AI noticed. Each www.cisco.com WebFetch of this chapter was alone in its message. No git command, no sub-agent, no page saved in the repository.
