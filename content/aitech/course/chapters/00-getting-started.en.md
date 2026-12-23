AITECH checks that you can use generative AI sensibly at work: choose a model, write and defend a prompt, protect the data, check an answer, design a workflow and decide what an agent may do alone. You write no code and configure no product. You read a situation and justify a choice. This chapter explains the format, how to read stems and exhibits, the ideas that are easy to confuse and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Cisco AI Technical Practitioner v1.0 (810-110 AITECH) |
| Version | v1.0 since December 18, 2025, the only version; no later one announced in December 2026 |
| Duration | 60 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 45 to 55 |
| Formats | Not published by Cisco; the mock exams use the four types below |
| Result | Pass or fail, within 48 hours; Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$150 or Cisco Learning Credits; English only |
| Validity | 3 years |
| Prerequisites | None stated |
| What it earns | The Cisco AI Technical Practitioner certification, with this single exam |

The six sections of the [exam topics](https://learningcontent.cisco.com/documents/marketing/exam-topics/810-110-AITECH-v1.0.pdf) don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Generative AI Models | 20 % | 11 to 16 |
| 2.0 Prompt Engineering | 15 % | 21 to 25 |
| 3.0 Ethics and Security | 15 % | 31 to 34 |
| 4.0 Data Research and Analysis | 10 % | 41 to 44 |
| 5.0 Development and Workflow Automation | 20 % | 51 to 55 |
| 6.0 Agentic AI | 20 % | 61 to 66 |

The free Cisco path called AI Business Practitioner is something else: it ends with a badge, not with this certification.

Certidrill questions come in four types:

- one answer among four;
- several answers: "(Choose two.)" with five options, "(Choose three.)" with six;
- matching by drag and drop: items onto categories or definitions;
- ordering: the steps of a process in sequence.

Every type is scored all or nothing, because Cisco publishes no partial credit.

The topics name no commercial model, no assistant and no Cisco product, and only one protocol, the Model Context Protocol (MCP). Certidrill does the same: a question says "a hosted large language model" or "a coding assistant". Real prices and real context sizes change every few months, so they are never something to memorize. When a figure matters, the question gives it.

<!-- section: reading-questions -->
## Reading a question

The verbs of the topics are mostly *describe* and *explain*, with one *compare* and one *differentiate*. None says *configure*. A typical question describes a team, a need and one or two limits, then asks for the choice that respects them all.

Read it in this order:

1. **Read the last sentence first.** Does it want a cause, a first action, a control or a model?
2. **Underline the constraint.** "The documents may not leave the site", "the answer must arrive within one second", "the price list changes every day": one such phrase usually removes two options.
3. **Say who does what.** Who wrote the instruction, who approves, which system runs the action?
4. **Remove the options that promise too much.** No filter stops every injection, and no prompt makes a model truthful.
5. **Compare the two that remain** with the constraint again, not with your preferences.

Words in the stem point to a family of answers:

| Words in the question | Think of | Chapter |
| --- | --- | --- |
| "the answer stops in the middle of a sentence" | Output limit | 13 |
| "the policy changes every week", "must quote the source" | Retrieval Augmented Generation (RAG) | 15 |
| "always the same tone and layout", "thousands of examples" | Fine-tuning, or few-shot examples first | 15, 22 |
| "part numbers", "error codes", "the neighboring code is returned" | Exact search beside similarity search | 16 |
| "text hidden in a web page that the assistant reads" | Indirect prompt injection | 23 |
| "a fluent answer cites a report that doesn't exist" | Hallucination: check the source | 25 |
| "employees paste customer files in a free public tool" | Approved tool, data classification | 32 |
| "the two curves rise together" | Correlation, not a proven cause | 41 |
| "worked last month, worse since the change" | Test set, baseline, monitoring | 53 |
| "the bill grows with the length of the conversation" | History sent again at each turn | 54 |
| "deletes", "pays", "sends to customers" | Human approval before the action | 65 |

Exhibits are short: a prompt and its answer, the trace of an agent, a tool description, a data sample, an extract of a policy, or a small table of cost, latency or quality. Here is an example. A support team wants short summaries of tickets. Its rule is: at least 90 % of the summaries accepted by the reviewers, and an average answer time under 3 seconds. Among the models that meet both limits, take the cheapest.

```text
Model   Accepted summaries   Average time   Cost per 1,000 summaries
A       97 %                 4.1 s          $18
B       93 %                 1.9 s          $6
C       91 %                 2.6 s          $9
D       84 %                 0.7 s          $1
```

Model A has the best quality, but it is too slow. Model D is the cheapest, but it fails the quality limit. B and C pass both, and B costs less: B is the answer. "The best model" is never the question. The question is always "the best model for these limits".

> **Exam trap.** An option can be true and still be wrong. "Model A gives the most accurate summaries" is a correct sentence, and it breaks the 3-second rule of the stem.

> **Exam tip.** Be careful with "always", "never", "eliminates", "guarantees" and "only" in an option. In this subject, controls reduce a risk; they rarely remove it.

<!-- section: confusing-pairs -->
## Ideas that are easy to confuse

| Don't confuse | With | Difference |
| --- | --- | --- |
| Context window | Training data | The window is what the model reads for this request; the training data shaped the model before you used it |
| Output cut by the limit | Input too long | The answer starts well and stops; or the request is refused or loses some of its content |
| Low temperature | True answer | It makes answers steadier, not more correct |
| RAG | Fine-tuning | RAG brings facts at question time; fine-tuning changes the behavior of the model with more training |
| Multimodal model | Text model | Several kinds of content; if the need is text only, the extra ability is no reason to choose it |
| Direct injection | Indirect injection | The attacker types it in the prompt; or it arrives inside a document, a page or an email that the model reads |
| Prompt injection | Data poisoning | Hostile text at the time of use; hostile data at the time of training or tuning |
| Hallucination | Bias | Confident but false content; or a systematic disadvantage for a group |
| Pseudonym | Data that nobody can link to a person | With the table of codes, the person can be found again |
| Policy | Control | The rule on paper; the measure that applies it or checks it |
| Generative AI | Agentic AI | Answers a prompt with content; plans and acts toward a goal, with tools |
| MCP tool | MCP resource and MCP prompt | The model decides to call a tool; the application chooses the resources; the user picks a prompt |
| Approve before the action | Watch and stop | The person decides before each important step; or supervises and steps in |
| Valid format | Correct content | A record can respect every field type and carry a false value |

Six ideas return in all the sections. Learn them now, because an option that contradicts one of them is wrong:

- Prompt injection can be reduced, not eliminated.
- RAG reduces hallucinations; it doesn't end them.
- A system prompt is neither a secret nor a security barrier.
- A longer context isn't always better: it costs more, takes more time and can hide the useful line.
- Local hosting isn't automatically cheaper or safer.
- People stay accountable for a decision, even when an AI system prepared it.

> **Exam trap.** Asking the model "Are you sure?" is no verification. The second answer comes from the same model, with the same gaps. Check against a source that is outside the model.

<!-- section: study-plan -->
## A study plan that works

1. **Start with chapters 11 and 13.** Tokens, context window and output limit explain half of the later chapters: cost, RAG, agents.
2. **Follow the order of the modules.** Each chapter explains its terms at their first use, and the later ones refer back by chapter number.
3. **Practise with an assistant that your organization allows**, and with invented data. Send the same request three times. Change one instruction and compare. Ask for a summary of a text that you know well, then look for what is missing or added. Never use real customer data for an exercise.
4. **Keep a list of failures.** For each bad answer, write the cause: missing fact, vague instruction, cut output, invented source, wrong model. This is the reflex that the exam wants.
5. **Share your time by weight.** Sections 1.0, 5.0 and 6.0 are 60 % of the exam. Section 4.0 is only 10 %, but engineers often neglect it, and it brings easy points.
6. **Draw two diagrams from memory:** the path of a question through a RAG system (chapter 15), and the loop of an agent with its tools, its approval point and its stop condition (chapters 62 and 65).
7. **Take a mock exam after each module.** For every question, even a correct one, name the fact in the stem that excludes each other option.
8. **Book the exam** when three full mock exams in a row reach 80 % or more within 60 minutes, on questions that you haven't seen before.

Watch the clock. With about 50 questions in 60 minutes, you have a little more than one minute for each. Short questions pay for the ones with an exhibit. If two options still look right after a minute, choose the one that answers the stated constraint, and continue.

A word about sources: the subject moves fast, and many articles describe one product. Prefer neutral references, which this course uses too: the NIST AI Risk Management Framework, the OWASP Top 10 for LLM Applications, the MCP specification and Cisco's public pages about AI. Learn their ideas. The rank of a risk in a list, the date of a law or the revision of a protocol never decides a Certidrill question.

<!-- section: key-points -->
## Key points

- 810-110 AITECH v1.0: 60 minutes, English only, pass or fail; no published question count, formats or passing score.
- Sections 1.0, 5.0 and 6.0 weigh 20 % each, 2.0 and 3.0 weigh 15 % each, 4.0 weighs 10 %.
- Questions are situations at work: no code to write, no product to configure, no commercial model to know.
- Find the constraint in the stem first; it excludes the attractive but wrong options.
- When a figure decides, the question gives it.
- Distrust options that promise certainty: controls reduce risks, and people stay accountable.
