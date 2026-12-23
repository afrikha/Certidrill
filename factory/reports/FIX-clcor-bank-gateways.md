# FIX-clcor-bank-gateways — correction pass, question bank, domain `gateways` (2026-12-23)

110 questions reread (55 `clcor-4a-`, 55 `clcor-4b-`). 59 files changed: 6 in their text, 57 in a reference title or reference list (4 files have both). No answer key changed. Checks: `factory/validate.ts` on the two prefixes → 55 and 55 files, 0 problem(s); `content:validate -- --cert clcor` → 1102 question files, 0 problem(s), 0 warning(s). The correct option is the longest in 7 of the 79 `single` questions.

`CB/` = `https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/`; `TN/` = `https://www.cisco.com/c/en/us/support/docs/`.

## Changed files: text

- `clcor-4a-codec-class-restrictions`: options a and b replaced. "Video codecs aren't supported in the list" is contradicted by another chapter, whose example has a `video codec` line. Option b is now "The inbound and outbound dial peers can have different lists" (right), option a is a new wrong option. The answer stays b, c. CB/m_voi-negt-aud-code.html, CB/m_cube-codec-basic.html
- `clcor-4a-sg-round-robin-ignores-preference`: a preference of 10 in option b replaced by 5, because the page doesn't confirm that 10 is accepted in a server group. CB/multiple-server-groups.html
- `clcor-4b-sp-dd-checks`: `show running-config | section profiles 10` replaced by `show running-config | section voice class sip-profiles`, which matches the configured lines. CB/m_voi-sip-param-mod.html
- `clcor-4b-mr-mtp-none-free`: the stem now sets both service parameters (**Fail Call If MTP Allocation Fails** and **Fail Call If Trusted Relay Point Allocation Fails**) to False and says that the cluster has no transcoder; explanations adapted. Without this, a transcoder can be allocated instead of the MTP. https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_01011.html
- `clcor-4b-mr-name-mismatch`: a reference added, which settles the doubt of Q-clcor-4b on the registered name ("Device name in Cisco UCM"). https://www.cisco.com/c/en/us/td/docs/routers/access/isr4400/software/configuration/xe-17/isr4400-sw-config-xe-17/support_for_software_media_termination_point.html
- `clcor-4b-tr-reject-both-forms`: rewritten. The answer no longer depends on `\+?`, a combination that no page read shows. The question asks which second rule to add after `rule 1 reject /^\+15550166$/`; the answer is still c. TN/voice/call-routing-dial-plans/64020-number-voice-translation-profiles.html, TN/voice/ip-telephony-voice-over-ip-voip/211306-In-Depth-Explanation-of-Cisco-IOS-and-IO.html (search from top to bottom)

## Changed files: full page title only

Titles completed with the name of the book: "Cisco Unified Border Element Configuration Guide - Cisco IOS XE 17.6 Onwards - <chapter>", "Cisco Unified Communications Manager and Interoperability Configuration Guide, Cisco IOS Release 15M&T - Configuring Conferencing and Transcoding for Voice Gateway Routers", "Cisco 4000 Series ISRs Software Configuration Guide, Cisco IOS XE 17 - Support for Software Media Termination Point". The URLs didn't change; they are in each file.

- `clcor-4a-` codec-class-not-applied, codec-class-restrictions, codec-default-g729, codec-delayed-offer, codec-force-g729, codec-offer-all, codec-order-of-offer, codec-transparent, codec-two-legs-different, dp-dd-command-roles, dp-group-all-down, dp-pattern-map, dtmf-asymmetric-payload, dtmf-dd-capture-evidence, dtmf-different-legs-normal, dtmf-double-digits, dtmf-inband-tones-to-events, dtmf-no-relay-g729, dtmf-payload-97-fax, ka-faster-return, ka-group-one-member-down, red-dd-method-choice, red-two-networks, sg-huntstop-next-dial-peer, sg-responses-next-server, sg-round-robin-ignores-preference, srv-order-of-hosts, srv-port-skips-lookup, srv-static-missing-address
- `clcor-4b-` dp-order-sip-inbound, dp-provider-on-wrong-inbound, dp-vrf-filters-inbound, mr-cube-needs-lti, mr-cube-transcoder-limits, mr-different-packetization, mr-encrypted-pass-through, mr-mixed-codec-conference, mr-name-mismatch, mr-no-session-left, mr-profile-does-nothing, mr-router-without-dsp, sp-allowed-changes, sp-dd-checks, sp-hold-reinvite, sp-inbound-changes-dial-peer, sp-inbound-not-enabled, sp-insert-rule-before, sp-regex-parentheses, sp-sdp-change-not-remembered, sp-server-header-in-responses, ten-change-closes-connections, ten-inbound-wrong-tenant, ten-listen-port-conditions, ten-order-bind, ten-registered-not-applied, ten-system-keyword, ten-two-accounts

## Doubts settled, no change needed

- Server group: the page says that the default and highest preference is zero, so the lowest number is first. This also settles the doubt of QZ-clcor-43; the sentence of chapter 43 is right. CB/multiple-server-groups.html
- Codes that make a server group hunt (404, 500, 503) or not (480, 486, 600), and `huntstop` followed by the next dial peer: confirmed, same page.
- Keepalive: one profile with different binds isn't supported; the dial peer is busied out only when all members fail; the three values on one line are documented. CB/m_oodo-ping-group.html
- DTMF: digit-drop on the inbound dial peer, in-band conversion with G.711 end to end, payload types: confirmed. CB/dtmf-relay.html, note 200412
- Inbound match order for SIP and POTS, host before user, VRF filter from 16.3.1, bind order, 503 after `max-conn`, dial peer 0: confirmed in note 211306. Order of translation profiles: notes 211306 and 64020.
- SIP profiles (mandatory headers can only be modified, INVITE and REINVITE, `rule before`), tenants (`system`, listen ports from 17.8.1a, connections closed by a change), LTI transcoder and its limits: confirmed in the CUBE guide.
- Patterns, translation results, subnets and exhibits recomputed: no other error. No pair with the same objective and the same decision, no opposite answers.

## Not confirmed / left as is

- Order between KPML and NTE when both are offered: the pages still disagree. No question depends on it.
- Default of `direct-inward-dial`: the sources differ. The exhibits show the setting.
- A dial-peer group with only some members down: the page describes only the case where all are down, which is the one asked.
- `clcor-4b-mr-device-list-wins`: the rule for conferences is given in the stem.
- The title of the voice command reference (chapter S5) wasn't checked again.

## Priority for the human review

- `clcor-4a-codec-class-restrictions`: two chapters of the same guide disagree on video codecs. The question no longer uses the point.
- `clcor-4b-mr-mtp-none-free`: the call that connects without its MTP follows from the two parameters set to False; check the new stem.
- `clcor-4b-tr-reject-both-forms`: rewritten question.

## Chapter to complete / correct

Nothing beyond the Q- and QZ- reports.

## Access and rules

- **One rule slip**: two www.cisco.com fetches (two parts of note 211306) went in the same message. Every other fetch for this domain was alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI in the extracts (WebFetch returns extracts, not full pages). No git, no sub-agent, no page saved in the repository.
