# Q-clcor-2b — questions, CLCOR, domain endpoints (2026-12-23)

54 questions in `content/clcor/questions/endpoints/`, prefix `clcor-2b-`, English only, status draft.

| Objective | Questions | single | multi | dragdrop | ordering |
|---|---|---|---|---|---|
| 2.2.2 | 16 | 11 | 3 | 1 | 1 |
| 2.2.3 | 10 | 7 | 2 | 1 | 0 |
| 2.2.4 | 10 | 8 | 1 | 1 | 0 |
| 2.3.1 | 18 | 13 | 3 | 1 | 1 |

- Difficulty: 12 easy, 28 medium, 14 hard. Exhibits in 31 questions.
- Correct answer is the longest option in 6 of 39 `single` questions; positions a 10, b 11, c 9, d 9.
- `CERT=clcor npx tsx factory/validate.ts --prefix clcor-2b-`: `54 files, 0 problem(s)`.
- Compared with the batches 1a, 2a, 3a, 3b and 4a present at the time. Batch 4a also has DTMF questions: 2b leaves double digits and the evidence of each method to 4a. On payload type 97, 4a asks for the cause and 2b for the solutions; on different payload types, 4a asks for the command and 2b for the side that sends the wrong number. Batches 1b, 1c and 4b weren't there yet: compare their SRTP and SIP profile questions with 2b.

## Sources

- RFC 3261, 3264, 3515, 3551, 3891, 4568, 4730, 4733, 5589, 6184 and 8866, read in part (text files from rfc-editor.org).
- `www.cisco.com` with WebFetch, which returns extracts: CUBE guide 17.6 and later (delayed to early offer, SRTP-RTP, DTMF relay, REFER, mid-call signaling, SIP registration, basic SIP); IOS SIP guide 15M&T (multiple registrars); tech notes 200412, 118708, 116392, 220670 and 116232; alarm definitions of release 14; SIP line messaging guide 12.0; autoregistration chapter of release 15; troubleshooting chapter of the 7800 phones.

## Doubts

1. **Release of some sources.** Alarm reasons are read in release 14 (names used, never numbers). The rule that third-party SIP devices can't use TLS (`reg-third-party-tls`) is in the release 14 alarms and the 12.0 messaging guide; no release 15 page was read. The digest user that identifies a third-party device (`reg-shared-digest-user`) has the same sources.
2. **`credentials` and realm** (`reg-cube-realm-mismatch`, `reg-cube-no-register-sent`): the rule is in the IOS 15M&T guide. The CUBE 17.6 chapter shows `registrar` but doesn't describe `credentials`. The entry of the voice command reference couldn't be read (page cut before it).
3. **SIP INFO and DSP** (`dtmf-info-with-transcoder`): from a footnote of the CUBE table ("for calls that do not involve DSP resources"). The table itself was only partly readable in the extract.
4. **Media Termination Point Required** and **Early Offer support for voice and video calls** are distractors in `hold-inactive-step-missing`. The first label wasn't checked on a page of release 15.
5. **KPML and `rtp-nte` together**: no question depends on the order. The DTMF page of the CUBE guide contains both statements: an out-of-band method comes first in the priority list, and CUBE "relies on" `rtp-nte` to receive digits when KPML is also negotiated.
6. Page titles of the CUBE chapters follow the title pattern that WebFetch returned. For the mid-call chapter, only the chapter name was returned.
7. SIP, SDP, capture and configuration extracts are written for the questions; they aren't copies of real traces.

## Access

- **One slip**: the first WebFetch of tech note 220670 (a wrong address, answered 404) went out with a shell command in the same message. Every other `www.cisco.com` fetch was alone, and there was no `curl` on that site.
- No refusal. No page instruction addressed to an AI was seen in the extracts. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- **Chapter 25**, section `dtmf-negotiation`: "If several methods are configured and the other side accepts them, CUBE prefers an out-of-band method (`sip-notify`, `sip-kpml`), then `rtp-nte`." To correct for KPML (already in the pipeline notes): with KPML and NTE both negotiated, CUBE uses NTE to receive digits. Sources: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/dtmf-relay.html and https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-border-element/200412-DTMF-Relay-and-Interworking-on-CUBE.html
- **Chapter 25**, section `dtmf-methods`: to complete after "A provider that sends only INFO needs an interworking on CUBE." CUBE accepts INFO without configuration and converts it to `rtp-nte` from IOS XE 16.6.1, only in calls without DSP. Source: the same `dtmf-relay.html`.
- **Chapter 25**, section `transfer`: to complete after "The REFER goes to the other side, which makes the new call". CUBE replaces the host of `Refer-To` by its own address, unless `referto-passing` is configured. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/m_voi-cub-sip-dyn-refer-handling.html
- **Chapter 24**, section `srtp`, or chapter 25, section `transfer`: `supplementary-service media-renegotiate` isn't taught. Cisco requires it when a leg changes from RTP to SRTP during the call. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/m_voi-srtp-rtp-int.html
- **Chapter 26**, section `cube`: "This service needs the local registrar of CUBE (`registrar server` under `voice service voip` and `sip`), and dial peers, as calls do." To complete: the dial peer toward the phones needs `session target registrar`. The table line "No registrar configured" should name `registrar server`. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/cube_m_sip-registration-in-cube.html
- **Chapter 26**, section `cube`: "`credentials`: the number to register, and the answer to the challenge of the registration." To complete: without it, a number that belongs to no POTS dial peer isn't registered. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/sip/configuration/15-mt/sip-config-15-mt-book/voi-sip-multi-trunks.html
- **Chapter 26**, section `unified-cm-reasons`: to complete with third-party SIP devices: identified by their digest user, one user per device (reason UniqueDeviceForUserNotFound), UDP or TCP only. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/err_msgs/14_x/ccmalarms14.html
- **Chapter 26**, section `trust-lists`: "Cisco's note gives no method to do it remotely." True for note 116232, but note 117598 describes `utils itl reset` (search extract, page not opened): to check. Source: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-callmanager/117598-technote-itl-00.html
