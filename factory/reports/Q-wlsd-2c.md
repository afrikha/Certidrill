# Q-wlsd-2c — 40 questions, domain `infrastructure` (2026-12-23)

Files: `content/wlsd/questions/infrastructure/wlsd-2c-*.yaml`. `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-2c-`: `40 files, 0 problem(s)`.

| Count | Value |
|---|---|
| Objectives | 2.3.2: 16; 2.3.3: 12; 2.4.1: 12 |
| Types | single 29, multi 7, dragdrop 3, ordering 1 |
| Difficulty | easy 10, medium 20, hard 10 |
| Exhibits | 17 (42 %), all 15 lines or fewer |
| Right answers of `single` | a 6, b 9, c 6, d 8; the longest option in 8 of 29 |

All the calculations were redone by hand: power for a full hall, EIRP to radio power, coverage against capacity, airtime of two groups, thresholds, phone against laptop, 6 GHz channels.

## Sources read today

- With WebFetch (extracts, check the wording before quoting): RX-SOP, configuration model and RRM chapters of the 17.18 guide; best practices guide of the 9800 (characters 100,000 to 300,000); design guide for large public networks (whole); TPC chapter of the RRM white paper.
- With `curl`: four Cisco Meraki pages (enterprise RF design, high density, several SSIDs, SNR) and the channel planning page (read, not cited).

## Doubts

- **TPC white paper**: written for AireOS. Used for two principles only: the minimum power of a lecture hall, and high ceilings. The page title names the 5500 Series controllers.
- **`wlsd-2c-gym-leader-reads-its-own`**: the 17.18 guide says that RRM refers to the RF profile configuration of the leader. The white paper says that the minimum and maximum power concern only the access points of the controller where they are set. The question therefore uses the TPC threshold and the channel list, never the power range.
- **`wlsd-2c-shared-tower-review`**: "window of five clients or higher" comes from the best practices guide. It is a recommendation, not a limit of the product.
- **`wlsd-2c-one-wide-radio-in-the-middle`**: the guide says that different widths "might lead to some clients preferring them". The stem makes the other causes equal.
- **`wlsd-2c-group-without-rx-sop`**: the guide lists FlexConnect with OfficeExtend among the submodes that don't support RX-SOP. Reread if the release changes.
- **Radio profile, antenna count**: the 17.18 page names C9124AXI/D in one place and C9124AXE in another. Not used.
- **RX-SOP presets**: the large venue guide advises custom values even when they equal a preset. No question asks to choose between a preset and a custom value.
- **`wlsd-2c-chicago-plan-in-munich`**: the numbers of 6 GHz channels are in the exhibit (computed from 5925-7125 MHz and 5945-6425 MHz). The page cited confirms the 40 MHz advice only.

## Neighbors to compare in the correction pass

- `wlsd-2c-chicago-plan-in-munich` with `wlsd-1a-ballroom-channel-plan` and `wlsd-2b-rrm-width-for-one-hall`: same kind of count; here the decision is the change of region.
- `wlsd-2c-gym-leader-reads-its-own` with `wlsd-2b-rrm-tower-two-controllers`: one RF group exists here, and the profiles differ.
- `wlsd-2c-coverage-count-or-airtime-count` with the sizing questions of `1a`: here coverage against capacity.
- `wlsd-2c-dd-need-to-object` with `wlcor-4a-dd-setting-to-profile`: here radio profile and RF tag.
- `2d` (voice, density) had no file yet when the batch was compared.

## Chapter to complete / correct

`HD` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html`

- **25-rf-radio-profiles-rx-sop**, section `choose-threshold`: the table compares the presets High, Medium and Low. Add: "Cisco's guide for large venues advises a custom value, even when it equals a preset." Source: `HD`.
- **25**, section `rx-sop`, sentence "`auto` and a custom value also exist.": can become "`auto` turns the function off in practice, and a custom value also exists." `HD`: "The "Auto" setting effectively disables RxSOP". This settles the doubt of C-wlsd-4 on `auto`.
- **25**, section `rx-sop`: add that a change of threshold needs no radio reset, unlike a change of RF tag. Source: `HD`.
- **25**, section `power-range`: add the full lecture hall (minimum power at the level that the full room needs) and "the limits are radio powers, without the antenna gain". Sources: `https://www.cisco.com/c/en/us/td/docs/wireless/controller/technotes/8-3/b_RRM_White_Paper/tpc.html`, `HD`.
- **26-data-voice-video-design**, section `data-design`, sentence "Aggressive load balancing refuses a client at first, so that it tries another access point.": add the window of five clients or higher, and the same channel width for neighboring access points. Source: `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`.

## Access and rules

- Every www.cisco.com WebFetch was alone in its message. No `curl` on that site, no refusal.
- One Meraki address answered 404 (SNR page, wrong spelling of the address); the right address answered 200.
- No instruction addressed to an AI in what was read. No git command, no sub-agent, no page saved in the repository.
