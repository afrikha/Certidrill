# QZ-wlsd-29-mesh-ethernet-bridging (2026-12-23)

`content/wlsd/quizzes/29-mesh-ethernet-bridging.yaml`: 10 questions, 0 problem, 0 warning. 2.6.1: 6; 2.6.2: 4. Types: single 6, multi 3, dragdrop 1. The correct option is the longest in 1 of the 6 `single`. Positions of the singles: c, a, d, b, b, d.

## Sources read (WebFetch, extracts)

- 9800 guide 17.18, Mesh Access Points (three overlapping parts, up to character 220,000 of 220,764).
- 9800 best practices, from character 225,000. The extract didn't give the page title; the title is the one used in the bank.
- Meraki Mesh Deployment Guide.

## Calculations

- 08: 400 / 2 / 2 = 100 Mbps for 150; one hop = 200 Mbps.
- 10: 24 x 5 = 120, 24 x 4 = 96, 24 x 3 = 72 Mbps for 80.
- 05: 31 - 4 = 27 seconds of scan.

## Doubts

- 08: loss of half per hop is Meraki's rule. The stem names it and says that it counts from the first hop.
- 09: "the traffic of a locally switched WLAN enters the wired network at the switch port of the root" is taught by the chapter (taken from WLCOR 31 and 44). The extracts read today confirm only the native VLAN in the flex profile.
- 10: the page says that the wired and wireless backhaul links are trunks with all VLANs allowed; the stem repeats it for the radio links.
- 06: the lower rate of a 20 MHz channel is general 802.11 knowledge, not a sentence of the mesh chapter.

## Neighbors

`29-10` and `wlsd-2e-camera-lost-after-failover` both use a backup path; here the cause is the trunk of the second root and the capacity, there the bridging of the second parent. `29-09` and WLCOR `4c-flexbridge-*` share the mode.

## Access and rules

Every www.cisco.com WebFetch was alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent, no page saved.

## Chapter to complete / correct

- 29-mesh-ethernet-bridging: nothing false found.
- Optional precision, section `backhaul`: "Changing this setting restarts the mesh access points." The guide makes an exception for the subordinate access point and its children in a daisy chain. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_mesh_ewlc.html
