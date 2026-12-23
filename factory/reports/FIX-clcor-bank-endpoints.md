# FIX-clcor-bank-endpoints — correction pass, CLCOR, domain `endpoints` (2026-12-23)

All 110 questions `clcor-2a-*` (56) and `clcor-2b-*` (54) were read, and the doubts of the Q- reports and the notes of the pipeline were checked. 17 files changed. `factory/validate.ts --prefix clcor-2`: 110 files, 0 problem(s). `content:validate -- --cert clcor`: 0 problem(s), 0 warning(s). Ids, objectives, types, difficulty and `status: draft` are unchanged. The right answer is the longest option in fewer than a third of the `single` questions of each batch.

`SG/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/ ; `CB/` = https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/ ; `AL15` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/err_msgs/15_x/ccmalarms15.html

## Changed files

- `clcor-2b-dtmf-debug-for-events`: command written `debug voip rtp session named-event`, with the hyphen, in the option and the explanation; the command reference replaces the second reference. Tech note 200412 writes the command without the hyphen; the command reference decides. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/debug/command/s1/db-s1-cr-book/db-v1.html
- `clcor-2b-sdp-h264-level-common`: the answer reused payload type 97 with another level, which RFC 6184, section 8.2.2, forbids. The answer now uses 98, with `a=rtpmap` lines. Same result, level 3.1. https://www.rfc-editor.org/rfc/rfc6184.txt
- `clcor-2b-reg-cube-503-sources`: option e rested on "the registrar command must be configured", which doesn't say clearly which command is meant. It is now the failed DNS lookup of the registrars, which the page states for the primary-secondary mode; the stem gives this mode. `CB/cube_m_sip-registration-in-cube.html`
- `clcor-2b-reg-third-party-tls`: device type named, security profile (Non Secure, TCP+UDP) added to the exhibit, question changed to "What should the administrator do?". The answer no longer rests on the general sentence "TLS isn't supported on third-party phones", which other pages limit (AS-SIP endpoints, preferred vendor phones). `AL15` ; https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/security/15_0/cucm_b_security-guide-release-15/cucm_m_phone-security_reorg.html
- `clcor-2b-reg-shared-digest-user`: rule confirmed for release 15; release 12.0 reference replaced. https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_m_configure-as-sip-endpoints.html
- `clcor-2b-reg-dd-reason-action`, `clcor-2b-reg-one-site-keepalive`, `clcor-2b-reg-unregistered-investigate` (and the two files above): reasons confirmed in release 15, reference moved from the release 14 page to the release 15 page. `AL15`
- `clcor-2b-reg-cube-realm-mismatch`: the explanation says that no `authentication` line gives other credentials, because the router also looks there. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/sip/configuration/15-mt/sip-config-15-mt-book/voi-sip-multi-trunks.html
- `clcor-2b-reg-autoreg-range-used`: reference title made the same as in the other questions on this page. `SG/cucm_b_system-configuration-guide-14_chapter_0100001.html` (page not opened again)
- `clcor-2b-transfer-consume-refer`, `clcor-2b-transfer-refer-to-host`: name of the guide added to the reference title. `CB/m_voi-cub-sip-dyn-refer-handling.html`
- `clcor-2a-man-setting-precedence`: the stem says that the override box is checked for each value shown. https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cuipph/8800-series/english/adminguide/P881_BK_C136782F_00_cisco-ip-phone-8800_series/P881_BK_C136782F_00_cisco-ip-phone-8811-8841_chapter_01011.html
- `clcor-2a-code-blocked-port`: the undocumented symptom is removed; the stem gives the need for the service and asks for its port. Ports 2445, 2748, 3804 and 5061 read in the table of release 15, added as a reference. `SG/cucm_m_tcp-and-udp-port-usage-12-0.html` ; `SG/cucm_b_system-configuration-guide-14_chapter_0100000.html`
- `clcor-2a-selfp-ivr-service`: "deactivated by default" (release 10.5 note) replaced by "must be activated, together with Cisco CTI Manager" (release 15). `SG/cucm_b_system-configuration-guide-14_chapter_0100010.html`
- `clcor-2a-sip-session-id-match`: the title of the exhibit says that the remote part, all zeros in a first INVITE, isn't shown. https://www.rfc-editor.org/rfc/rfc7989.txt
- `clcor-2a-sip-trace-after-failure`: the stem says that CUBE sent the call on to the provider, because VoIP Trace can't trace a call with a single SIP leg. `CB/m_voip-trace-for-cube.html`

## Doubts settled without a change

- SIP INFO to `rtp-nte` only without DSP resources, since 16.6.1, always enabled on SIP dial peers; payload types 96 and 97 (`CB/dtmf-relay.html`).
- `credentials` for a number outside the POTS dial peers, number and realm as a key (guide 15M&T, above).
- `srtp fallback` with `srtp negotiate cisco`, `supplementary-service media-renegotiate` (`CB/m_voi-srtp-rtp-int.html`); `passthru media-change`, `block`, `preserve-codec` (`CB/m_voi-cube-midcall-reinvite.html`).
- Labels of `clcor-2b-hold-inactive-step-missing`: note 116392 for the two SDP options; **Media Termination Point Required** and **Early Offer support for voice and video calls** seen in a search extract of the Security Guide 15 (V.150 chapter), page not opened.
- Phone of another user: the profile of the old device's user decides, box unchecked by default (`SG/` chapters 0100010 and 011010). Device Defaults and the reset icon (`SG/` chapter 011101).
- Webex App: cloud outage, automatic provisioning, 600 dp, 12 and 8 seconds, installer variables; codes by email, `#000`, factory reset (help.webex.com nj8v6wg, nw5p67g, n9r1aac, read again).
- Figures: 40 numbers in 2100–2139; H.264 levels 0x28 = 4.0 and 0x1F = 3.1; filter 16384–32767 against 49200 and 20480; INVITE repeated after 0.5, 1, 2 and 4 s; eighth character of the session identifier.
- Close pairs: self-provisioning and autoregistration (2a, 2b, 3a), DTMF payload types (2b, 4a), crypto lines (2b, 1c), delayed offer (2b, 4a), DNS of the phones (2b, 1c), ITL between clusters (2b, 1a). Each pair has another decision or other facts; no opposite answers.

## Not confirmed / left as is

- The entry `credentials (sip-ua)` of the voice command reference: the page is cut before it. The configuration guide is enough.
- `clcor-2b-reg-423-min-expires` and `clcor-2b-reg-server-decides-expiry` keep the SIP Line Messaging Guide 12.0; no release 15 edition was looked for in this pass.
- `clcor-2a-selfp-ivr-not-reachable`: the result follows from the partitions in the exhibit, not from a table of symptoms.
- BAT, TAPS, MRA, device pool, ITL (116232) and phone start (220670) pages: not opened again; the Q- reports give them as read.
- No question depends on the order between KPML and `rtp-nte`, or between options 66 and 150.
- Reference titles of the same page differ between domains (with or without "[…] - Cisco"). Only the differences inside this domain were removed.

## Priority for the human review

- `clcor-2b-reg-third-party-tls`: Cisco's alarm page says that Unified CM doesn't support TLS on third-party phones, while the Security Guide 15 describes third-party phones with TLS. The stem now shows a non-secure profile, so the answer holds in both cases.
- `clcor-2b-reg-cube-503-sources`: the page gives the DNS failure under the primary-secondary mode, without repeating it for the peer-to-peer mode.

## Access

- **Two slips** on www.cisco.com: the page on AS-SIP endpoints was read in the same message as a local `grep`, and two reads of the release 15 alarm page went out in one message. Every other WebFetch was alone. No `curl` on that site, no refusal, no git, no sub-agent. No instruction addressed to an AI seen. WebFetch returns extracts.

## Chapter to complete / correct

- **25-dtmf-hold-transfer**, section `dtmf-negotiation`: "For NTE, use `debug voip rtp session named event`." Correct to `named-event`; the source is the command reference, https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/debug/command/s1/db-s1-cr-book/db-v1.html (note 200412, cited by the quiz report, writes it without the hyphen).
- **26-endpoint-registration**, section `unified-cm-reasons`: the reasons can now cite release 15, `AL15`. For third-party devices, don't write "UDP or TCP only" as a general rule: AS-SIP endpoints use TLS (Feature Configuration Guide 15, page above).
- **23-sip-calls**, VoIP Trace: optional. It can't trace a call with a single SIP leg. `CB/m_voip-trace-for-cube.html`
