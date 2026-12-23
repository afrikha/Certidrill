# Task C-aitech-1 — role COURSE, certification AITECH (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/aitech.md`, `content/aitech/objectives.yaml` and `content/aitech/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/aitech/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/aitech.md)
- `11-language-models-families` — objectives: 1.1.1, 1.1.2
- `12-hosting-options` — objectives: 1.2.1, 1.2.2
- `13-context-tokens-responses` — objectives: 1.3.1, 1.3.2

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts aitech 00-getting-started 11-language-models-families 12-hosting-options 13-context-tokens-responses`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Read `factory/reports/A-aitech.md` first (facts checked, doubts; the header of `content/aitech/course/course.yaml` says which chapter owns a shared subject) and, in `factory/reports/R-cisco-34.md`, the sources per topic (§3.3), what never decides a question (§3.4), the disputed terms with their safe wording (§3.5), the traps (§3.6) and the doubts (quotes marked [WF] or [WS]: check them on the page). AIF-C01 and Generative AI Leader teach the same ideas with a vendor's services, CCNA and AUTOCOR name AI for network engineers (`content/{aif-c01,gcp-gail,ccna,autocor}/`): do not copy their text or their questions, and never name their services. No name of a commercial AI model, assistant, company or tool anywhere (stem, option, exhibit, chapter): "a hosted large language model", "a coding assistant". MCP is the only protocol named; NIST, OWASP and the EU AI Act may be named without a number, a version trap or a date. Every question is a situation at work with its constraints and one defensible choice: the case or a stated fact excludes each other option; "better practice" alone never decides. No code to write, no configuration, no definition quiz. Useful exhibits: a prompt and its answer, a trace of an agent, a tool description, a small table of cost, latency or quality, a data sample, a policy extract. Every figure that decides (context size, tokens, price, latency) is in the stem, and you recompute it. No control eliminates prompt injection, RAG or a prompt doesn't make a model truthful, a system prompt is no secret, a valid format isn't safe or true content, a longer context isn't always better, local hosting isn't always cheaper or safer: no right answer may claim the contrary. Never ask whether a jailbreak is a kind of injection, never oppose "sequential" and "chained", "agent" and "agentic AI", or "transparency" and "explainability". MCP: tools, resources, prompts, host, client, server, elicitation; nothing on roots, sampling, logging or sessions. If a site refuses access, don't work around it: use another accepted source and note it. 

Current names and retired products: last bullet of `factory/profiles/aitech.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/aitech/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
