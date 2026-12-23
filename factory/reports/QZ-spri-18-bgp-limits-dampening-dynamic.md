# QZ-spri-18-bgp-limits-dampening-dynamic — end-of-chapter quiz, SPRI, chapter 18

Date: 2026-12-23. 10 questions in `content/spri/quizzes/18-bgp-limits-dampening-dynamic.yaml`: 1.5.6 (4), 1.5.7 (3), 1.5.8 (3). Types: 7 single, 2 multi, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 18-bgp-limits-dampening-dynamic` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, b, a, d, d, b, a. The right answer is the longest option in 1 of 7.
- Recomputed: position 5 (1,000, then 1,500, then 1,750); position 6 (4,000 at 10:00, 2,000 at 10:20 before the flap, 3,000 after it, 1,500 at 10:40, 750 at 11:00, reuse limit reached near 10:52).

## Pages read

- IOS XE: maximum prefix, internal BGP features (dampening), dynamic neighbors. IOS XR (Cisco 8000 BGP guide): maximum prefix and discard extra paths, route dampening, dynamic neighbors.

## Doubts

- All the dampening values that decide are in the stems of positions 5 and 6. Position 10 says "default values", which don't decide: the reset adds no penalty.
- Position 10: the session reset without penalty is read on the IOS XE page. That the new session starts its count from what the neighbor sends is ordinary BGP behavior (routes are removed with the session); no Cisco sentence was looked for.
- Position 3: the counter line follows the format of the guide, with other values. That the limit concerns the whole router comes from the page (`bgp listen limit`, default of 100 for the router).
- Position 9: the IOS XR page doesn't describe who opens the session; the chapter does. The answer rests on the source address, which is outside the range.
- The configurations and outputs are composed, not captured.
- Not tested, as asked: the count before or after the inbound policy, the clear command of dampening, the unit of `restart` on IOS XR.

## Chapter to complete / correct

- Nothing wrong. Already reported by Q-spri-1c: the `drop`, `pass` and last `set dampening` rules, and the origin of the ceiling formula.
- Optional additions to `18-bgp-limits-dampening-dynamic`, section `maximum-prefix`, after "The price of discarding": on IOS XR, a lower limit deletes prefixes at once (position 4), and removing the option sends a route refresh, or resets the session if the neighbor doesn't support it. Source: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-prefix-management-and-session-parameters/bgp-maximum-prefix-and-discard-extra-paths.html

## Access and rules

- Every www.cisco.com WebFetch of this quiz was alone in its message. (Three slips happened while chapters 16 and 17 were being written: see their reports.)
- No refusal. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
