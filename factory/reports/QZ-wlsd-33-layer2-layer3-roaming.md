# QZ-wlsd-33-layer2-layer3-roaming — quiz report (2026-12-23)

`content/wlsd/quizzes/33-layer2-layer3-roaming.yaml`: 10 questions, objective 3.2.1. Types: single 6, multi 2, dragdrop 1, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 33-layer2-layer3-roaming` → 0 problem, 0 warning. The right answer is never strictly the longest option of a `single` question. All calculations redone.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts, often paraphrased: check the wording before quoting.

- Mobility chapter, 17.18: entry moved or copied, address kept, WLAN profile, policy profile names and VLANs, FlexConnect local switching.
- Best practices guide (characters 0 to 300,000 of 324,861): "only the VLAN matters", one controller for one RF space, full authentication and DHCP between two policy profiles.
- Client Roaming Across Policy Profile and Static IP Client Mobility, 17.18.

## Calculations

- `08`: 1,000 x 0.6 = 600; 140 x 0.5 = 70; 600 - 250 - 70 = 280 Mb/s; 280 / 0.5 = 560.
- `10`: 500 x 1.2 = 600; 300 x 1 = 300; 900 x 0.8 = 720; 180 + 210 = 390; 300 + 280 = 580; 320 + 260 = 580.

## Doubts

- `04` and `07` (site 2): the guide says that roaming isn't supported with a WLAN profile mismatch. "New client, new address" is the reading of the chapter, so the result is given in the stem of `04`.
- `09` (option a) and `10` (item `clash`): the loss of traffic with one VLAN number on two subnets is a consequence drawn by the chapter (doubt of C-wlsd-6). It appears only as a wrong option, which the stated requirements also exclude.
- `08` and `10`: sums on the documented path, not sentences of Cisco. Every load is in the exhibit.
- `09`: that the client passes through the firewall of the first building follows from the documented exit at the anchor.

## Neighbors in the bank

- `03` / `3b-branch-floors-two-profiles`, `3b-subnet-of-the-entrance-floor` (there, roaming across profiles is allowed; here, the default behavior).
- `05` / `3b-scales-with-typed-address`, `3b-wlans-open-to-static-clients` (there, how to make the function work; here, refuse it).
- `07` (site 4) / `3b-acceptance-walk-foreign-role`; `08` / `3c-link-load-in-one-direction` (here, the number of clients is the unknown).
- `10` / `3a-grp-dd-relation-for-each-pair`, `3c-move-the-busy-border`; `09` / `3a-role-two-wishes-that-conflict` (guests on an anchor there).

## Chapter to complete / correct

- No error found. The two additions to section `what-breaks-it` asked for by Q-wlsd-3b (FlexConnect not supported by VLAN persistence, other attributes of the new profile applied) are confirmed by https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_client_roaming_policy_profile.html

## Access and rules

Every www.cisco.com WebFetch was alone in its message. No refusal. No instruction addressed to an AI seen. No git command, no sub-agent.
