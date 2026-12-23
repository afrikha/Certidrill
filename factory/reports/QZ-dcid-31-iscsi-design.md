# QZ-dcid-31-iscsi-design: quiz of chapter 31 (2026-12-23)

`content/dcid/quizzes/31-iscsi-design.yaml`: 10 questions, English only, draft. `npx tsx factory/check-quiz.ts dcid 31-iscsi-design`: 0 problem, 0 warning.

- Objective: 3.1.1 for all.
- Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Right answers of the single: a 2, b 1, c 2, d 2. The right answer is never the longest option alone.
- Calculations redone: 06 (180 Gbps against 200 or 100), 07 (236 / 2 = 118 against 200 / 1.6 = 125), 08 (/25 = 126 addresses for 122; 100 against 180 Gbps), 10 (60, 70, 80, 90 %).

## Sources read today

FlashStack X-Series design guide (whole, two parts); RFC 7143 (portal definition, MaxConnections).

## Doubts

- No question compares a port channel with multipathing, uses port binding, or gives a recommended number of sessions (points not settled in the pipeline notes and in C-dcid-6).
- 04: the guide asks for jumbo frames at all levels. The choice of 1,500 when one hop can't change follows from the rule of the chapter and the figures of the stem, not from a sentence of the guide.
- 05: the guide recommends few hops and no routing. The sessions through the gateway are the situation of the stem.
- 09: the guide connects each controller to both fabrics. The loss of a switch is counted from the exhibit.
- 03, 06, 08: neighbours of `dcid-3a-isc-controller-port-plan` and `dcid-3a-isc-mu-three-corrections`. The decisions differ: pair of failures, bandwidth after a loss, one failed requirement for each proposal.
- Invented and given: numbers of hosts, bandwidths, reserved addresses, the limit of the old switch.

## Chapter to complete / correct

1. **31-iscsi-design**, section `path-model`, table row "**Portal** | An IP address and a TCP port of the target.": correct. Add that a portal of an initiator is identified by its IP address only. https://www.rfc-editor.org/rfc/rfc7143.html
2. **31-iscsi-design**, section `switch-side`, paragraph "**vPC pair.**": add the crossed cabling of the array ports, tested by 09: each switch gets a port of each controller and a port in each VLAN. The guide only says that each controller should be connected to both storage fabrics. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_vsi_xseries_70u2_design.html
3. **31-iscsi-design**, section `vlans-subnets`, paragraph "**No routing.**": add the visible effect, tested by 05: with routing between the two VLANs, an interface can also open sessions to the portals of the other fabric. Same page.

## Access

**One slip**: the WebFetch of the second part of the FlashStack X-Series guide went out in the same message as a local `curl` of RFC 7143. The first part was fetched alone. No effect on the facts, and no curl on `www.cisco.com`. No refusal, no instruction addressed to an AI, no git command, nothing downloaded into the repository.
