# Q-wlsi-5b — questions, WLSI domain `advlocation`, objectives 5.3.1, 5.4.1, 5.5.1 (English only)

Date: 2026-12-23. **31 questions** in `content/wlsi/questions/advlocation/`, prefix `wlsi-5b-`: 5.3.1 10, 5.4.1 10, 5.5.1 11. Types: single 23, multi 5, dragdrop 2, ordering 1. Difficulty: 8 easy, 15 medium, 8 hard. Exhibits: 14.

Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-5b-` → 31 files, 0 problem(s).

Right answers of the `single` questions: a 5, b 7, c 6, d 5. The right answer is the longest option in 3 of the 16 `single` questions whose options aren't fixed values or names.

## Sources read (2026-12-23)

www.cisco.com was read with WebFetch, which returns extracts and paraphrases, not the full text.

- Cisco Spaces: Detect and Locate guide: Location Accuracy, Configure Cisco FastLocate, Device Tracking (`m_devicetracking.html`), How to Track Devices (`device-tracking.html`)
- CMX 11.1.1 guide: Detect and Locate service, System Settings; CMX 11.1.0 command reference, High Availability; note 213664 (CMX 10.6); note 214729 (not cited)
- 9800 guide 17.18: NMSP, Cisco Hyperlocation, Advanced WIPS
- Catalyst Center 2.3.7 guide, 2D and 3D floor maps (first 100,000 of 173,087 characters)
- Connector 3 guide: High Availability (twice), Troubleshooting Scenarios (not cited); Connector 3 command reference, High Availability
- Rogue Management and aWIPS guide 3.3.x: About aWIPS, Basic setup workflow, Create, Edit, About profiles, Enable or disable, Monitor the dashboard, Download forensic capture
- RFC 9568 (not cited)

## Doubts avoided

- Accuracy figures: no question asks for one. `areas-that-meet-the-target` gives its own target in the stem.
- Both connectors `ACTIVE`: no Cisco page describes this symptom. `rules-between-two-connectors` tests the documented firewall requirements instead.
- No question on a custom join profile and forensic capture, on the AP modes that detect, on the port numbers of the cross data center link, or on failover durations.
- `relative discard RSSI time`: the example of the guide is hard to read (3 minutes; samples at 10, 12 and 15 minutes). The question uses the definition only.

## Points to check in the correction pass

1. `cmx-failover-no-positions`: note 213664 says in its architecture part that NMSP goes to the virtual address, and later that the controllers have an NMSP tunnel only to the physical address of the active CMX. The question follows the second, more precise sentence. The note also says that a controller reachable from the primary must be reachable from the secondary, which gives the same answer.
2. `fastlocate-ap-clock`: the exhibit is a selection of the fields of `show ap ntp status`, not its exact layout. The meaning of `AuthFail` (authentication mismatch) comes from the extract of the 17.18 chapter.
3. `order-replace-cmx-primary`: the guide also starts with a backup, and installs certificates on the new server. Neither is among the actions. The order "convert, then new server" is in the guide and in the stem.
4. `count-syslog-messages`: the guide says that repeats of one signature from one access point give one message in the period. The stem places all the alarms in one period.
5. `overlay-aps-lose-hyperlocation`: Aironet 4800 only, valid for 17.18. IOS XE 26.2 no longer supports this model.
6. `threshold-for-lecture-peak`: the threshold, range and interval are invented and shown in the exhibit, because the guide doesn't give them.
7. `azimuth-of-wall-antenna`: the convention (clockwise from the X axis, 0 to the right) is from the 2.3.7 guide and is in the stem.

## Overlap

Compared with `wlsi-5a-`, `wlsi-4a-` and `wlsi-4b-`. One draft (a second instance activated with the token of another connector) was removed: `wlsi-5a-second-instance-token` tests the same decision. `cmx-failover-no-positions` and `wlsi-4a-cmx-firewall-rule-nmsp` both use TCP 16113; the first asks for the source address after a failover, the second for the direction and the protocol.

## Chapter to complete / correct

| Chapter | Sentence | Change | Source |
|---|---|---|---|
| `54-connectors-high-availability` | "Two ways to double the connector" (title and table), and "\"The two machines can't share a VLAN\": not VIP-paired. The guide sets no such condition for active-active." | A third way exists: **cross data center pairing** (Instances tab, Configure HA, Cross data center). One `ACTIVE`, one `BACKUP`, routed links accepted, no shared VLAN, an HA peer link and gRPC traffic to permit in both directions. Tested by `wlsi-5b-pair-in-two-data-centers` | https://www.cisco.com/c/en/us/td/docs/wireless/spaces/connector/config/b_connector_30/m-vip-paired.html |
| `54-connectors-high-availability` | "services must be **provisioned again**" | Add that this isn't necessary for a VIP pair | same page |
| `52-location-accuracy` | "**Location cutoff** (location setup)" and "use the **location cutoff**" | The pages read call this field **RSSI Cutoff** too, on the Location Setup page. Two settings have the same name, on two pages | https://www.cisco.com/c/en/us/td/docs/wireless/spaces/detect-and-locate/b-cisco-cle/m_devicetracking.html |
| `52-location-accuracy` | Same section | Add the relative discard RSSI time (age compared with the most recent sample) and the absolute one (fixed age). Tested by `wlsi-5b-dd-need-to-engine-setting` | same page |
| `52-location-accuracy` | "Enter the height, the antenna type, and the **azimuth** and **elevation**" | Add the convention: clockwise from the X axis, 0 to the right, 90 down | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/m_work-with-wireless-2d-and-3d-maps.html |
| `55-awips` | "aWIPS has priority over Hyperlocation and FastLocate when the access point isn't in monitor mode" | Add: in monitor mode, the Aironet 4800 offers both | https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_awips.html |
| `55-awips` | "Profile not downloaded" | Add the two columns of the assignment window: the push status of the URL and the download status on the device | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-rogue-management-application/3-3-x/quick-start-guide/rogue-management-qsg-3-3-x/build_and_deploy_workflows/t_create_an_awips_profile.html |

## Access and rules

- Every www.cisco.com WebFetch was alone in its message. No `curl` on that site.
- No page refused access. No extract contained an instruction to an AI. No git, no sub-agent. RFC 9568 is in the private scratch folder only.
