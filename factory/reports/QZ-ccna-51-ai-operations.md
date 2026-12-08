# QZ-ccna-51-ai-operations — report

Quiz: `content/ccna/quizzes/51-ai-operations.yaml`. It has 10 questions: 5.1.1 ×4 and 5.2.1 ×6. Formats are 7 single, 1 dragdrop, 1 ordering and 1 multi. Positions 6–10 use dragdrop, ordering and multi. Check: `npx tsx factory/check-quiz.ts ccna 51-ai-operations` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-07/08)

- cisco.com, "What is agentic operations (AgenticOps)?" It covers:
  - goal-driven agents that sequence tasks and use tools;
  - generative AI as reactive and single-turn;
  - the branch-slowdown workflow;
  - validate, approve or override;
  - actions bounded by policy, permissions and audit trails;
  - non-deterministic reasoning.
- Meraki docs, "Cisco Networking Platform AI Features". It says to remove secrets and sensitive data and to share only the personal information needed. Its other points:
  - an automatic investigation is not authorization to change the network;
  - an authorized user approves an action or preauthorizes a defined set of actions;
  - AI results can be incomplete or wrong, and a confidence score does not guarantee the diagnosis;
  - findings are verified against the source data, scope and time range;
  - access is scoped to the permissions of the user or service identity;
  - the Reasoning Log records what ran.
- Meraki docs, "Cisco Meraki AI Assistant Prompting Guide: Deep Reasoning Mode": be specific, scope and time window. Not cited.
- cisco.com, "Prompt Guide for Cisco AI Assistant [Cisco Security Cloud Control]": be specific, give context, state the purpose, name the output format (list, table), follow up.
- cisco.com, "AI Security Reference Architectures": a prompt has a persona, instructions, few-shot examples and an output format; separate instructions from data.
- cloud.cisco.com, "Cisco Cloud Control AI Canvas and AI Assistant": it returned HTTP 403, so it was not used. A web search summary says this page describes a Role, Task, Context, Constraints, Output Format framework. I could not verify that claim.

## Doubts and unverified points

- **AI Canvas and AI Assistant.** As instructed, no answer depends on their release stage or on product features. Neither product is named in any question.
- **Q2 (constraints).** "Constraints" as a prompt component comes from the chapter. The fetched pages support it only indirectly ("state what you want to achieve", output format), and the Role/Task/Context/Constraints/Output Format framework could not be fetched (403). The exam topic itself names data classification, output format, persona and instructions.
- **Q3.** The pages say that actions are bounded by audit trails and that a Reasoning Log exists. The detail that such a log shows the evidence, the commands run and the verification is the chapter's wording ("audit trail and reasoning trace") applied in general terms, not a feature of one product.
- **Q9.** That PortFast is appropriate on a port with an IP phone and a PC is CCNA common knowledge. It was not checked on a fetched page in this run.
- **Q7 and Q10.** The agent policy and the data classification policy are invented exhibits. They are stated in the stem, so the answers follow from them.

## Chapter issues (not edited)

- None found against the pages fetched. The chapter's seven-step AgenticOps workflow merges two steps of Cisco's page: step 4 is the Deep Network Model analysis, and step 6 identifies the root cause. Cisco's page also has a step 8, a learning agent that updates the reasoning traces. The chapter's summary is acceptable.
- The chapter says that Meraki's "deep reasoning investigations do not change the configuration". This page was not re-fetched in this run; the mock-exam report Q-ccna-5a had fetched it.

## Mock-exam overlap

All 39 mock-exam questions for 5.1.1 and 5.2.1 were read. The quiz tests other decisions:
- a change of plan, identified as planning and reasoning;
- the constraints component;
- an audit trail versus syslog or configuration diffs;
- a public chatbot allowed for a generic syntax question (the opposite of the mock-exam decision);
- numbered steps as the output format;
- an agent diagnosis contradicted by its own timeline;
- a policy matched to actions (read scope, preauthorization limit, approval, out-of-scope refusal);
- the order of preparing, sending and checking a prompt;
- an AI answer that changes too many ports and omits the voice VLAN;
- four prompts against a four-level classification.
