# Q-dccor-2c — questions, dccor, objective 2.3.1 (UCS X-Series in Intersight Managed Mode)

46 standalone questions in `content/dccor/questions/compute/`, prefix `dccor-2c-`, English only (`{ en: … }`, no `fr` key), all `status: draft`, all objective `"2.3.1"`.

- Types: single 33, multi 8 (seven "(Choose two.)" with 5 options, one "(Choose three.)" with 6 options, no scoring NOTE), dragdrop 3 (two with `reuse: false` and one unused policy, one with `reuse: true`), ordering 2 (5 of 7 steps, 4 of 6 steps).
- Difficulty: 10 easy, 24 medium, 12 hard (22/52/26 %).
- Correct option of the singles: a 9, b 8, c 8, d 8. After a length check, the correct option is the longest in 8 of the 33 singles, and in most of those only by a few characters.
- Topics: FI initial setup in intersight mode and mode change (erase), FI-B join, claim through the Device Console, chassis discovery after the domain profile, port policy (FI model, unified port slider, server roles toward the IFMs, 6536 breakout), VLAN policy (multicast policy, reserved VLAN range), Ethernet Network Group for disjoint L2, VSAN scope, FC end-host and switch mode, System QoS, Ethernet Network Control, NTP and DNS, pools (lowest ID, identity retention), server profiles (pre-assignment, deploy/activate, inconsistent state, drift, templates), chassis profiles, licensing tiers, IMM Transition Tool, X9508 IFM and X-Fabric, X-Series Direct.
- Avoided because sibling batches cover them: firmware upgrade (2d), backup, SPAN and monitoring (2e), UCS Manager blade topics (2b).
- 11 questions have an exhibit, which is less than the third the task asked for. The topic is managed through the GUI and has almost no command output. Two exhibits are console setup dialogs whose layout comes from the "Setting Up Fabric Interconnects" page (`dccor-2c-fi-b-join-exhibit`, `dccor-2c-system-name-exhibit`). The other 9 are policy summaries in plain text, using only field names seen on the guide pages (Name/Prefix, VLAN IDs, Auto Allow on Uplinks, Multicast Policy, VSAN Scope, Reserved VLAN Start ID, Fabric Interconnect Model, Admin Speed, Action on Uplink Fail, Configure Subnet at Block Level, Enable NTP, NTP Servers…). Their titles say "(summary)": they are not presented as screen captures or command output.
- Checks: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-2c-` gives 46 files, 0 problem(s). `npm run content:validate -- --cert dccor --prefix dccor-2c-` gives 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-15)

The pages were downloaded in full from www.cisco.com and read as text.

- Intersight Managed Mode Configuration Guide, chapters About Intersight Managed Mode, Setting Up Fabric Interconnects, Configuring UCS Domain Profiles, Configuring UCS Domain Policies, Configuring Server Profiles, Configuring Pools, Configuring UCS Chassis Profiles, Configuring UCS Chassis Policies, Chassis and FEX Lifecycle (pages `m_*.html`, dated August 22, 2025)
- Cisco UCS X-Series Quick Start Guide
- Cisco Intersight Policies Solution Overview
- Stateless Computing with Cisco UCS and Cisco Intersight Solution Overview (read, not cited)
- Cisco Intersight Licensing At a Glance
- Release Notes for Cisco Intersight Managed Mode Transition Tool (updated September 10, 2026, up to release 5.1.6)
- Cisco UCS X9508 Chassis Data Sheet, Cisco UCS X-Series Direct Data Sheet, Cisco UCS X-Series Modular System At-a-Glance

## Doubts and choices

1. **Source of the IMM guide.** The current chapters of the Intersight Managed Mode Configuration Guide (`b_intersight_managed_mode_guide_chapter_*.html` and the PDF) now contain only a notice that sends readers to the Intersight Help Center. The Help Center pages need JavaScript and cannot be read. The older `m_*.html` chapters, dated August 22, 2025, are still on cisco.com with full content, and the references point to them. If Cisco removes them, the references break, and facts that changed after August 2025 may be missed. No answer depends on a GUI menu path.
2. **Contradictions in the sources. No correct answer depends on them:**
   - Management mode selection. The Quick Start Guide says it is done only from the console, while the FI guide also describes a GUI setup that offers the choice. The questions use only the console.
   - Required domain policies. The Quick Start Guide and the Policies Solution Overview say System QoS is required. The domain profile page says Switch Control is "mandatory" for VLAN port count optimization. No question asks which policies are required.
   - Reserved VLAN range. The guide gives a Start ID of 3915 by default (3915–4042, Start ID + 127), but the same page also says "The default reserved VLAN range is 3916–4095". `dccor-2c-reserved-vlan-conflict` uses VLAN 4000, which is reserved in both readings, and a new start ID of 3000, which is valid in both.
   - X-Series Direct expansion. The data sheet allows a second chassis and up to four C-Series servers (20 nodes). The IMM guide says the 9108 100G does not support FEX, rack servers or another chassis in IMM. Not asked.
   - Thermal policy. The Policies Solution Overview lists it among the server policies, while the chassis pages put it at chassis level for X-Series. The Device Connector policy has the same problem. Neither is a correct answer.
   - Power. The server Power policy and the chassis Power policy both mention power redundancy. `dccor-2c-dd-profile-types` uses "Power allocation for an X9508 chassis", which only the chassis Power policy describes.
   - Host Firmware Package conversion. The Transition Tool release notes say release 5.1.3 converts it to a Firmware Policy, but the "Known behavior and limitations" section still says it is not supported. `dccor-2c-transition-not-converted` uses only RBAC and MACsec, which are not contested.
   - FC ports of the 6536 (33–36, already logged as contradictory in the pipeline). FC questions use the UCS 6454.
   - "One port policy per domain profile" against one port policy per fabric interconnect. Not asked.
   - The X9508 data sheet still says FCoE on the IFM uplinks and "6400 Series" FIs. Neither is used.
3. **Ethernet Network Control policy.** The domain policy describes it as applying only to appliance ports. The server-side ENC policy is attached to vNICs (Policies Solution Overview). `dccor-2c-uplink-fail-warning` and `dccor-2c-enc-statements` are about the vNIC (server) side, and the stems say so.
4. **Supported FI models (`dccor-2c-imm-fi-models`).** The About IMM page lists 6454, 64108, 6536 and S9108-100G. The distractors are older models: 6248UP, 6332-16UP and 6324 (UCS Mini). The 6664, which the Transition Tool release notes mention, was not used because the August 2025 guide does not cover it.
5. **Drift.** The list of policies not checked for drift on the server profiles page is titled "Standalone Servers", so the explanation only says that drift detection also applies to IMM servers with a minimum Cisco IMC version.
6. **Advantage tier.** On the licensing At-a-Glance page, the column of single check marks (tunneled vKVM, OS installation) is not explicit in the text version. `dccor-2c-advantage-features` uses only capabilities that the page names in the Advantage description (ServiceNow/Splunk integration, Workflow Designer).
7. Dropped for lack of a readable source: the Private Virtual Appliance (air-gapped) question, the claim role question (Account Administrator only, 2023 Quick Start Guide), and a boot-from-SAN tech note (404).
