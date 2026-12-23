# QZ-wlsd-27-location-design-spaces — quiz of chapter 27 (2026-12-23)

File: `content/wlsd/quizzes/27-location-design-spaces.yaml`. `check-quiz.ts`: 0 problem, 0 warning.

- 10 questions, all on 2.4.3: single 7, multi 2, dragdrop 1. Difficulty 1, 1, 2, 2, 2, 3 × 5.
- Right answers of `single`: a 1, b 3, c 2, d 1. The right answer is the longest option in 1 of 7.
- Arithmetic redone: access points left in each room without AP1, AP2, AP4 or AP5; UWB density (19.4, so 20); correction of 5 dB on the four plans.

## Sources read

- WebFetch (extracts): AnyLocate chapter of the 17.18 guide; Cisco Spaces, Access Point Auto Location; Cisco Spaces, connection of the controllers (first 100,000 characters); Catalyst Center 2.3.7 maps (first 100,000 characters).
- Meraki location guide: plain `curl`, HTTP 200, whole text.

## Doubts

- `wlsd-qz-27-04`: Cisco's page says to avoid a straight line in long and narrow areas. The reason (left and right look the same) comes from the chapter.
- `wlsd-qz-27-06`: the levels and the symptoms are invented; each one follows a rule of the chapter. No Cisco page gives this table.
- `wlsd-qz-27-08`: the second instance of the connector isn't in the part of the page read today; WLSI chapter 54 covers it with its own sources.
- `wlsd-qz-27-09`: the exhibit says which models have a UWB radio, so no knowledge of the list is needed.

## Neighbors to compare

- `wlsd-qz-27-01` with the third signal in `wlsd-1b-dd-area-deciding-measure`: same idea, here as a choice of map. A first draft on the perimeter repeated `wlsd-qz-12-02` and was replaced.
- `wlsd-qz-27-10` with `wlsd-1b-loc-voice-floor-plans`: here the correction of the adapter and the utilization decide too.
- `wlsd-qz-27-09` with `wlsd-2d-loc-uwb-density-of-a-floor`: here the existing models decide.
- `wlsd-qz-27-02` with `wlsd-1b-tags-report-every-hour`: here a device that is silent, there an interval.
- `wlsd-qz-27-05` with `wlsd-2d-loc-site-tag-against-calls`: here the conditions of the function, there the conflict with roaming.

## Chapter to complete / correct

- **27-location-design-spaces**, section `placement`, line "Some in the **center** | They separate places that are equally far from the others": the extract of the Catalyst Center maps page was unclear on this point (WebFetch presented the center as advised against, then quoted "APs placed in the center of these coverage areas provide good data on devices"). The quotation agrees with the chapter. Reread the sentence on the page. Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/m_work-with-wireless-2d-and-3d-maps.html
- Optional, same chapter, automatic placement: the page limits the function to certain models (9130, 9136, 9164, 9166 in the extract) and to IOS XE 17.12.1 at least. Source: https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m-device-placement.html

## Access and rules

- Every www.cisco.com WebFetch of this chapter was alone in its message. No refusal, no instruction addressed to an AI in what was read. No git command, no sub-agent, no page saved in the repository.
