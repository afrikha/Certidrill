# Q-clhct-2b — 30 questions, CLHCT domain `cloudmgmt` (2.2.1, 2.2.2)

Date: 2026-12-23. Files: `content/clhct/questions/cloudmgmt/clhct-2b-*.yaml`, English only, all `draft`.

| Objective | Questions | Subjects |
|---|---|---|
| 2.2.1 | 16 | Sum of call legs, path optimization (blocked inside, recorded calls, order of the steps), CScan, name and subnet filters, fallback to TCP, proxy (NTLM, TLS inspection, log, CDN names), NAT source port, rate limit of a device, comparison by provider |
| 2.2.2 | 14 | Documented DSCP values, Windows policies (ranges, shared port, precedence), signaling of the app, sites where a queue helps, loss on the way down, private WAN, marking from the internet, Webex Edge Connect, missing queue, rules of an access switch |

- Types: single 22, multi 5, dragdrop 2, ordering 1. Difficulty: 8 easy, 15 medium, 7 hard. Exhibits: 15, more than the third asked, because the troubleshooting stems need their evidence.
- Answers of the single questions: a 4, b 6, c 6, d 6. The right answer is the only longest option in 7 of 22.
- Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-2b-` → `30 files, 0 problem(s)`.
- `bw-sum-of-call-legs`: 960 + 4,000 + 160 = 5,120 kbps, recalculated with a script, as were the wrong options.
- A question on the inbound rule of a certificate-based trunk was replaced, because `clhct-1b-lg-firewall-missing-rule` tests it.

## Sources read

- `help.webex.com`, with `curl`: `b2exve`, `WBX000028782`, `3btu5u`, `y27bej`, `51qu5cb`, `ni3wlvw`, `n0rlwxe`, `nt6eyxb`, `frj1efb`, `uil72l`, `WBX000023772`. The long pages were read in the parts that concern the network, not from end to end.
- `www.cisco.com`, two WebFetch calls, each alone in its message: Preferred Architecture for Webex Calling, August 2025 (the tool gave no text, but saved the PDF outside the repository; its text was extracted there), and QoS Scheduling, IOS XE 17.x (read through the summary of the tool, first 100,000 characters).
- `learn.microsoft.com`: Manage QoS Policy. `www.rfc-editor.org`: RFC 7657, section 3.2.

## Doubts

1. **Two legs for a call between two offices.** The Preferred Architecture says in one sentence that two streams must be counted "for each intra-location, inter-location, and PSTN call", but its tables only calculate one location. No question counts a call between two offices.
2. **DNS and NTP with internal servers.** `WBX000028782` says that ports 53 and 123 needn't be opened, `b2exve` says that they must. No question.
3. **Source ports of the app.** 8500–8599 and 8600–8699 in `b2exve`, 8500–8598 and 8600–8698 in `3btu5u`. The stem or exhibit gives the range, and no question uses the last port.
4. **Room devices.** `b2exve` gives them the source ports 52050–52099 and 52200–52299 in the port table, but 19560–19661 in the QoS table. No question.
5. **Ports of the app on Windows without separate ranges.** The page only says that they are the same for audio and video. The values in the exhibit of `windows-one-shared-port` are invented.
6. **`loss-on-the-way-down`, `which-sites-need-a-queue`, `where-the-marking-fails`, `nat-port-conflict`, `poor-sessions-by-provider`:** the conclusion comes from general network knowledge applied to the evidence. The place of the drops, the log or the counters are therefore in the stem or exhibit, not deduced from a Cisco symptom table.
7. **`proxy-inspects-meeting-media`:** the page says that the inspection of meeting media isn't supported and asks for an exemption. It doesn't describe the symptom, which the stem states.
8. The exhibits are simplified extracts written for the questions, not Control Hub screens.

## Compare in the review

- `clhct-2a-dc-407-at-opening` and `clhct-2a-dc-tls-inspection-connector` (Directory Connector) are close to `proxy-ntlm-outside-domain` and `proxy-inspects-meeting-media` (Webex App): other product, other answer.
- Batches `clhct-3a-` to `clhct-3c-` didn't exist yet: compare 3.1.1 with `bw-ice-blocked-inside` and `optimized-call-private-wan`, 3.3.1 with `media-tcp-rule-added`, and 3.5.1 with `nat-port-conflict`.

## Chapter to complete / correct

- **23-network-bandwidth-qos**, section markers: `bandwidth` and `loss` carry the objective 2.2.2, but objective 2.2.1 is "network issues such as bandwidth" and 2.2.2 "such as QoS". Proposal: 2.2.1 for `bandwidth` and `loss`. The bandwidth and CScan questions of this batch carry 2.2.1.
- **23**, section `bandwidth`, after "The media stay on the local network only if the path optimization with **ICE** succeeds.": the media of recorded calls always goes to the cloud and isn't optimized. Also the reasons that Control Hub gives when ICE fails (access to the STUN server, connectivity check between the networks, default path as fast). Sources: https://help.webex.com/en-us/article/nt6eyxb and https://help.webex.com/en-us/article/frj1efb
- **23**, section `bandwidth`: the steps of ICE (candidates, exchange, voice through the cloud, tests, re-INVITE) are asked in an ordering question. Source: Preferred Architecture for Webex Calling, https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- **23**, section `bandwidth`, table of calls: a call to the voicemail has one leg on the link. Same source.
- **23**, section `proxy`, after "**Webex App**: the company's root certificate must be in the trust store of the operating system.": the app doesn't support the inspection of meeting media over TLS, so these hosts need an exemption even with the certificate. Same section: without a proxy, a firewall that filters by name must also permit the CDN names. Source: https://help.webex.com/en-us/article/WBX000028782
- **23**, section `qos`, fault 1 (Windows): meetings use other source port ranges than Webex Calling, so they need their own policies (https://help.webex.com/en-us/article/3btu5u). When several policies match, the one that names the application wins over the one that has only ports (https://learn.microsoft.com/en-us/windows-server/networking/technologies/qos/qos-policy-manage).
- **23**, section `qos`: the marking of the desk phones is a device setting in Control Hub, for the organization, a location or a device. Source: https://help.webex.com/en-us/article/uil72l
- **23**, section `qos`, "or on a private connection to Webex": name it, Webex Edge Connect. Source: the Preferred Architecture above.

## Access and rules

- No 401, 403 or 429. No instruction addressed to an AI was noticed in the text read. No git, no sub-agent, no page saved in the repository.
