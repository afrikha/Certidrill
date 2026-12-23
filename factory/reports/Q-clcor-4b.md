# Q-clcor-4b — 55 questions, CLCOR domain `gateways` (2026-12-23)

Files: `content/clcor/questions/gateways/clcor-4b-*.yaml`. English only, all draft.

| Objective | Questions |
|---|---|
| 4.2.1 | 13 |
| 4.2.2 | 10 |
| 4.2.3 | 9 |
| 4.2.4 | 8 |
| 4.3.1 | 15 |

- Types: single 40, multi 9, dragdrop 4, ordering 2 (as asked). Difficulty: easy 14, medium 27, hard 14. Exhibits: 29, all of 15 lines or fewer.
- Positions of the right answer (single): a 10, b 11, c 10, d 9. The right answer is the longest option in 3 of 40.
- Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-4b-` → `55 files, 0 problem(s)`.
- The translation rules and the regular expressions of the SIP profiles were replayed with a short script (converted to Python), not on a router.
- Compared with the 55 stems of `clcor-4a-`. Closest pairs, with different decisions: `tr-only-one-rule-applies` (one rule for the whole change) and `tr-order-specific-first`; `tr-reject-both-forms` (pattern) and `tr-block-caller` (command); `dp-group-ignores-new-peer` and `dp-group-all-down`; `dp-order-sip-inbound` and `dp-order-pots-inbound`.

## Sources read

`www.cisco.com` with WebFetch, which returns extracts: check the wording before quoting. `CB/`, `SG/`, `SD/`, `TD/` are the short forms of R-cisco-30.

- 4.2.1: note 211306 (both parts), `CB/m_cube-dp`, `CB/m_voi-inbnd-dp-match-uri`, note 220380 (trusted list), `TD/ios-xml/ios/voice/vcr4/vcr4-cr-book/vcr-s5.html` (first 100,000 of 172,864 characters), note 14081 (not cited).
- 4.2.2: notes 61083, 64020, 211306.
- 4.2.3: `CB/m_voi-sip-param-mod`. 4.2.4: `CB/m_voi-cube-multi-tenants`, 211306 (order of the binds).
- 4.3.1: `CB/m_transcoding`, `SG/` chapter_01011 (media resources) and chapter_01100 (conference bridges, not cited), software MTP chapter of the ISR 4000 guide (IOS XE 17), `TD/ios-xml/ios/voice/cminterop/configuration/15-mt/cminterop-15-mt-book/vc-enh-confr-vgr.html` (IOS 15M&T, first 100,000 of 216,703 characters), T1/E1 NIM guide (not cited).

## Doubts

1. **Registered name of a DSP farm profile, hardware MTP and packetization, mixed codecs in a conference**: the reference is the IOS 15M&T guide. The Unified CM 15 pages read don't repeat these facts; the NIM guide confirms the mixed codecs and G.711 only for a hardware MTP. Questions `mr-name-mismatch`, `mr-different-packetization`, `mr-router-without-dsp`, `mr-mixed-codec-conference`.
2. **Host before user in a URI match** (`dp-uri-host-before-user`): note 211306 gives the list host, user, tel, full URI, and an example where the host wins. The same note also has a sentence that puts the full URI first. The question only uses host against user.
3. **`\+?` in a translation rule** (`tr-reject-both-forms`): the notes document `?` (zero or one time) and the backslash separately, not this combination.
4. **Parentheses in SIP profiles** (`sp-regex-parentheses`): the page shows them without a backslash in all its examples, but has no sentence on it.
5. **`tls-profile` with a tenant listen port**: the page requires it in one place and gives a non-secure port in another. No question uses it.
6. **Media resource list of a conference** (`mr-device-list-wins`): the stem says that Unified CM uses the list that applies to the phone that starts the conference. The page only gives the precedence of the device over the device pool.
7. **`dp-max-conn-503`**: the exhibit paraphrases the log line. Its other fields are a summary, not a `show` output. The same is true of all the exhibits called "summary".
8. Left out: cause 188, order of KPML and `rtp-nte`, POTS digit stripping with an outgoing profile, number of rules in a table, resources in no media resource group, precedence between SIP profiles of several levels (not on the SIP profile page).

## Access

- **Two slips on `www.cisco.com`**: the WebFetch of note 64020 went out with a shell command (`ls`), and the first WebFetch of `vcr-s5.html` with another one (`echo`), in the same message. Every other fetch of that site was alone, with no `curl`.
- No refusal, no page instruction addressed to an AI seen in the extracts, no git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Nothing wrong was found. These tested points are missing from the chapters:

- **41-dial-peers**, section `inbound-matching`, after "**A URI beats a number.**": add that, between two URI classes, a match on the host comes before a match on the user, and that `voice class uri sip preference` changes this. After "doesn't support a VRF": add that CUBE first keeps only the inbound dial peers of the VRF where the call arrived. Source: https://www.cisco.com/c/en/us/support/docs/voice/ip-telephony-voice-over-ip-voip/211306-In-Depth-Explanation-of-Cisco-IOS-and-IO.html
- **41-dial-peers**, section `diagnosis`, table of symptoms: add `max-conn`, the limit of calls on a dial peer; CUBE answers 503 itself above it. Same source.
- **42-translation-rules-sip-profiles-tenants**, section `rule-order`, "A rule can also ask for a numbering type or plan": add the test with `type national`, the debug message `type didn't match`, and `// // type unknown national`, which changes the type only. Source: https://www.cisco.com/c/en/us/support/docs/voice/call-routing-dial-plans/64020-number-voice-translation-profiles.html
- **42-translation-rules-sip-profiles-tenants**, section `sip-profiles`, "Each rule says: request or response, which method": add that `request ANY` doesn't cover responses, the insertion with `rule before 2`, and that numbered and unnumbered rules can't be mixed. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/m_voi-sip-param-mod.html
- **42-translation-rules-sip-profiles-tenants**, section `tenants`, "Without any bind, the source address is that of the interface chosen by the routing table": add that a bind changes the source address, not the way out, so a capture on a loopback stays empty (note 211306). Add the listen port of a tenant (from IOS XE 17.8.1a): bind required, no active call, unique pair of port and interface, and only the dial peers of the same tenant are considered. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/m_voi-cube-multi-tenants.html
