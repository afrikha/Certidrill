# Q-wlsi-2a — questions, WLSI domain `qos`, objective 2.1.1 (English only)

Date: 2026-12-23. **27 questions** in `content/wlsi/questions/qos/`, prefix `wlsi-2a-`: single 19, multi 5, dragdrop 2, ordering 1. (The task's mix adds up to 28; one `single` fewer keeps the total at 27.) Difficulty: 7 easy, 14 medium, 6 hard. Exhibits: 14.

Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-2a-` → 27 files, 0 problem(s).

Right answers of the `single` questions: a 5, b 5, c 5, d 4. The right answer is the longest text in 3 of the 17 `single` questions with text options, by 2 to 5 characters. Two others have UP or DSCP values as options.

## Sources read (2026-12-23)

www.cisco.com was read with WebFetch, which returns extracts and paraphrases, not the full text. `CG/` = the 17.18 configuration guide.

- `CG/m_wireless_qos_cg_vewlc1_from_17_3_1_onwards.html`, `CG/m_wireless_autoqos_cg_vewlc.html`, `CG/m_edca_ewlc.html` (the 17.9 version too)
- Best practices guide `c9800-best-practices.html` (from character 100,000 to the end)
- Support notes 222241 (validation of QoS), 221906 (quick reference), 214863 (voice with the 8821)
- Multi-Level Priority Queues, IOS XE 17 (`qos-conmgt-multilevel-pq.html`)
- RFC 8325, sections 2 to 6 and 8 (text)
- FlexConnect branch deployment guide: no QoS section found in it; not cited.

## Doubts avoided

- The map is in the exhibit or the stem in every question where a DSCP to UP value decides, except `wlsi-2a-oam-cs2-background` and `wlsi-2a-same-up-same-class`, where the stem gives the method or the UP.
- No question on CS4, CS6, CS7, the Silver ceiling, the default state of DSCP trust, the client policy of `fastlane` or the name of the `guest` policies.
- Outer DSCP made from UP 5 without trust: 34 in note 221906, 40 with the method described by RFC 8325 (UP × 8). No question on the value.

## Points to check in the correction pass

1. **Upstream ceiling with central switching.** Note 221906 says that the metal profile acts on the outer DSCP in both directions and leaves the inner one unchanged. The extract of the 17.18 QoS chapter says, about FlexConnect local switching, that the access points don't apply the ceiling upstream and that limits are "enforced at the controller exit point". This may mean that the controller changes the inner DSCP. `wlsi-2a-gold-inner-dscp` tests the downstream direction only.
2. `wlsi-2a-dd-where-priority-lost`, call 4: 46 lowered to 8 by a Bronze policy. This follows notes 221906 and 222241; the best practices guide speaks of the default class and best effort instead. The answer needs only a value that is wrong when it leaves the controller.
3. `wlsi-2a-phone-up2-offchannel`: deferral for UP 4, 5 and 6 with 100 ms comes from note 221906, and the stem states it. Note 214863 sets UP 5, 6 and 7 for the 8821.
4. `wlsi-2a-autoqos-disable-leftover` rests on the Auto QoS chapter: disabling doesn't reset the global radio settings (CAC, EDCA).
5. `wlsi-2a-addts-refused`: the exchange (ADDTS, check of the bandwidth, DELTS) comes from note 214863, about the 8821. The two-line trace is a summary, not a tool's layout.
6. `wlsi-2a-port-policy-first-served`: the exhibit summarizes the configuration of note 222241; the service order of the two levels comes from the IOS XE 17 guide, which isn't specific to the 9800.

The capture tables are invented and consistent with the sources.

## Chapter to complete / correct

Chapter `21-qos-wired-wireless-mapping`. No sentence is contradicted, but these tested points are missing:

| Section | Sentence to add | Source |
|---|---|---|
| air-markings | "UP 5 and UP 6 have the same fixed wait (AIFS 2), but the video category has a larger contention window: CWmin 7 and CWmax 15, against 3 and 7 for voice." | https://www.rfc-editor.org/rfc/rfc8325.txt (6.2.3, 6.2.4) |
| air-markings | "The access point defers its off-channel scan only for the configured priorities (UP 4, 5 and 6 by default in note 221906): audio sent with UP 2 doesn't stop the scan." | https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221906-understand-troubleshoot-qos-over-wirel.html |
| mapping-tables | "CS2 (16): UP 0 with RFC 8325, but UP 2 (background) with the three high-order bits." | https://www.rfc-editor.org/rfc/rfc8325.txt (4.1.2) |
| auto-qos | "The port policy serves CAPWAP control first (`priority level 1`), then EF (`priority level 2`)." | https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222241-configure-validate-and-troubleshoot-wire.html |
| auto-qos | "With ACM, the phone sends an ADDTS request; the controller checks the bandwidth of the radio, then accepts or rejects the call. DELTS releases the bandwidth." | https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/214863-voice-deployment-on-catalyst-9800-wirele.html |
| auto-qos | "The EDCA profile is changed with the radio network shut down: `optimized-voice`, `optimized-video-voice` (voice and video), `svp-voice` (SpectraLink), `fastlane`, `wmm-default`. `custom-voice` isn't supported on the 9800." | https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_edca_ewlc.html |

## Access and rules

- **Rule slip, once**: the first WebFetch of the FlexConnect branch guide on www.cisco.com went in the same message as a shell command (download of RFC 8325). Every other one was alone. No `curl` on that site.
- No refusal. No page addressed an instruction to an AI in the extracts read. No git, no sub-agent. The RFC text is in the private scratch folder only.
