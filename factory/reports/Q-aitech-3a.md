# Q-aitech-3a — question report (2026-12-23)

42 standalone questions in `content/aitech/questions/ethics/`, prefix `aitech-3a-`, English only, all `draft`.

| | |
|---|---|
| Objectives | 3.1.1: 9, 3.1.2: 8, 3.1.3: 6, 3.2.1: 10, 3.2.2: 9 |
| Types | single 31, multi 7, dragdrop 3, ordering 1 |
| Difficulty | easy 13, medium 21, hard 8 |
| Exhibits | 17 (tables of results, policy and terms extracts, traces, logs) |
| Right answer in `single` | a 8, b 8, c 7, d 8; longest option in 9 of 31 |

Check: `CERT=aitech npx tsx factory/validate.ts --prefix aitech-3a-` → `42 files, 0 problem(s)`.

## Sources read

- www.cisco.com: "Cisco Principles for Responsible Artificial Intelligence" (PDF, 2026). WebFetch couldn't extract its text; the copy that WebFetch saved was read locally, without another request.
- NIST (passages): AI 100-1, AI 600-1, SP 1270, SP 800-122.
- OWASP 2026: LLM02, LLM03, LLM09 (cited), LLM08 (read, not cited).
- AI Act Service Desk: articles 14 and 50 (cited), 10 (read, not cited).

## Choices

- Every company rule, threshold, contract term and figure is invented and is in the stem or the exhibit. All rates were recomputed: 85, 85, 80 and 60 %; 747 of 800 = 93 %; 2 % and 8 %, 90 % and 90 %; 4.8 % and 4.8 %; each row of the pool chemicals table adds up to 200.
- No question names a level, an article or a date of the EU AI Act, and none uses the word "anonymized" to decide.
- "Transparency" is never offered against "explainability".
- Two questions were rewritten after a comparison with other batches: the approved alternative to an unapproved tool (already in `aitech-3b-pol-survey-file-size`) became `priv-terms-change`, and the change of purpose (already in `aitech-4a-eth-wifi-logs-ranking`) became the reading of a consent table in `priv-meter-readings`.

## Doubts

- Decided by facts given in the stem, not by a source page: `priv-terms-change`, `priv-deleted-conversation`, `sec-key-pasted`, `acct-hotel-chatbot`, `safe-sensor-lost`, `safe-water-valves`, and the closing of an abandoned session in `sec-branch-files`.
- `fair-promotion-labels`: that ratings by a panel are better labels rests on the case. The explanation asks for a new comparison of the groups afterwards.
- Close subjects in other domains, with another decision or another form: `priv-head-of-laboratory` and `aitech-4a-ctl-comments-still-personal` (a person recognized without the name); `fair-form-language` and `aitech-4a-eth-part-time-column` (a field that reveals the group); `priv-taxi-booking` and `aitech-6b-mcp-personal-data-in-a-search` (data in a tool call). To look at together in the review of the bank.

## Chapter to complete / correct

None found in chapters 31 and 32.

## Access and rules

- One WebFetch call to www.cisco.com, alone in its message. Other sites read with curl and its own User-Agent, all 200, no refusal.
- No instruction addressed to an AI noticed in the parts read.
- No git command, no sub-agent, pages kept in the private scratch folder.
