# Q-clcor-3e — questions 3.5.2, 3.5.3, 3.6.1 and 3.6.2 (2026-12-23)

53 questions in `content/clcor/questions/callcontrol/`: 3.5.2 = 10, 3.5.3 = 13, 3.6.1 = 14, 3.6.2 = 16. Types: single 38, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 27 medium, 13 hard. 22 exhibits. Right answers of the singles: a 9, b 10, c 9, d 10.

Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-3e-`, 0 problem. Correct answer strictly the longest option in 5 of 38 singles, 12 with ties.

## Sources read

- `developer.cisco.com` (curl, complete text): AXL (overview, authentication, developer guide, FAQ), UDS (developer guide, user and device resources, status codes, authentication), RisPort70, PerfMon, Control Center Services, Log Collection, CDRonDemand, serviceability FAQ, WebDialer (guide, authentication), JTAPI overview.
- `www.cisco.com` (WebFetch, extracts): SIP integration guide 15 of Unity Connection (chapters 00, 01, 010, 011), administration guide 15 (users, user attributes, telephony integration, message storage, user settings), troubleshooting guide 15 (message lamps, call transfers), Unified CM security guide 15 (SIP trunk), technical note 200504.
- RFC 3842 (message summary) and RFC 5806 (Diversion).

The exhibits (logs, INVITE, NOTIFY, TLS exchange, tables of settings) are constructed examples, not captures. No request was run against a real cluster.

## Doubts

- `sip-pilot-unreachable`: the integration guide says that the calling search space of the pilot must include the partition of the pilot. The fast busy tone when it is missing comes from chapter 38, not from a page read.
- `mwi-stays-on`: the lamp after a hang-up depends on a playback setting of the user. The stem gives this setting.
- `sip-tls-unknown-ca`: the meaning of the alert is in technical note 200504, written before release 15. The store (CallManager-trust) is confirmed by the integration guide 15.
- `auth-dd-rights-per-interface`: Cisco's pages call **Standard EM Authentication Proxy Rights** a role on one page and a group on another. The stem says "role or group". Additional roles for AXL aren't tested.
- `sip-digest-both-sides`: the settings of the two sides are documented; no page describes the complete exchange.
- `cap-axl-default-schema`: the accepted versions are in the exhibit, and 12.0 as the version applied by Unified CM 15 is in the AXL guide.
- Titles: the chapter names of the security guide and of a few DevNet pages are as displayed in the page text or in the search results; the title of the security guide page doesn't name its chapter.
- Not asked: default state of the AXL service, UDS access to `users` without credentials (it can be configured since 11.5), UDS success codes, headers sent by Unity Connection, mixed mode, answer of AXL to an expired session, effect of each of the REFER and Replaces boxes.

## Neighbouring batches

At the last check, 3a, 3b and 3c had files, 3d (3.5.1) and 3f (3.6.3) none: their drafts couldn't be compared. Possible neighbours: `cap-dd-serviceability`, `cap-axl-fits` and `auth-webdialer-no-password-in-page` with 3.5.1; `sip-diversion-missing` with 3.6.3. The rerouting calling search space of the trunk is left to `clcor-3a-voicemail-rerouting`.

## Access

- Each `www.cisco.com` WebFetch was alone in its message; no curl there. No refusal. A few guessed addresses on `developer.cisco.com` answered 404.
- No instruction to an AI seen in the pages. No git, no page saved in the repository.

## Chapter to complete / correct

No error found in chapters 37 and 38. Optional additions, because questions use them:

- Chapter 37, `authentication`, after "Send it back in the next requests, in place of the password.": with UDS, the sign-in cookie is valid only with the node that returned it. Source: https://developer.cisco.com/site/user-data-services/overview/authentication/
- Chapter 37, `authentication`, after "AXL refuses to remove a user who has a higher rank.": rank 1 is the highest, and the refusal is a `500` with a `faultstring`, not a `401`. Source: https://developer.cisco.com/docs/axl/axl-developer-guide/
- Chapter 37, `axl-limits`, after "gives the number of the next change that it expects": it also gives the queue ID. A restart of the AXL service creates a new queue, and a complete read is then necessary. Same source.
- Chapter 37, `serviceability`, after "RisPort70 limits the requests per minute.": one answer contains 2,000 devices at most, and nothing says that it was cut. Source: https://developer.cisco.com/docs/sxml/risport70-api/
- Chapter 37, `call-control`, after "`endCallSoap` ends the call.": with an authorization code, WebDialer reports a success even if the code is missing. Source: https://developer.cisco.com/docs/webdialer/
- Chapter 37, `serviceability`, after "configure Unified CM to push them to the billing server instead.": name the CDR Repository Manager. Source: https://developer.cisco.com/site/sxml/help/faq/
- Chapter 38, `mailbox`, after "A later change of the template doesn't change users who already exist.": a change in the class of service itself applies to its present members. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/connection/15/administration/guide/b_15cucsag/b_15cucsag_chapter_010.html
- Chapter 38, `sip-options`, after "**Digest authentication** is another option: a name and a password.": it is enabled in the trunk security profile, and with **Authenticate with SIP Server** in the port group. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/connection/15/integration/cucm_sip/b_15cucintcucmsip/b_15cucintcucmsip_chapter_010.html
