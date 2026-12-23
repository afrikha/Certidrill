# Q-wlcor-1b — QUESTIONS, WLCOR (350-101 v1.0), domain `rf` (2026-12-23)

29 questions in `content/wlcor/questions/rf/`, prefix `wlcor-1b-`: 1.2.2 = 19, 1.2.3 = 10. Types: 21 single, 5 multi, 2 dragdrop, 1 ordering. Difficulty: 7 easy, 15 medium, 7 hard. 14 questions have an exhibit. The right answer is the longest option in 4 of the 21 `single` questions; positions a 5, b 4, c 7, d 5. Calculations recomputed by script.

Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-1b-` → 0 problem(s).

## Sources read (2026-12-23)

- www.cisco.com with WebFetch (extracts, one fetch per message): 17.18 guide chapters `m_manage_rogue`, `m_classify_rogue_aps_ewlc`, `m-clean-air`, `m_device_ecosystem`; note 221688 (locate a rogue); note 220526 (Wi-Fi 6E clients); note 116057 (site survey); best practices guide (characters 190,000 to 290,000 only, for the rogue and RRM sections); RF reference guide (first 100,000 characters); VoWLAN design chapter (old, principles only).
- documentation.meraki.com with curl: Air Marshal, channel planning, high density, Wi-Fi 6 guide, and pages used as background (RF spectrum, location, interference sources).
- Microsoft: `netsh wlan` and "Faster and more secure Wi-Fi in Windows".

## Doubts and choices

1. **Windows 10 and 6 GHz**: the RF reference guide says that only Windows 11 or later supports 6E, while note 220526 lists Windows 10 among its tested systems. No question on it, in this batch or elsewhere.
2. **Transient interval of rogue detection**: the 17.18 page gives values but doesn't explain the setting. Not tested.
3. **Rogue command names** differ between the 17.18 guide (`rogue detection ...` under the AP profile) and the best practices guide (`rogue detection min-rssi`). The question on weak rogues names the setting, not the command.
4. **Malicious rogues and new rules**: the page says that a Malicious rogue isn't reclassified on later reports, and also that a changed rule reclassifies the rogues in the Alert state. Not tested.
5. **CleanAir at 160 MHz**: "not supported" is written without a model, although radios with CleanAir Pro are newer. Not tested.
6. **Air quality** as 100 minus the sum of the severities: rule and example of the CleanAir page. The severities in the exhibit are invented.
7. **Exhibits**: the rogue detail and `auto-rf` outputs use the field names of the Cisco pages, shortened. The value `Open` of `Security Policy` was not seen in an extract. The other tables aren't device output.
8. **Maximum AP power against clients**: the voice chapter also accepts "the next higher level" of the AP. The stem therefore states the rule (never above the clients).
9. General RF or protocol knowledge, without a page that states it word for word: a forged frame recognised by its different level (the note only links level and distance), 80 MHz dividing the number of channels by about four in 5 GHz (Meraki says "quartering").
10. PMF and containment on the 9800: the only containment question gives "PMF required: No" for all the rogues and rests on the DFS rule alone.

## Access

No refusal, no instruction addressed to an AI, no git, no sub-agent, no page saved in the repository. **Two slips**: the www.cisco.com fetches of `m_device_ecosystem.html` and of note 220526 each went out in the same message as a local shell command. The others were alone. No `curl` on that site.

## Chapter to complete / correct

- `14-interference-noise-snr`, section "find-interference": it could add three points of the CleanAir page (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-clean-air.html) that this batch tests: the sensitivity thresholds of event-driven RRM (low 35, medium 50, high 60; local mode only), the rogue contribution (off by default, duty cycle 80 %) and persistent device avoidance. No sentence to correct.
- `14-interference-noise-snr`, section "classify-contain-rogues": it could add the minimum RSSI for rogue detection (default -128 dBm), from `m_manage_rogue.html` in the same guide.
- `13-signal-strength-client-devices`, section "client-devices": it could add that Intel adapters need PMF optional or required on the WLAN for device analytics (`m_device_ecosystem.html`, same guide). No sentence to correct.
