# QZ-wlcor-63-troubleshooting-method — end-of-chapter quiz (350-101 WLCOR v1.0), 2026-12-23

## Result

- 10 questions in `content/wlcor/quizzes/63-troubleshooting-method.yaml`, all for 6.3.1 (shared with chapter 64: this quiz stays on scope, traces and captures).
- Types: 5 single, 3 multi, 1 dragdrop, 1 ordering. The correct answer is the only longest option in 1 of 5 singles (10). Right answers of the singles: b, d, a, c, b.
- `npx tsx factory/check-quiz.ts wlcor 63-troubleshooting-method` → 0 problem(s), 0 warning(s).

## Sources (read 2026-12-23)

- `www.cisco.com` with WebFetch (extracts): notes 213949 (traces), 218395 (command flow), 221055 (state transitions), 213945 (FlexConnect), embedded packet capture chapter of the 17.18 guide.
- `documentation.meraki.com` with `curl`: Packet Capture Overview, SSID modes, troubleshooting of client connections, client issues with packet captures.

## Doubts and choices

- **07**: the DNS proxy and the translation to the address of the access point come from the Meraki troubleshooting guide. The captures are a summary written for the question.
- **10**: note 213945 describes the data path only; the extract doesn't say which device sends the RADIUS requests. The stem therefore says that `WLC-1` sends them.
- **09**: the limits (port channel, ten inner addresses, five per line) are sentences of the 17.18 guide. The addresses are replaced by a placeholder.
- **04**: note 213949 gives the two addresses for the join of an access point.
- **06**: the first element to examine follows the scope table of the chapter and is a reasoning on what the failing cases have in common, not a Cisco rule.
- **08**: the order is stated by the criteria of the stem. `wlcor-6c-radioactive-trace-steps` orders the commands of one trace, this question orders the tools.
- Not tested: size of the buffer, limits of dashboard captures, Trace on failure (doubts of C-wlcor-8).

## Access

- **Slip**: note 213949 (www.cisco.com) was fetched in the same message as a local shell command, and note 218395 too (counted in the report of quiz 62). The other three calls were alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- No wrong sentence found in `63-troubleshooting-method`.
- Optional addition after "You can give several addresses, up to ten.": one command line accepts only five addresses. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_embedded_packet_capture.html
