# QZ-wlcor-15-antennas — quiz report (2026-12-23)

`content/wlcor/quizzes/15-antennas.yaml`: 10 questions, objective 1.4.1. Types: 6 single, 1 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The correct answer is the longest option in 2 of the 6 `single` questions; positions b, d, a, c, c, b. EIRP, footprints and gains behind the antenna recomputed with a script (06, 07, 10); 09 by hand.

## Sources

- www.cisco.com with WebFetch (extracts): antennas reference guide (characters 0 to 100,000), omni vs directional note (82068), 9120 deployment guide, mesh guide 8.0 network components (principles only); RF guide and RF Power Values, read for the earlier chapters.
- Meraki antenna FAQ with curl; ITU-R P.1238-13 (PDF), section on polarization.

## Doubts

1. 04: ITU-R P.1238 says that reflection and diffraction create cross-polarized components, and the Meraki FAQ that matching matters more outdoors. That the phone's angle therefore matters little indoors is the teaching of the chapter.
2. 03: "none of these ports should be left unconnected" is written by Meraki for its access points with four dual-band ports. The loss for MIMO and MRC is the teaching of the chapter.
3. 05: the depth of 150 m and the 6 km are examples. The FAQ says that a sector antenna is more focused than a patch and reaches farther.
4. 07: footprint formula in the exhibit, plain geometry. 09 and 10: the front-to-back ratio is a subtraction (general knowledge, doubt 14 of C-wlcor-2). All antenna values are invented, and 09 gives 0 dBd = 2.14 dBi.
5. 08, target 3: 6 dB for 25 m of cable is an example.
6. Nothing rests on the wrong beamwidth line of the chapter (below).

## Access

No refusal, no instruction addressed to an AI, no git, no sub-agent. The www.cisco.com fetches made for this chapter were each alone in their message.

## Chapter to complete / correct

- **Section `beamwidth-patterns`**, table line "Dual-band omnidirectional, in 5 GHz | 7 dBi | 360 degrees | 30 degrees": confirms the point of Q-wlcor-1d. For AIR-ANT2547V-N, the antennas guide gives a vertical beamwidth of 30 degrees in 2.4 GHz (4 dBi) and **14 degrees in 5 GHz** (7 dBi). The old mesh guide 8.0 shows one value, 360/30 degrees, which probably explains the error. Source: https://www.cisco.com/c/en/us/products/collateral/wireless/aironet-antennas-accessories/product_data_sheet09186a008008883b.html
- **Section `choose-mount`**, "On a wall, its pattern turns by 90 degrees": correct for Cisco's 9120 guide; Meraki accepts wall mounting for its indoor access points and calls it common. One sentence could say so. Source: https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas
