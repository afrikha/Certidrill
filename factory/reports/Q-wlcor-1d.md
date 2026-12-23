# Q-wlcor-1d — question report (2026-12-23)

34 questions in `content/wlcor/questions/rf/`, prefix `wlcor-1d-`, objective 1.4.1.

- Types: 25 single, 6 multi, 2 dragdrop, 1 ordering. Difficulty: 8 easy, 18 medium, 8 hard. 14 exhibits.
- Correct answers of the 25 single questions: a 5, b 8, c 7, d 5. The correct option is the longest one in 3 of 25.
- Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-1d-` → 0 problem.
- Footprint, path loss and tangent values recomputed by script; the other sums by hand.
- Three drafts were replaced because batch 1c, written at the same time, already tests the same decision (value of `ext-ant-gain`, kits of antenna and cable, more gain with the same EIRP).

## Pages read

- www.cisco.com with WebFetch, which returns extracts: antennas reference guide, omni vs directional note, RF reference guide (characters 0 to 100,000), 9120 and CW9174 deployment guides, multipath and diversity note, mesh guide 8.0 (principles only), 9800 guide 17.18 "AP Configuration" (characters 0 to 100,000).
- documentation.meraki.com with curl: antenna FAQ, transmit power and antenna configuration, mesh deployment guide, high density guide, outdoor access points guidance.

## Doubts

1. **General RF knowledge without a page that says it word for word**: the pattern turns with the antenna (`patch-turned-on-its-axis`), footprint formula (given in the exhibit), front-to-back ratio as a subtraction (`least-radiation-behind`, `ordering-levels-around-patch`), a dish that leaves its beam when the mast moves (the Meraki mesh guide says that a moving mast makes the link come and go; the narrow beam comes from the antennas guide).
2. **6 GHz and external antennas**: the 17.18 "AP Configuration" page says that 6 GHz antennas are always internal, while the CW9174 guide allows external antennas in standard power in the United States and Canada. `us-six-ghz-detachable-antenna` follows the CW9174 guide and the RF guide. To confirm in the review.
3. **Downtilt**: the omni vs directional note says that it isn't possible with an omnidirectional antenna, while Meraki sells one with electronic downtilt. No question depends on it; one distractor of `lecture-hall-ceiling-antenna` is a downtilt model.
4. **Meraki high density guide**: it advises wall mounting for ceilings above 25 feet, or directional antennas pointing down. `lecture-hall-ceiling-antenna` says that only the ceiling is possible.
5. Data sheet values in the exhibits are examples, several close to real models. The model never decides.

## Access

- **One slip**: the first WebFetch of the RF reference guide (www.cisco.com) went out in the same message as a shell command (curl on documentation.meraki.com). All the others were alone.
- The white paper "Antenna Patterns and Their Meaning" (`prod_white_paper0900aecd806a1a3e.html`) now shows only a product list: not used.
- No refusal, no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- **Chapter 15 (`15-antennas.en.md`), section `beamwidth-patterns`**, table line `| Dual-band omnidirectional, in 5 GHz | 7 dBi | 360 degrees | 30 degrees |`. For this antenna (AIR-ANT2547V-N), the guide gives 30 degrees in 2.4 GHz (4 dBi) and **14 degrees in 5 GHz** (7 dBi). Write 14 degrees, or use the 2.4 GHz values: 4 dBi and 30 degrees. Source: https://www.cisco.com/c/en/us/products/collateral/wireless/aironet-antennas-accessories/product_data_sheet09186a008008883b.html
- **Same chapter, section `external-antennas`**, to add: on the 9800, an access point that supports self-identifying antennas learns the gain; for the others, `ap name <AP> dot11 5ghz slot 1 antenna ext-ant-gain <value>` takes the gain in units of 0.5 dBi (0 to 40). On the Meraki dashboard, the installed antenna model must be selected. Sources: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_enabling_ap_console.html and https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Radio_Settings/Transmit_Power_and_Antenna_Configuration
- **Same chapter, section `polarization-mimo`**, to add: two diversity antennas have the same type and gain; two parallel point-to-point links can use opposite polarizations. Sources: https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/27147-multipath.html and the RF reference guide.
