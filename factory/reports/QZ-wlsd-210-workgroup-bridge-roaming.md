# QZ-wlsd-210-workgroup-bridge-roaming (2026-12-23)

`content/wlsd/quizzes/210-workgroup-bridge-roaming.yaml`: 10 questions on 2.6.3, 0 problem, 0 warning. Types: single 7, ordering 1, dragdrop 1, multi 1. The correct option is never the only longest one, except for equal lengths in 08 and 10. Positions of the singles: b, d, c, a, d, c, c.

## Sources read (WebFetch, extracts)

- 9800 guide 17.18, Workgroup Bridges: single connection, 20 clients, universal mode, one VLAN per MAC address, power injector and PoE+ hub, inherited policy, Aironet IE.
- IW9167E guide 17.18, Workgroup Bridges, characters 0 to 100,000 of 204,996: triggers, scan list, 802.11v, adaptive 802.11r, second radio, address on the anchor and on the foreign controller.

## Calculations

- 08: 12 / 3 = 4 s, 3 + 0.5 = 3.5 s; 6 / 0.3 = 20 s, 8 + 0.5 = 8.5 s; 8 + 0.5 s is over 4 s for the carts; 3 s is under the 5 s of an obstacle.

## Doubts

- 08: comparing the period with speed and overlap is arithmetic on the values of the stem, not a quoted rule (doubt 11 of C-wlsd-5).
- 10: the interruption times are invented measures given in the exhibit. The answer doesn't rest on the times of the guide.
- 05, 07, 09, 10: facts of the IW9167E guide, so the stem names this model (09 and 10: adaptive 802.11r).
- 06: the order follows from the definition of the triggers and of the scan; no page prints it as a numbered list.
- No question on WPA2-Enterprise and the uplink WLAN (scope unclear), on the beacon default, or on default values.

## Neighbors

`210-09` and `wlsd-2e-machines-ssid-refused` share adaptive 802.11r; here the fault appears on the second controller only, with the VLAN support. `210-08` and `wlsd-2e-tram-threshold-and-period` share the period; here two machines need two values.

## Access and rules

Every www.cisco.com WebFetch was alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent, no page saved.

## Chapter to complete / correct

- None. The two additions listed in Q-wlsd-2e (BPDU, Layer 2 NAT) are still missing from the chapter; no question of this quiz needs them.
