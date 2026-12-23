# QZ-spcor-32-unified-mpls-oam — end-of-chapter quiz, SPCOR, chapter 32

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/32-unified-mpls-oam.yaml`. 3.1.4: positions 1, 3, 6, 8. 3.1.5: 2, 4, 5, 7, 9, 10. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 32-unified-mpls-oam` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, d, b, d, c, c. The right answer is the longest option in 0 of 7 (in position 5, three options have the same length).

## Pages read

- www.cisco.com, with WebFetch (extracts): Configure Unified MPLS in Cisco IOS XR (119191); ASR 9000 MPLS OAM command reference (first 100,000 characters); IOS XE MPLS LSP Ping, Traceroute, and AToM VCCV.
- RFC text, relevant sections: 8029 (MTU field of the downstream mapping), 8277 (3.2.2).

## Calculations

Position 7: 1,500 + 2 × 4 = 1,508, more than 1,500 and less than 1,512; 1,504 on the last link.

## Doubts

- Position 7: the outputs are composed with the layout of the Cisco sample. No Cisco page read says which link an MRU line concerns. The stem gives the meaning, which is the one of the MTU field in RFC 8029 ("fits on the interface to the downstream LSR").
- Position 8: the Cisco note says that next-hop-self doesn't work in the cases without `ibgp policy out enforce-modifications` and asks for this line in each working example, without the reason. The symptom (next hop unchanged) is in the stem.
- Position 9: the legend is in the exhibit, and the question asks what the reply says, not which fault gives `B` (doubt 2 of `C-spcor-7.md`). The loss of the VPN packets on P3 follows the chapter.
- Position 10: "the LSP tests are enabled on all the routers" is in the stem, so nothing depends on doubt 1 of `C-spcor-7.md`. The evidence tables are composed. No page read shows whether ABR1 still announces a route without a local label, so the stem doesn't say what PE1 receives on that day.

## Chapter to complete / correct

No wrong sentence found. Optional addition: chapter 32, section `lsp-traceroute`, "The MRU is the largest packet, labels included, that fits the next link.": add that a line with a smaller MRU than the others shows the link that loses the large packets (source: https://www.rfc-editor.org/rfc/rfc8029.txt, downstream mapping, MTU).

## Access and rules

- **One slip**: the WebFetch of the IOS XE page `m_mp-em-lsp-ping-atom.html` was sent in the same message as a shell command that downloaded RFC texts from www.rfc-editor.org. Every other www.cisco.com WebFetch was alone in its message. No `curl` on www.cisco.com.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
