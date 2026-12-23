# QZ-dcid-33-fibre-channel-ports-isl: quiz report (2026-12-23)

`content/dcid/quizzes/33-fibre-channel-ports-isl.yaml`: 10 questions (3.3.1 = 4, 3.3.2 = 6). Types: single 7, multi 2, dragdrop 1. The right answer is the longest option in 0 of 7 `single` questions. Check: 0 problem, 0 warning.

## Sources read on 2026-12-23

- www.cisco.com with WebFetch, each page alone in its message except one, see Access (extracts, not the full text): MDS 9.x port channels, NPV, interfaces (characters 0 to 100,000), trunking, FSPF.
- SAN design paper (2017, PDF): WebFetch returned it unreadable. The text was extracted from the copy that WebFetch stored outside the repository.

## Doubts

- `33-03`: the number of new connections is geometry. The paper names the full mesh and the core-edge topology without this count.
- `33-06`: a port in auto mode can become an ISL (documented). "Free cable in a rack" as the way in is an invented scenario.
- `33-07`: the loss of the only core and the move to fabric B follow from the topology in the stem, not from a sentence of a guide.
- `33-08`: the guide says that the loss of a member doesn't change the route. That the loss of a whole port channel does change it is the consequence. Nominal speeds; the limit of 16 members is in the stem.
- The default mode of a port channel (doubt 12 of C-dcid-6) isn't used.

## Overlap

Neighbours in the mock exam: `33-08` and `dcid-3b-isl-compare-five-designs` (here, four line cards and the limit of 16 members decide); `33-04` and `dcid-3b-pt-domain-id-budget` (a count here, a minimum there); `33-10` and `dcid-3b-pt-local-backup-traffic` (three requirements combined here); `33-09` and `dcid-3b-isl-limit-vsan-reach` (reading of two trunks here).

## Chapter to complete / correct

- `33-fibre-channel-ports-isl`, section `vsan-trunking`, sentence "The allowed VSAN list decides what crosses an ISL: keep it to the VSANs that the other switch needs.": add that only the VSANs that are active and allowed at both ends cross the trunk (tested by `33-09`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_trunking.html
- `33`, section `port-types`, table row "**TE**": add that an ISL becomes TE only if trunk mode is on at one end, and on or auto at the other. If one end is off, or both are auto, it stays an E port with one VSAN (tested by `33-06`). Same source.
- `33`, section `edge-switch-npv`, sentence "The weak point of NPV is the individual uplink, because each server is assigned to one NP link.": add that a new uplink doesn't relieve the others, because hosts that are already logged in aren't moved automatically. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_npv.html

No wrong sentence found in the chapter.

## Access

- **One slip**: the WebFetch of the MDS 9.x FSPF page went out in the same message as a local command (reading of repository files), against the rule. No effect on the facts.
- No refusal, no instruction addressed to an AI, no git command, no sub-agent.
