# Q-clcor-4a — 55 questions, CLCOR domain `gateways` (2026-12-23)

Files: `content/clcor/questions/gateways/clcor-4a-*.yaml`. English only, all draft.

| Objective | Questions |
|---|---|
| 4.1.1 | 9 |
| 4.1.2 | 12 |
| 4.1.3 | 9 |
| 4.1.4 | 15 |
| 4.1.5 | 10 |

- Types: single 39, multi 9, dragdrop 4, ordering 3 (task: 40 / 9 / 4 / 2).
- Difficulty: easy 13, medium 28, hard 14. Exhibits: 30, all of 15 lines or fewer.
- Positions of the right answer (single): 10 / 10 / 10 / 9. The right answer is the longest option in 4 of 39.
- Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-4a-` → `55 files, 0 problem(s)`.
- The translation rules in the options of `tr-remove-middle-digits`, `tr-missing-caller-id`, `tr-order-specific-first` and `tr-dd-requirement-rule`, and two others, were replayed with a short script (regular expressions converted to Python), not on a router.
- No question of `clcor-4b-` was present when this batch was finished: compare `4.1.4` with `4.2.1` and `4.1.2` with `4.2.2` in the review.

## Sources read

`www.cisco.com` with WebFetch, which returns extracts: check the wording before quoting.

- `CB/` (CUBE guide, IOS XE 17.6 onwards): `m_cube-dp`, `m_voi-negt-aud-code`, `m_cube-codec-basic`, `dtmf-relay`, `multiple-server-groups`, `m_oodo-ping-group`, `configure-and-troubleshoot-dns-lookup-on-cube`, `m_multiple-outbound-dial-peer`.
- Tech notes 211306, 61083, 64020, 200412, 14072.
- "Dial Peer Features and Configuration" (IOS XE 3S, PDF; its text was extracted from the copy that the tool saved): digit stripping, `forward-digits`, `prefix`, two-stage dialing, hunting, variable-length matching. It is old, but it is the only page read with the full rules for POTS.
- RFC 4733 and RFC 2782 (`curl`).

Reference titles come from the extracts. Four CUBE chapters give only a long browser title; the chapter name is used.

## Doubts

1. **`direct-inward-dial` by default.** Note 211306 says that it is the default on POTS dial peers; the 3S guide says that a router works in two stages unless configured otherwise. The question shows `no direct-inward-dial` in its exhibit.
2. **`direct-inward-dial` on dial peer 0.** Note 211306: enabled; note 14072: disabled. Not used.
3. **Incoming translation profile before the outbound choice.** Neither note states it in one sentence in the extracts read. `tr-incoming-changes-outbound-match` gives this fact in the stem.
4. **Members of a dial-peer group.** The CUBE page (extract) says that the call goes to one member, without trying the others. The question only uses "all members unavailable: the call is disconnected". Chapter 41 doesn't speak of this.
5. **Codec lists and transcoder.** The page doesn't say what CUBE does when the filtered list is empty and a transcoder is present. No option rests on it.
6. **`codec transparent`.** The CUBE page says that the offer passes unfiltered and that filtering applies to the answer. `codec-transparent` rests on this page only.
7. Points left out because the C- reports list them as doubts: KPML against `rtp-nte`, OPTIONS response codes, detection time, cause 188, number of rules in a table, SIP code for a codec mismatch, POTS stripping together with an outgoing profile.
8. Exhibits are configurations and summaries written for the questions; the tables of states aren't real `show` output.

## Access

- **One slip**: the WebFetch of `15-2mt/voi-out-of-dialog.html` went out with a shell command (an `echo`) in the same message. Every other `www.cisco.com` WebFetch was alone. No `curl` on that site.
- No refusal, no page instruction addressed to an AI seen in the extracts, no git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Nothing wrong was found. These tested points are missing from the chapters:

- **41-dial-peers**, section `patterns`: after "`$` | End of the number", say that without `$` a pattern also matches a longer number (555 matches 5557000). In the paragraph on "the router works in two stages", say that the call is placed at the first match, without waiting for a longer pattern. In "This is the default order, shown as `dial-peer hunt 0`", add that value 2 puts the preference before the longest match. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/dialpeer/configuration/xe-3s/vd-xe-3s-book/vd-dp-feat-cfg.pdf
- **41-dial-peers**, section `outbound-matching`, "Their patterns are ignored, but each still needs one to be operational": add that the call is disconnected if all members are unavailable, and that a group in `shutdown` gives back the ordinary search. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/m_multiple-outbound-dial-peer.html
- **42-translation-rules-sip-profiles-tenants**, section `profiles`, "The profile can be attached to a dial peer, a voice port, a trunk group of ISDN circuits, or globally for incoming VoIP calls": add that the incoming profile of a voice port overrides that of its trunk group. Source: https://www.cisco.com/c/en/us/support/docs/voice/call-routing-dial-plans/64020-number-voice-translation-profiles.html
- **43-codecs-dtmf-redundancy**, section `codec-list`, "Such a list is for audio only": add that repacketization isn't supported with a list, and one sentence on `codec transparent`. Sources: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/m_voi-negt-aud-code.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/m_cube-codec-basic.html
- **43-codecs-dtmf-redundancy**, section `dtmf-config`: add that the SIP keywords of `dtmf-relay` appear only after `session protocol sipv2`. Section `redundancy-choice`, "To stop earlier, for example on 404, add `huntstop 1 resp-code 404` to the group": add that the router then goes to the next matching dial peer. Sources: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-border-element/200412-DTMF-Relay-and-Interworking-on-CUBE.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/multiple-server-groups.html
