# C-aitech-6 — COURSE, AITECH (810-110 v1.0), English only (2026-12-23)

Files written in `content/aitech/course/chapters/`: `51-software-lifecycle.en.md` (5.1.1, 5.1.2, 5.1.3), `52-code-generation-prototypes.en.md` (5.2.1, 5.2.2), `53-workflow-design-monitoring.en.md` (5.3.1, 5.3.2), `54-tokens-cost-latency-quality.en.md` (5.4.1, 5.4.2). Each is under 2,200 words (`wc -w`). `npx tsx factory/check-cert.ts aitech` on the four chapters: 0 problem.

## Sources (read 2026-12-23), proposed as `references` in course.yaml

`CT/` = https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ (read through WebFetch, which returns extracts: check a quote before copying it).

- **51**: https://dora.dev/capabilities/working-in-small-batches/ ; https://dora.dev/capabilities/version-control/ ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218A.pdf (scope section: same practices for human-written and AI-generated code) ; https://genai.owasp.org/llm2026/llm102026-improper-output-handling/ (generated code deployed without review) ; https://blogs.cisco.com/cisco-devnet/ai-first-sdlc-rebuilding-pubhub-part-2 (stories of tens of pages, review as the bottleneck, a person approves every change).
- **52**: https://genai.owasp.org/llm2026/llm042026-supply-chain/ and https://arxiv.org/abs/2406.10279 (invented packages) ; https://genai.owasp.org/llm2026/llm102026-improper-output-handling/ (parameterized queries) ; https://blogs.cisco.com/cisco-devnet/design-to-code-ai-handoff-workflow ("working" didn't mean "finished") ; https://dora.dev/capabilities/working-in-small-batches/ ; https://dora.dev/capabilities/ (internal documentation and code given to the assistant).
- **53**: `CT/ai-stack.html` (test set, traces, drift, step limits, versions of prompts and tool definitions) ; https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf (MEASURE 2.1, 2.4; MANAGE 2.4, 4.1).
- **54**: `CT/agent-tokenomics.html` (history growth, caching, model choice, lower reasoning quality) ; `CT/ai-stack.html` (output usually dearer than input, time to first token, cost per completed task) ; https://docs.nvidia.com/nim/benchmarking/llm/latest/metrics.html (a longer prompt increases the time to first token; total = first token + generation) ; https://arxiv.org/abs/2307.03172 (abstract: middle of a long context) ; https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/ (caps, step limits, tokens of images and reasoning).

The two blogs.cisco.com pages name commercial assistants: the text of the chapters doesn't. Chapter 52 links to one of them; remove the link if the owner prefers no such page.

## Doubts (no question may depend on these)

1. **Deployment (5.1.3)**: no official page lists what AI does in this phase (SP 800-218A leaves deployment out of scope). The list in chapter 51 (release notes, pipeline draft, checklist, log summary) is ordinary practice. Put the task and the risk in the stem; test the control (approval, test environment, rollback).
2. **Tests that repeat the code's error**: reasoning, shown by a worked example, with no outside source. Show the requirement, the code and the wrong test.
3. **Caching**: the pages name what is worth caching (repeated instructions and tool definitions), not what invalidates a cache. The discount in chapter 54 is invented. If the order of the prompt decides, the stem gives the rule.
4. **Good and bad fits of code generation** (52), **throw away or evolve a prototype** (52), **causes of drift** and **failure routes** (53): engineering practice, not a published list. The stem must hold the evidence that decides.
5. **"Workflow" against "agent"**: chapter 53 uses steps fixed in advance, as the header of course.yaml. Cisco uses the word "workflow" for agents too. Describe who chooses the next step; never let the word decide.
6. **Input and latency**: "a longer input delays the first token" holds for the same model and load. Processing already cached may change it. Give the measures in the stem.
7. **Billing of intermediate reasoning tokens**: no neutral page read. The chapter says only that they take time and budget.
8. **Drift**: used for any gradual loss of quality after launch. Don't test "data drift" against "concept drift".

## Notes for the question writers

- All prices are in invented credits; all figures of tables, traces and code were recomputed. Safe calculations: input of turn n with the history, ten-turn total, latency = first token + tokens / speed, cost per completed task, share of correct answers by group.
- 0.95 to the power 4 = 0.81 needs the assumption that errors are independent: state it.
- The examples used by the course (delivery fee at 100 euros, invented appointment package, urgent claims hidden by the average, travel insurance launched in week 3, excess of 2023, hotel assistant) shouldn't come back with the same data in a question.

## Chapter to complete / correct

None known.

## Access and rules

- www.cisco.com: 3 WebFetch, each alone in its message. Other sites with `curl` and its own User-Agent, all 200, no refusal. Pages kept in the private scratch folder.
- docs.nvidia.com carries a line addressed to AI agents (index `llms.txt`): ignored.
- No git command, no sub-agent, course.yaml not edited.
