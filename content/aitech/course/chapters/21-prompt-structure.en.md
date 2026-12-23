A **prompt** is the input given to a generative model to guide its output. This chapter breaks a prompt into its parts (role, instruction, context, constraints, output format), shows which part corrects which fault, then applies the same structure to images and audio. Techniques in several requests or with examples come in chapter 22, and defense against attacks in chapter 24.

<!-- section: anatomy | objectives: 2.1.1 -->
## The parts of a prompt

A model continues what it is given. A vague request leaves many acceptable continuations, and it may take one you didn't want. Each part of the prompt removes some of these possibilities.

| Part | Question it answers | Example |
| --- | --- | --- |
| **Role** (persona) | From which point of view? | "You are a support technician who writes for non-specialists." |
| **Instruction** | What must be done? | "Summarize the incident below." |
| **Context** | What must the model know? | "The outage affected the order website for 40 minutes." |
| **Input data** | On what does it work? | The text of the incident report |
| **Constraints** | Within which limits? | "120 words at most. Don't name any customer." |
| **Output format** | In what shape? | "Three bullets: cause, impact, next step." |
| **Examples** | What does a good answer look like? | One or two model answers (chapter 22) |

Only the instruction is essential, and even it can be implied. The other parts are added when they change the result.

Here are two versions of the same request.

```text
PROMPT 1
Write something about the outage.

PROMPT 2
Role: You write status messages for the customers of an online shop.
Task: Write a message about the outage described between the ### marks.
Audience: customers with no technical knowledge.
Constraints: 80 words at most; calm tone; no cause that is not in
the notes; no promise about compensation.
Format: a title, then two short paragraphs.
###
Order site unavailable 09:10 to 09:50. Orders already placed are safe.
Cause under investigation.
###
```

The first may give a news article, an apology or a technical report. The second fixes the reader, the facts allowed, the length and the shape. It also blocks a likely error: inventing a cause, when the notes say that it is under investigation.

> **Exam trap.** Longer isn't better. A sentence that changes nothing in the expected answer costs tokens and can hide the important instruction.

<!-- section: role-instruction-constraint | objectives: 2.1.1 -->
## Role, instruction and constraint: who does what

The exam topic names these three words, and they are easily mixed up.

- A **role** directs the vocabulary, the tone and the angle. It gives the model **no new knowledge and no authority**. "You are a tax lawyer" can produce the style of a lawyer; it doesn't make the advice correct, and the facts must still be supplied and checked.
- An **instruction** says what action to perform. A precise verb works better than a general one: "classify", "extract", "compare", "rewrite for" rather than "look at" or "deal with".
- A **constraint** limits the result: length, language, sources allowed, subjects to avoid, what to do when information is missing.

| Sentence | Part |
| --- | --- |
| "Act as a recruiter in the hotel trade." | Role |
| "Compare these two job descriptions." | Instruction |
| "Use only the text supplied." | Constraint |
| "The post is in Lisbon and starts in May." | Context |
| "Answer in a table with three columns." | Output format |

Some constraints are worth learning, because they answer frequent faults:

- **Limit the source**: "Use only the document below."
- **Offer an exit**: "If the document doesn't say, write 'not specified'." Without an exit, the model tends to fill the gap.
- **State what to do, not only what to avoid**: "Write for a new employee" guides more than "Don't be technical".
- **Make the limit verifiable**: "at most 100 words" can be checked; "fairly short" can't.

A constraint in a prompt remains a **request**. The model may not follow it every time. If a rule must never be broken, such as an amount that must not be exceeded or a file that must not be sent, a check outside the model must apply it.

<!-- section: diagnosis | objectives: 2.1.1 -->
## Which part corrects which fault

Start from the fault you observe, then ask what is missing.

| Observed fault | Likely missing part | Addition |
| --- | --- | --- |
| Right content, unusable shape | Output format | Columns, fields, order, or an example |
| Too technical for the readers | Audience or role | "For employees with no IT knowledge" |
| Far too long | Constraint | A maximum length |
| General answer that ignores our case | Context | The facts of the situation |
| Invented figure or date | Data and exit | The source document, and "write 'not specified' if absent" |
| Half of the request is ignored | Instruction | Numbered tasks, or separate prompts |
| The answer mixes our notes with the request | Separation | Marks around the data |

An example. A buyer asks: "Compare the three offers and tell me which is best." The answer praises the first, without a reason. The word "best" was never defined. The remedy is to give the criteria: "Compare on total cost over three years, delivery time and warranty. Give a table, then name the offer with the lowest total cost among those delivered in under 30 days."

Some faults don't come from the wording. If the model doesn't have the facts, no phrasing will provide them: supply the document, or use retrieval (chapter 15). If the answer stops in the middle of a sentence, look at the output limit (chapter 13).

> **Exam trap.** Adding "be accurate" or "don't make mistakes" gives the model neither a fact nor a way to check. Add the source, an exit and a check instead.

<!-- section: principles | objectives: 2.1.1 -->
## Principles and patterns that last

**Separate the instructions from the data.** Put the text to process between clear marks, or under a heading. The model then distinguishes what it must do from what it must read. This improves clarity and lowers the risk that a sentence of the document is taken as an order, without removing it.

**One prompt, one main objective.** "Summarize, translate, find the errors and write the reply" multiplies the chances of an omission. Number the tasks, or split them (chapter 22).

**No contradictions.** "Be exhaustive" and "50 words at most" can't both be satisfied. Say which one takes priority.

**Mind the length.** In a very long prompt, information placed in the middle may be used less well. Put the key instruction where it stands out, at the beginning or at the end, and remove what isn't needed.

**Test on several cases.** A prompt that works once can fail on the next input. Try it on varied examples, change one element at a time, and keep the version that works.

A **prompt template** is a pattern to reuse: the fixed parts stay, the variable parts are filled in for each case.

```text
You prepare meeting notes for the {TEAM} team.
From the transcript below, extract:
1. decisions made
2. actions, each with an owner and a due date
If an owner or a date is not stated, write "to be confirmed".
Transcript:
###
{TRANSCRIPT}
###
```

A template makes the results more regular from one colleague to another, and easier to test.

**System prompt and user prompt.** In an application, the designer writes a **system prompt**: role, rules and limits, valid for all the exchanges. The person then writes the **user prompt**, the request of the moment.

| | System prompt | User prompt |
| --- | --- | --- |
| Written by | The designer of the application | The person using it |
| Contains | Role, permanent rules, format, limits | The question and its data |
| Example | "You answer questions about our products only." | "Does this model work with a 230 V socket?" |

The model may be built to give the system prompt more weight, but it is neither a secret nor a security barrier: users may manage to reveal or bypass it. Never put a password or a key in it.

<!-- section: text-structure | objectives: 2.2.2 -->
## Structures for text generation

For text, the structure depends on who, or what, will read the result.

| Reader of the result | What to specify |
| --- | --- |
| A person | Audience, tone, length, plan, language |
| A program | Exact fields, types, allowed values, date format, "no text around the result" |
| A person who decides | Criteria, comparison table, sources, uncertain points |

When a program reads the answer, describe the shape completely:

```text
Extract from the e-mail below: order_number (text), return_reason
(one of: damaged, wrong item, late, other), purchase_date (YYYY-MM-DD).
Return one JSON object with these three fields and nothing else.
Use null when the e-mail does not give the value.
```

If the e-mail can contain several dates, say which one the field expects. An answer in the right format can still be false: "2026-02-03" is a valid date even if the customer wrote 3 April. Checking the shape and checking the content are two separate steps. Studies also disagree on the effect of strict formats: they can lower the quality of the reasoning on some tasks. For a complex analysis, compare the results with and without the format.

<!-- section: image-audio-structure | objectives: 2.2.2 -->
## Structures for images and audio

A prompt for an image or a sound keeps the same logic: say what will be seen or heard.

**Image.** Describe the subject first, then the way it is shown.

| Part | Example |
| --- | --- |
| Subject and action | "A technician checking a wind turbine blade" |
| Setting | "in a bright workshop" |
| Style or medium | "flat illustration", "photograph" |
| Composition and light | "wide shot, subject on the left, soft light" |
| Format | "horizontal, empty space on the right for a title" |
| Exclusions | "no text, no logo" |

Descriptive words added to change the look, such as the medium or the lighting, are called **prompt modifiers**. Some tools have a separate field for what must be avoided, called a **negative prompt**.

**Audio.** For speech, separate the **words to be spoken** from the **way to speak them**; otherwise a direction may be read aloud.

```text
SCRIPT: "Welcome. Your appointment is on 3 April at 14:30."
VOICE: adult, warm and calm        LANGUAGE: British English
PACE: slightly slow                PAUSE: one second after "Welcome"
PRONUNCIATION: say the time as "two thirty in the afternoon"
```

Language, voice, pace, volume, emphasis, pauses and pronunciation can be controlled. Dates, numbers and acronyms deserve special attention: "2/1" is read differently depending on the country. Write them as they must be heard. For music or a sound effect, describe the genre, mood, instruments, tempo and duration.

| Fault | Element to add |
| --- | --- |
| The image is good, but there is no room for the title | Composition and format |
| Five images of a series look unrelated | The same style description in each prompt |
| The voice reads an acronym as a word | Pronunciation |
| The message is rushed | Pace and pauses |

The settings available vary from one tool to another, and a detailed prompt doesn't guarantee an exact result: look at the image, listen to the whole recording, then adjust one element at a time. Written words inside a generated image must be proofread.

> **Exam tip.** Find the modality first, then the missing part. "Horizontal, space on the right" belongs to an image; "calm, with a pause" belongs to a voice; "a JSON object with three fields" belongs to a text read by a program.

<!-- section: key-points -->
## Key points

- Parts of a prompt: role, instruction, context, data, constraints, output format, examples. Add those that change the result.
- A role changes tone and angle, not knowledge. A constraint is a request, not a guarantee.
- Start from the observed fault to find the missing part. Missing facts are supplied, not demanded.
- Separate instructions from data, avoid contradictions, plan an exit for missing information, test on several cases.
- The system prompt sets the permanent rules; it is neither secret nor a security barrier.
- Image: subject, setting, style, composition, format, exclusions. Speech: script, voice, language, pace, pauses, pronunciation.
- A correct format doesn't prove that the content is correct.
