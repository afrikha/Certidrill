# Q-clhct-1b — questions, Hybrid Calendar and certificate-based Local Gateway

Date: 2026-12-23. 47 questions in `content/clhct/questions/config/`, prefix `clhct-1b-`, English only, all draft.

| Objective | Questions | single | multi | dragdrop | ordering |
|---|---|---|---|---|---|
| 1.3.1 | 17 | 12 | 3 | 1 | 1 |
| 1.4.1 | 30 | 22 | 5 | 2 | 1 |

- Difficulty: 12 easy, 23 medium, 12 hard. Exhibits: 19 questions.
- Correct positions of the `single` questions: a 8, b 9, c 8, d 9. The correct answer is the longest option in 9 of 34.
- Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-1b-` → `47 files, 0 problem(s)`.

## Pages read

All `https://help.webex.com/en-us/article/<id>`, with `curl` (200): `n6cwujdb`, `niqovwv`, `m2az0i`, `qtrehbb` (Hybrid Calendar); `jr1i3r`, `n0xb944`, `t9xctu`, `b2exve`, `cd6d84`, `WBX9000008850`, `ndiofhf`, `yp8gwt` (Local Gateway). Also RFC 2782, the Microsoft page of `Set-CalendarProcessing` (effects of the room mailbox settings; `lib/vendors.ts` refuses this path as a reference, so the question cites the Webex page only), and one page of www.cisco.com (CUBE SIP profiles, `m_voi-sip-param-mod.html`).

## Doubts and choices

- **Names of the SDP lines in SIP profiles** (`lg-private-address-in-response`): the CUBE page lists `Connection-Info` and `Audio-Connection-Info` but doesn't say in words that the first is the session line `c=` and the second the line `c=` of the audio part. The four options don't ask for this difference: they differ by request or response, by direction, and by SDP or SIP header. Only the explanation relies on it.
- **SRV trunk certificate** (`lg-srv-name-missing`, `lg-add-second-gateway`): the names of the A records are "optional" on `jr1i3r` and "required" on `n0xb944`. The questions only use the SRV name, which both pages require.
- **SRV priority** (`lg-srv-backup-gateway`): the Webex page says that priority and weight influence the distribution; the exact rule comes from RFC 2782.
- **Consent in Microsoft 365**: `n6cwujdb` names Global Administrator or Privileged Role Administrator, `niqovwv` only Global Administrator. The second role isn't used as a distractor.
- **Default site for `@webex`** when the user has another preferred site: detailed in the Google section only. No question.
- **Client authentication usage** of the certificate, automatic move from the connector ("once a day" or "once an hour"), numbers of invitees: not used.
- **Google address `@group.calendar.google.com`** (`hc-google-resource-address`): the Webex page gives the only accepted format, `@resource.calendar.google.com`. The other form wasn't checked on a Google page in this task.
- The trusted list, ISDN loopback dial peers, SRTP suite and source interface are in the batch `clhct-1c-`: no question here.

## Chapter to complete / correct

Nothing is wrong in chapters 13 and 15. Optional additions:

- **13**, "Sign in to Microsoft 365 with an account that can authorize such an application, for example a **Global Administrator**": a Privileged Role Administrator can do it too (`https://help.webex.com/en-us/article/n6cwujdb`).
- **13**, section `users-rooms`: the CSV file with the attribute `preferredWebExSite` associates the Personal Rooms of many users at once (same page).
- **14**, "This part of the configuration is almost the same for both types": for the certificate-based trunk, the guide asks for the global `stun flowdata` commands and `stun usage firewall-traversal flowdata` only behind NAT (`https://help.webex.com/en-us/article/jr1i3r`).
- **15**, "if Webex no longer answers, the dial peer goes to busyout": an answer 503 or 505 has the same effect, while 400 and the other codes count as valid answers (`https://help.webex.com/en-us/article/yp8gwt`).
- **15**: not in the chapter, used by one question each: the CUBE high availability pair, seen as one Local Gateway (`https://help.webex.com/en-us/article/ndiofhf`), and `pass-thru headers unsupp` for location headers (`https://help.webex.com/en-us/article/jr1i3r`).

## Access and rules

- One www.cisco.com WebFetch, but **sent in the same message as a local shell command**: a breach of the rule "alone in its message". It wasn't repeated.
- No refusal (401, 403, 429). No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
