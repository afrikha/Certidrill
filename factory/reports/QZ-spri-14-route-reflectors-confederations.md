# QZ-spri-14-route-reflectors-confederations — end-of-chapter quiz, SPRI, chapter 14

Date: 2026-12-23. 10 questions in `content/spri/quizzes/14-route-reflectors-confederations.yaml`: 1.4.1 (2), 1.4.2 (2), 1.5.2 (3), 1.5.3 (3). Types: 8 single, 1 multi, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 14-route-reflectors-confederations` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, b, d, a, d, b, a, d. The right answer is the longest option in none of them.

## Pages read

- IOS XR BGP guide 26.x, characters 0 to 200,000 (reflectors, clients and nonclients, cluster ID, originator ID, attributes that a confederation preserves).
- Select BGP Best-path Algorithm: confederation segments not counted, no distinction between confed-external and confed-internal, `bgp bestpath med confed` for paths with confederation segments only.
- RFC 4456 (sections 6, 7 and 8) and RFC 5065 (sections 4.1 and 5.3), read as text.

## Doubts

- Position 6: RFC 4456 says that the migration can be gradual, because ordinary routers coexist with reflectors. It gives no numbered procedure. The stem states the two requirements that fix the order.
- Position 7: a first version (a PE that hides its own eBGP path behind the reflected one) had the same decision as `spri-1b-xr-ebgp-path-hidden` and was replaced.
- Positions 8 and 10: the exhibits are tables of attributes, not outputs. The outputs of positions 4 and 7 are composed on the format of the chapter, not captured.
- Not tested, as asked: a missing route policy between members of a confederation, and `Not advertised to any peer` as the only evidence.

## Chapter to complete / correct

- Nothing wrong.
- Optional addition to `14-route-reflectors-confederations`, section `confederations`, after "a path learned from another member is **internal**": Cisco makes no distinction between confed-external and confed-internal, so the IGP metric is the next step (position 10). Source: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html

## Access and rules

- Every www.cisco.com WebFetch of this quiz was alone in its message. (Two slips happened while chapter 11 was being written: see its report.)
- No refusal. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
