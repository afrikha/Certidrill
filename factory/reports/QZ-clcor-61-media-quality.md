# QZ-clcor-61-media-quality — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/61-media-quality.yaml`: 10 questions: 6.1.1 (01, 03, 10), 6.1.2 (02, 05, 07, 09), 6.1.3 (04, 06, 08). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of 6 `single` questions.

## Sources read (2026-12-23)

- `www.cisco.com` with WebFetch: note 220655 (audio issues on Catalyst 9000), note 5125 (delay in packet voice networks), note 214622 (counters on CUBE), and two papers in PDF: "Troubleshooting Webex Meetings and Calls" (November 2025) and "Troubleshooting Audio and Video Quality with Webex Control Hub" (about 2020). WebFetch couldn't read the PDF files but saved them outside the repository; the text was extracted locally.
- RFC 3550 and RFC 4585 (section 6.3.1).

## Doubts and choices

- **Thresholds**: always in the stem (07: 5 % and 1 %, 09: 150 ms).
- **Loss by direction** (07): the paper defines sending and receiving. That the sending loss is heard by everybody else follows from the path of the media, and the chapter says it. Webex can hide a part of the loss, so the stem says from which value it is heard.
- **New I-frame** (08): in RFC 4585, the sender "MAY" answer a loss report with an intra picture. The stem says that this sender does.
- **Counters of CUBE** (10): simplified. That `tx` counts the packets sent by CUBE and says nothing about their arrival is the plain meaning of the counter; the note describes the counters "from the perspective of CUBE".
- **Interface counters** (05), delay budget (09), video values (04): written for the questions. The sums were done again.
- Closest mock-exam questions: `clcor-6b-vid-freeze-until-next-i` (08 asks for the order of the events), `clcor-6b-vid-share-lowers-main` (04 has another cause for the low resolution), `clcor-6a-ow-missing-return-route` (10 needs the default route, the counters and the transfer together), `clcor-6a-ch-webex-hop-upstream` (07 is a meeting of four people).

## Access

- **One slip**: the WebFetch of the second PDF went out in the same message as a local shell command. The other www.cisco.com fetches were alone. No `curl` on that site.
- No refusal, no git, no sub-agent, no instruction addressed to an AI, no page saved in the repository.

## Chapter to complete / correct

Nothing wrong was found beyond what `factory/reports/Q-clcor-6a.md` already lists (no TCP fallback for Webex Calling media). Optional additions:

- **61-media-quality**, section `one-way-audio`, "Only the counters prove that packets flow.": add that `tx` proves only that CUBE sent the packets. With a missing route, they can follow the default route and be lost while `tx` rises. Source for the counters: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-border-element/214622-troubleshoot-no-audio-issues-with-hairpi.html
- **61-media-quality**, section `choppy-audio`, "Loss and jitter targets: a Cisco troubleshooting note. Delay: ITU-T Recommendation G.114": add the list of what makes up the delay (codec, filling of the packet, queues, link, jitter buffer) and the fact that the parts add up. Source: https://www.cisco.com/c/en/us/support/docs/voice/voice-quality/5125-delay-details.html
