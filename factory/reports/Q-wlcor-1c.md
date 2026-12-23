# Q-wlcor-1c — QUESTIONS, WLCOR domain `rf` (2026-12-23)

54 questions in `content/wlcor/questions/rf/`, prefix `wlcor-1c-`: 17 for 1.2.4 (SNR) and 37 for 1.3.1 (RF mathematics).
`CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-1c-`: 54 files, 0 problem(s).

| Item | Result |
|---|---|
| Types | single 39, multi 9, dragdrop 4, ordering 2 |
| Difficulty | easy 13, medium 27, hard 14 |
| Exhibits | 17 questions (31 %) |
| Right answers of the singles | a 8, b 11, c 10, d 10 |
| Correct option strictly the longest | 3 of 39 singles; in 23 others it ties with another option (short numeric options) |

The main levels, conversions and noise sums were recomputed with a script. The other sums were done by hand.

## Rule slips

- **Git**: `git status --short` was run once at the start, before the rules were read. It is read-only and changed nothing. No other git command.
- **www.cisco.com**: one WebFetch (Wi-Fi 6E white paper) went out in the same message as a WebSearch. All the others were alone. No `curl` on that site.

## Pages read

- www.cisco.com with WebFetch (extracts; the RF guide, the antenna guide and the two 9800 chapters in part): RF Power Values (23231), Wireless RF Reference Guide, Wi-Fi 6E white paper, Wi-Fi 6E client note (220526), Mesh design guide 8.6 (design considerations) and 8.0 (site preparation), Antennas reference guide, 9800 guide 17.18 (AP Configuration, Radio Resource Management).
- With `curl`: Meraki pages on SNR, RF profiles, RF design, Wi-Fi 7, modulation, site surveys, high density, transmit power; 47 CFR 15.247 and 15.407 (Cornell copy).
- One address of the 9800 guide answered 404 (`m_configuring_80211_parameters_for_cisco_aps.html`); the commands are in `m_enabling_ap_console.html`. No refusal, no instruction addressed to an AI.

## Doubts

1. **Dipole**: 2.14 dBi in the RF and antenna guides, 2.2 dBi in note 23231. No answer depends on the difference.
2. **Noise and width**: the white paper gives the result (3 dB of SNR for each doubling). The stems state that the noise is spread evenly and that the total power is constant.
3. **Sum of noise powers**: no page read states it word for word for noise. It follows from the dB rules of note 23231 (`snr-two-equal-noises`, `snr-two-unequal-noises`).
4. **Fade margin**: the mesh guide 8.6 is old and gives two formulas, with and without the gain of several receive antennas. `snr-fade-margin-level` states the rule and both values in the stem.
5. **SNR for each modulation** (25, 31, 42 dB): approximate Meraki values, given in the exhibit.
6. **Direction of the RSSI on the 9800**: not stated by the page. The stem says that the access point measured the values.
7. **`ext-ant-gain`**: units of 0.5 dBi and range 0 to 40 read in the 17.18 guide. The stem says that the antenna doesn't identify itself, because the access point learns the gain of a self-identifying one.
8. **Beamforming**: Meraki's EIRP formula has a fourth term. The one question on several chains (`math-four-chains-total`) says that beamforming isn't counted. No other stem mentions streams.
9. **Titles**: WebFetch gave only the general title of the 9800 guide. The two full titles in the references follow the pattern of the other releases.
10. Close subjects in batch 1a: `1a-max-distance-doublings` (distance from a level) and `math-bridge-max-distance` (distance from a margin). The stems of 1b that mention noise or SNR were compared too. No file of 1d existed yet.

## Chapter to complete / correct

None found in chapters 12 and 14. For information, the Wi-Fi 6E white paper gives -8 dBm/MHz for very low power devices in the US. 47 CFR 15.407 gives -5 dBm/MHz, as chapter 21 does: https://www.law.cornell.edu/cfr/text/47/15.407
