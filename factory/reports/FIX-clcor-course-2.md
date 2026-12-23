# FIX-clcor-course-2 — correction pass, CLCOR, chapters 21 to 26 and their quizzes (2026-12-23)

Six chapters and two quizzes changed. No quiz key, objective, type, difficulty or id changed. Each chapter has at most 2,200 words (`wc -w`), so some sentences were shortened. No bank question changed: none becomes wrong.

Checks: `content:validate -- --cert clcor` 0 problem, 0 warning; `check-cert.ts clcor` 0 problem; `check-quiz.ts clcor` 0 problem, 0 warning.

`SG/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_ ; `BAT/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/bat/15/cucm_b_bulk-administration-guide-15/cucm_b_bulk-administration-guide-1251su2_ ; `CB/` = https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/

## Changed files

- `21-deploying-endpoints.en.md`:
  - screen message `Unprovisioned`: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cuipph/8800-series/english/adminguide/P881_BK_C136782F_00_cisco-ip-phone-8800_series/P881_BK_C136782F_00_cisco-ip-phone-8811-8841_chapter_0100.html
  - priority phone record, common phone profile, enterprise phone configuration; reset from **Device Defaults**: `SG/chapter_011101.html`
  - "The first is off by default" replaced by "Both must run"; the reassignment option counts in the profile of the present owner: `SG/chapter_0100010.html`
  - empty field takes the template value, one model per file, one wrong line refuses the whole phone: `BAT/chapter_01.html`
  - TAPS and dummy addresses, service parameter: `BAT/chapter_01001011.html`
  - update boxes: `BAT/chapter_0111.html`
- `22-activation-codes-webex-app.en.md`:
  - TVS on TCP 2445, code of a record with the real address: `SG/chapter_0100000.html`
  - Self-Care Portal not available through MRA, MRA Service Domain per device pool: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/expressway/config_guide/X15-0/mra/exwy_b_mra-deployment-guide-x150/exwy_m_provisioning-mra-devices.html
  - auto-provisioning, outage of the Webex cloud: https://help.webex.com/en-us/article/nj8v6wg
  - the choice of the cloud service for MRA was already in the chapter; confirmed in https://help.webex.com/en-us/article/xbxgb3
- `23-sip-calls.en.md`:
  - `Via` line corrected with the `received` parameter: https://www.rfc-editor.org/rfc/rfc3261.txt (18.2.1, 18.2.2)
  - VoIP Trace doesn't cover calls with a single SIP leg: `CB/m_voip-trace-for-cube.html`
- `24-sdp-media-negotiation.en.md`:
  - an H.264 answer with another level uses another payload type number: https://www.rfc-editor.org/rfc/rfc6184.txt (8.2.2)
  - `supplementary-service media-renegotiate` when a leg changes from RTP to SRTP: `CB/m_voi-srtp-rtp-int.html`
- `25-dtmf-hold-transfer.en.md`:
  - KPML and `rtp-nte` both negotiated: CUBE relies on `rtp-nte` to receive digits; SIP INFO converted without configuration, except with DSP resources: `CB/dtmf-relay.html`
  - `debug voip rtp session named-event`, with the hyphen: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/debug/command/s1/db-s1-cr-book/db-v1.html
  - digit of an unsolicited NOTIFY seen with `debug ccsip all`: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-border-element/200412-DTMF-Relay-and-Interworking-on-CUBE.html
  - host of `Refer-To` replaced, `referto-passing`: `CB/m_voi-cub-sip-dyn-refer-handling.html`
- `26-endpoint-registration.en.md`:
  - reasons DBAccessError and UniqueDeviceForUserNotFound added, third-party phones in SecurityMismatch, reason 28 confirmed for release 15: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/err_msgs/15_x/ccmalarms15.html
  - "Cisco's note gives no method to do it remotely" corrected: `utils itl reset localkey` for phones of the same cluster that have the recovery key: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-callmanager/117598-technote-itl-00.html
  - `session target registrar`; the 503 row now names the `registrar` command: `CB/cube_m_sip-registration-in-cube.html`. Q-clcor-2b proposed `registrar server` for this row, but the page names `registrar`; `registrar server` is the local registrar.
  - `credentials` for a number without a POTS dial peer: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/sip/configuration/15-mt/sip-config-15-mt-book/voi-sip-multi-trunks.html
- `quizzes/22-activation-codes-webex-app.yaml`:
  - 07: each message now has the error name of Webex's own list (for example `NoDeviceConfigured`), so the link with the setting no longer rests on a reading of the sentence: https://help.webex.com/en-us/article/r75fdv
  - 10: the undocumented phone message is replaced by a DNS capture given in the stem; same MRA page as above.
- `quizzes/26-endpoint-registration.yaml`:
  - 09: the stem now says that the CallManager key signs the configuration files and the ITL file, and no longer names release 15. The order rests on https://www.cisco.com/c/en/us/support/docs/voice-unified-communications/unified-communications-manager-callmanager/116232-technote-sbd-00.html
  - 03, 07, 10: reference moved from the release 14 alarm page to the release 15 page.

The quizzes 21, 23, 24 and 25 were read again; no change was needed.

## Not confirmed / left as is

- **Signer of the ITL file in release 15**: Cisco's pages differ (CallManager key in note 116232, ITLRecovery in the certificates chapter, see C-clcor-2). Chapter 26 names no signer as a rule. The question 26-09 gives it in the stem.
- **Tech note 200412** writes `debug voip rtp session named event` without the hyphen; QZ-clcor-25 says the opposite. The command reference decides.
- **TLS on third-party phones**: the alarm page says that Unified CM doesn't support it; the Security Guide 15 describes cases with TLS (FIX-clcor-bank-endpoints). The chapter speaks only of a non-secure profile.
- **Override boxes** in the phone windows: not on the page read here, so not in chapter 21. The bank question gives them in its stem.
- "Off by default" for the reassignment option comes from the reading in FIX-clcor-bank-endpoints; the page read today doesn't state the default in the extract.
- Order of options 66 and 150: still no statement.
- WebFetch returns extracts, not full pages.

## Priority for the human review

1. Quiz 26-09 and the bank question `clcor-2b-reg-both-certificates-renewed`: the first is settled by its stem. The second names Unified CM 15 and gives the symptom, but in a cluster where ITLRecovery signs the ITL file, the phones could take a new list. Not changed: the chapter correction doesn't make it wrong.
2. Quiz 22-07: easier now that the error names are shown.
3. Chapter 26, section `trust-lists`: the two ways out after a loss of trust.

## Access

Every www.cisco.com WebFetch was alone in its message; no `curl` on that site. help.webex.com and rfc-editor.org were read with `curl`. No refusal, no git, no sub-agent, no page saved in the repository. No instruction addressed to an AI seen.
