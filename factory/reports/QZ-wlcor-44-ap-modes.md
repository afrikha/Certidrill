# QZ-wlcor-44-ap-modes — quiz of chapter 44 (350-101 WLCOR v1.0), English only

Date: 2026-12-23. File: `content/wlcor/quizzes/44-ap-modes.yaml`, 10 questions, all for 4.3.1.

- Types: single 6, multi 2, dragdrop 1, ordering 1. Positions 6-10: multi, single, ordering, dragdrop, multi.
- Right answers of the singles: a, c, d, b, a, c. The right answer is the longest option in 0 of 6 (two ties).
- Check: `npx tsx factory/check-quiz.ts wlcor 44-ap-modes` → 0 problems, 0 warnings.

## Sources read (WebFetch for www.cisco.com, which returns extracts)

17.18 guide: `m-sniffer-cg` (access point modes, characters 0 to 155,000 of 224,150), `m_mesh_ewlc` (0 to 200,000 of 220,764), `m_config-wmi`; sniffer note 217057; FlexConnect note 213945; best practices (first 100,000 characters). `documentation.meraki.com`: 916X checklist (read, not cited).

## Doubts

1. **Local mode to FlexConnect: reboot or not.** The guide says no reboot, note 213945 says that the access point reboots. No question depends on it: question 9 only asks for the final mode.
2. **Question 7.** The guide only says that sniffer mode can't be used when the wireless management interface is a Layer 3 interface. The configuration extract and the tests are written for the question.
3. **Question 9.** Flex+Bridge: the guide builds this mode from a site tag with `no local-site` and a mesh access point, and shows `Flex+Bridge` in the verification. The command `ap name … mode bridge` wasn't seen in the parts of the pages read today; it comes from the chapter (command reference, see C-wlcor-5).
4. **Question 8.** The exact order of words of the sniff command differs between the guide and the note, so the step is written in words.
5. **UDP port 5000** (question 7, explanation of option b): from the chapter. The note confirms only port 5555.

## Close to mock-exam questions, with another decision

- 06 and `wlcor-4c-flex-outage-new-device`: existing and new devices, with an open WLAN that is centrally switched.
- 10 and `wlcor-4c-flex-outage-8021x-fix` / `wlcor-4c-flex-still-central`: three corrections in one complete configuration.
- 09 and `wlcor-4c-monitor-mode-clear`: five cases, among them Flex+Bridge against bridge.

## Access

**Three slips**: the WebFetches of `m-sniffer-cg` (first part), `m_mesh_ewlc` (second part) and note 217057 went out with a local command or a `curl` to documentation.meraki.com in the same message. Every other www.cisco.com WebFetch was alone. No `curl` on www.cisco.com. No refusal, no instruction addressed to an AI. No git.

## Chapter to complete / correct

No wrong sentence found in `44-ap-modes`. Optional additions:

- "The round-trip time to the controller must not exceed 300 ms.": right in the 17.18 guide, which also gives, for local authentication, a minimum bandwidth of 128 kbps and at most 100 ms. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-sniffer-cg.html
- "To see the 4-way handshake, start the capture **before** the client connects.": or make the client connect again during the capture (question 3). Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/217057-configure-access-point-in-sniffer-mode-o.html
