# C-clcor-7 — course chapters 310, 41, 42, 43 (2026-12-23)

| File (`content/clcor/course/chapters/`) | Objectives | Words |
|---|---|---|
| `310-ldap-users-rbac.en.md` | 3.7.1, 3.7.2 | 2,167 |
| `41-dial-peers.en.md` | 4.1.4, 4.2.1 | 2,159 |
| `42-translation-rules-sip-profiles-tenants.en.md` | 4.1.2, 4.2.2, 4.2.3, 4.2.4 | 2,166 |
| `43-codecs-dtmf-redundancy.en.md` | 4.1.1, 4.1.3, 4.1.5 | 2171 |

Check: `npx tsx factory/check-cert.ts clcor <4 ids>`: 0 problem. The translation rules shown were replayed with a short script (regular expressions converted to Python), not on a router. The mask, rank and codec tables were checked by hand.

## Doubts (question writers: no question may depend on these)

- **DTMF, several methods at once.** The CUBE guide (`CB/dtmf-relay.html`) says that an out-of-band method (`sip-notify`, `sip-kpml`) comes before `rtp-nte`. The tech note 200412 says that with KPML and NTE both negotiated, the gateway uses NTE and doesn't subscribe to KPML. Chapter 43 gives no order. **Chapter 25 (section `dtmf-negotiation`) states the CUBE guide's order**: see below.
- **Busyout dial peer and hunting.** The older OPTIONS page says that calls fail over to another dial peer with the same pattern, and are rejected if there is none. The tech notes 211306 and 217860 describe a call that fails with cause 188. 217860 is a defect (CSCvz80171) in some releases, with server group and keepalive together. No question on cause 188.
- **OPTIONS answers.** "No answer, 503, 505 = down, everything else = up" is written on the 15.2M&T page. The IOS XE 17.6+ page gives the same timers but doesn't list the codes.
- **Time to detect a failure.** No page gives a total time: don't ask for `up-interval` × `retry`.
- **LDAP server unreachable.** No page read says what happens to end user sign-in, nor if a password is cached. The chapter only says where each credential is checked.
- **Local end user (or converted user) while LDAP authentication is on.** No page read says where this password is checked.
- **Authentication search base.** That it must cover the users of every agreement follows from the meaning of the field (one base per authentication page) and from older Cisco advice seen in a search extract. The release 15 page doesn't say it in these words.
- **`sAMAccountName`** as the usual user ID attribute for Active Directory comes from a search extract, not from a page opened.
- **Number of rules in a translation rule table.** The old note 64020 says 15. Not in the chapter: may be out of date.
- **POTS digit stripping and an outgoing translation profile together.** The order isn't on the pages read. Not taught.
- **`REINVITE`.** The CUBE guide's text says `REINVITE`, its example `RE-INVITE`. Don't make the spelling decide.
- **SIP rejection code for a codec mismatch on CUBE.** The CUBE codec pages don't give it. The chapter says "usual SIP answer" (488, RFC 3261, not reopened).
- **`show sip-ua register status`** may not reflect tenant registrations (CSCvf28730, tech note 211306).
- **Toll fraud check.** The pages say that an untrusted call is silently discarded. They don't say what the debugs show, so no question on that.
- **`show` and `debug` extracts** are shortened and rebuilt on the format of the command references. Columns can differ by release.

## Sources read (WebFetch extracts; short forms of R-cisco-30)

- 310: `SG/` chapter_011011; `AG/` chapters 010 (user access), 011 (end users), 010010 (credential policies); `SD/unified-communications/unified-communications-manager-callmanager/215437-configure-cucm-for-secure-ldap-directory.html`; IM and Presence configuration guide 15, chapter_0110 (Convert to Local User).
- 41: `SD/voice/ip-telephony-voice-over-ip-voip/211306-In-Depth-Explanation-of-Cisco-IOS-and-IO.html` (both parts); `CB/m_cube-dp.html`; `CB/m_voi-inbnd-dp-match-uri.html`; `SD/unified-communications/unified-border-element/220380-cisco-guide-to-harden-cisco-unified-bord.html`; `TD/ios-xml/ios/voice/vcr4/vcr4-cr-book/vcr-s5.html`; `TD/ios-xml/ios/debug/command/s1/db-s1-cr-book/db-v1.html` (first part); `SD/voice/h323/14081-voip-debugcalls.html`.
- 42: `SD/voice/call-routing-dial-plans/61083-voice-transla-rules.html` and `64020-number-voice-translation-profiles.html`; `CB/m_voi-sip-param-mod.html`; `CB/m_voi-cube-multi-tenants.html`; 211306.
- 43: `CB/m_voi-negt-aud-code.html`; `CB/m_cube-codec-basic.html`; `CB/dtmf-relay.html`; note 200412; `CB/multiple-server-groups.html`; `CB/m_oodo-ping-group.html`; `CB/configure-and-troubleshoot-dns-lookup-on-cube.html`; note 217860; https://www.cisco.com/en/US/docs/ios-xml/ios/voice/cube_sipsip/configuration/15-2mt/voi-out-of-dialog.html.

The `voice class uri` match order Via, Request, To, From is the same in 211306 and `CB/m_cube-dp.html`.

## Rule slips and access

- **Git: one slip.** A `git status --short` ran in the first batch of commands, before the rule file was read. Read-only, nothing changed, not repeated.
- **`www.cisco.com`: one slip.** The WebFetch of note 215437 went out with a WebSearch in the same message. Every other fetch of that site was alone. No `curl`.
- No refusal, no page with an instruction to an AI in the extracts, no sub-agent, no page saved.

## Chapter to complete / correct

- Chapter 25, `dtmf-negotiation`: "If several methods are configured and the other side accepts them, CUBE prefers an out-of-band method (`sip-notify`, `sip-kpml`), then `rtp-nte`." Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/dtmf-relay.html. Contradicted for KPML by https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-border-element/200412-DTMF-Relay-and-Interworking-on-CUBE.html. Decide, or limit the sentence to `sip-notify`, on which both pages agree.
- `course.yaml`: `references: []` for the four chapters; the pages above can fill it.
