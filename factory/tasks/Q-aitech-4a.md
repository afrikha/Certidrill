# Task Q-aitech-4a — role QUESTIONS, certification AITECH, domain `data`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/aitech.md`.

Write **58 standalone questions** (no case study, no series) in `content/aitech/questions/data/`, id prefix **`aitech-4a-`**:

- `4.1.1`: 13 questions
- `4.2.1`: 9 questions
- `4.2.2`: 8 questions
- `4.3.1`: 7 questions
- `4.3.2`: 8 questions
- `4.4.1`: 7 questions
- `4.4.2`: 6 questions

Type mix for the batch (approximate): single 42, multi 10, dragdrop 4, ordering 2.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Other batches of this domain, written at the same time: none (other objectives).
Check: `CERT=aitech npx tsx factory/validate.ts --prefix aitech-4a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-aitech.md` first (facts checked, doubts; the header of `content/aitech/course/course.yaml` says which chapter owns a shared subject) and, in `factory/reports/R-cisco-34.md`, the sources per topic (§3.3), what never decides a question (§3.4), the disputed terms with their safe wording (§3.5), the traps (§3.6) and the doubts (quotes marked [WF] or [WS]: check them on the page). AIF-C01 and Generative AI Leader teach the same ideas with a vendor's services, CCNA and AUTOCOR name AI for network engineers (`content/{aif-c01,gcp-gail,ccna,autocor}/`): do not copy their text or their questions, and never name their services. No name of a commercial AI model, assistant, company or tool anywhere (stem, option, exhibit, chapter): "a hosted large language model", "a coding assistant". MCP is the only protocol named; NIST, OWASP and the EU AI Act may be named without a number, a version trap or a date. Every question is a situation at work with its constraints and one defensible choice: the case or a stated fact excludes each other option; "better practice" alone never decides. No code to write, no configuration, no definition quiz. Useful exhibits: a prompt and its answer, a trace of an agent, a tool description, a small table of cost, latency or quality, a data sample, a policy extract. Every figure that decides (context size, tokens, price, latency) is in the stem, and you recompute it. No control eliminates prompt injection, RAG or a prompt doesn't make a model truthful, a system prompt is no secret, a valid format isn't safe or true content, a longer context isn't always better, local hosting isn't always cheaper or safer: no right answer may claim the contrary. Never ask whether a jailbreak is a kind of injection, never oppose "sequential" and "chained", "agent" and "agentic AI", or "transparency" and "explainability". MCP: tools, resources, prompts, host, client, server, elicitation; nothing on roots, sampling, logging or sessions. If a site refuses access, don't work around it: use another accepted source and note it. 

Current names and retired products: last bullet of `factory/profiles/aitech.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/aitech/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
