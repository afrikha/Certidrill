# QZ-spri-45-ti-lfa-ldp-migration — end-of-chapter quiz, SPRI, chapter 45

Date: 2026-12-23. 10 questions in `content/spri/quizzes/45-ti-lfa-ldp-migration.yaml`: 4.2.3 (6), 4.2.4 (4). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 45-ti-lfa-ldp-migration` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, d, b, c, d, c. The right answer is the only longest option in none of them.

## Pages read

- IOS XR segment routing guide 26.x: TI-LFA, mapping server, microloop avoidance. IOS XE segment routing guide: OSPFv2 link protection with TI-LFA.
- RFC 9855 (sections 3 to 7) and RFC 8661 (sections 2 to 4), read as text.

## Calculations

- Position 10: P3 to PE6 costs 40 through R1 and 80 through P4; P3 to P4 costs 40 through R1, P1 and P5, and 60 on the direct link. PE6 is behind P5, so P4 isn't the penultimate router (RFC 9855, section 7.1, item 1, doesn't apply).
- Position 7: four sets of P-space and Q-space, given in the exhibit, applied to RFC 9855, sections 5.1 to 5.3. The stem says that S leaves out the node SID of its direct neighbor.

## Doubts

- The exhibits are tables of facts or configurations, not captured outputs.
- Position 9: the client function that is disabled is the only cause compatible with the stem (mappings in the database, segment routing enabled, one level). No Cisco page shows the resulting output.
- Position 6: the protection of LDP traffic by TI-LFA is stated by the IOS XE OSPF page only, so the stem names IOS XE and OSPF.
- Not tested: the priority value of the tiebreakers (the IOS XR page still contradicts itself between IS-IS and OSPF), the 50 ms figure.

## Chapter to complete / correct

- Nothing wrong found in `45-ti-lfa-ldp-migration`.
- Optional addition, section `ti-lfa-configuration`, after "Microloop avoidance is a separate function, which completes TI-LFA.": on IOS XR, the command is `microloop avoidance segment-routing`, under the address family in IS-IS or under the OSPF process. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-microloop-avoidance.html
- Optional addition, section `mapping-server`: each IS-IS instance needs its own mapping server. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-mapping-server.html

## Access and rules

- Every www.cisco.com WebFetch was alone in its message. No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
