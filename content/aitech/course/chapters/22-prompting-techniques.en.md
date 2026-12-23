A good prompt (chapter 21) is rarely enough by itself. Sometimes the first answer is close but not right. Sometimes the instruction is clear, yet the model doesn't use your labels. Sometimes the task is simply too big for one request. **Iterative** prompting refines the request, **few-shot** prompting shows examples, and **chained** prompting splits the work into steps.

<!-- section: choosing-a-technique | objectives: 2.2.1 -->
## Three techniques for three symptoms

Start from what is wrong with the answer.

| What you observe | Technique | What you do |
| --- | --- | --- |
| The answer is close, but the tone, the length or the angle is wrong | Iterative | Read the answer, say what to change, ask again |
| The instruction is clear, but the format or the labels vary from one answer to the next | Few-shot | Put a few solved examples in the prompt |
| One prompt asks for several different jobs, and some are done badly or forgotten | Chained | Give each job its own prompt, and pass the result to the next |
| The task is simple and the first answer is right | None | Keep the short prompt |

A prompt with an instruction and no example is called **zero-shot**. It is the normal starting point. Add a technique when you see a problem that it solves.

None of the three changes the model. The examples and the corrections act only while they are in the text sent to it.

> **Exam tip.** The exam topic writes "iterative/sequential, chained, few-shot". Look at how the work is described: a person who corrects the same request is iterating; the output of one prompt that becomes the input of the next is a chain.

<!-- section: iterative-prompting | objectives: 2.2.1 -->
## Iterative prompting: refine the same request

A network engineer must announce a maintenance window to the staff of a regional hospital.

```text
Prompt 1   Write a notice about tonight's network maintenance.
Answer 1   A 300-word text that explains the switch firmware.

Prompt 2   Too technical. Readers are nurses and office staff.
           Maximum 80 words. Say what stops working and when.
Answer 2   Right length and tone, but no contact is given.

Prompt 3   Keep this text. Add one last line: help desk,
           extension 4100.
Answer 3   Ready to be checked and sent.
```

The task never changed: it is one notice, improved step by step. Each new prompt was written **after reading the previous answer**. That is the mark of iterative prompting.

- **Name the defect.** "Too technical, maximum 80 words" can be acted on. "Do better" leaves the model to guess what you disliked.
- **Say what to keep**, or the model may rewrite the parts that were right.
- **Change one thing at a time** when you want to know which change helped.
- **Decide when to stop.** Write the criteria first: 80 words, no technical term, times and contact present.
- **Save the prompt that works** if the task comes back every month.

**When the conversation goes off course.** Researchers compared requests given in full in one message with the same requests revealed little by little. The models did clearly worse in the second case: they made assumptions early, and often did not recover from a wrong turn.

So if the fourth correction still doesn't work, open a new conversation, and write one prompt that contains everything you learned: audience, length, content, constraints. It no longer carries the wrong drafts.

> **Exam trap.** Refining an answer improves its form and its fit. It doesn't prove that the facts are true. A wrong maintenance time can survive in a perfectly written third draft (chapter 25).

<!-- section: few-shot-prompting | objectives: 2.2.1 -->
## Few-shot prompting: show the expected answer

A service desk wants each ticket to receive one label: `BILLING`, `NETWORK` or `ACCESS`. With an instruction alone, the model answers "This looks like a network issue", then "Network", then "Connectivity". The tool that reads the label can't use that.

```text
Give one label to the ticket: BILLING, NETWORK or ACCESS.
Answer with the label only.

Ticket: The invoice for May was charged twice.
Label: BILLING

Ticket: Wi-Fi drops every ten minutes in room 12.
Label: NETWORK

Ticket: My account is locked after three attempts.
Label: ACCESS

Ticket: I can't open the VPN, it says wrong password.
Label:
```

The model continues the pattern. The examples show the exact labels, the layout, the length of the answer, and how to read a ticket.

With a single example, the prompt is called **one-shot**. Examples are most useful when the expected result is **easier to show than to describe**: a house style, a label set, a layout, a borderline case. The last ticket above is borderline: it mentions the VPN (network) and a password (access). If the team wants `ACCESS`, one example of that kind says so.

**Few-shot prompting is not training.** In few-shot prompting, the model receives the examples **at the moment of the request**, and its internal weights stay the same. Fine-tuning (chapter 15) changes the model itself, with a training set, before use. To change a label, you edit the prompt in the first case, and train again in the second. The price of few-shot is that the examples are sent, and paid for, at each request.

<!-- section: choosing-examples | objectives: 2.2.1 -->
## Choosing examples that do not mislead

Examples are strong signals, including when they are badly chosen. Research on few-shot prompts found that the choice of examples, their format and even their **order** can change the accuracy a lot. Two effects are easy to recognize:

- **Unbalanced labels.** The model tends to give the answer that appears most often in the examples.
- **Last examples.** It also tends to repeat the answers placed near the end of the prompt.

The service desk tests two prompts on the same 60 tickets, 20 of each label. The labels were checked by a person.

```text
Prompt A: 6 examples = 4 NETWORK, 1 BILLING, 1 ACCESS
          (the last two examples are NETWORK)
Prompt B: 6 examples = 2 of each label, in mixed order

            answers given        correct answers
label       A        B           A         B
NETWORK     34       22          19/20     18/20
BILLING     12       18          11/20     17/20
ACCESS      14       20          13/20     18/20
total       60       60          43/60     53/60
```

With prompt A, the model says `NETWORK` 34 times when only 20 tickets deserve it. Prompt B is right on 53 tickets out of 60 (88%) instead of 43 (72%). It loses one `NETWORK` ticket and gains eleven others. Only the examples changed.

| Check | Problem if you skip it |
| --- | --- |
| Every label or case is represented, in similar numbers | The frequent label wins |
| The order is mixed | The last label is favored |
| Every example is correct | The model may copy the mistake |
| Examples look like the real inputs, spelling mistakes included | Good results in the test, poor ones in service |
| Names, account numbers and passwords are invented | Real personal data is sent with each request (chapter 32) |

Balance removes one cause of error, not all of them. Keep a test set, with tickets that are **not** among the examples.

> **Exam trap.** "Add more examples" is not always the answer. If five examples out of six say `NETWORK`, ten more network tickets make the imbalance worse.

<!-- section: chained-prompting | objectives: 2.2.1 -->
## Chained prompting: one job per step

In a chain, the task is cut into steps, and **the output of one step becomes the input of the next**. An analyst must turn forty customer comments into a one-page note for the management, in two languages. In a single prompt, some comments are ignored, and the translation has a theme that the first text doesn't have. As a chain:

```text
Step 1  Input:  40 comments
        Prompt: For each comment, give its number and the
                complaint, or "none".
        Check:  are all 40 numbers there? (a script counts)
Step 2  Input:  the list from step 1
        Prompt: Group the complaints into 5 themes at most,
                with the count for each theme.
        Check:  do the counts match the list? (a script)
Step 3  Input:  the themes from step 2
        Prompt: Write a note of 200 words for the management.
        Check:  the analyst reads and corrects the note
Step 4  Input:  the approved note
        Prompt: Translate this note into Spanish.
```

What the chain brings:

- **Each prompt has one goal**, so its instructions don't compete with others.
- **You can see where it fails.** If a theme is missing, look at the output of step 1, then of step 2.
- **You can check between two steps.** A count, a format test or a human reading stops an error before it travels.

**What the chain costs.** Four steps are four calls to a model. Each step waits for the previous one, so the waiting times add up. There is also more to test and to maintain.

Errors also travel. If step 1 forgets six comments and nobody notices, the next steps work well on a wrong list, and the final note looks perfect. Suppose that each of three steps is right 95 times out of 100, that the errors are independent, and that nothing checks them. The whole chain is right about 86 times out of 100 (0.95 × 0.95 × 0.95 = 0.857). The remedy is a check after the step where an error would do the most harm.

> **Exam trap.** A chain without checks isn't more reliable by nature. When the final text is wrong, find the **first** step with a wrong output. Improving the last prompt doesn't bring back data lost in step 1.

**Two things that look like a chain:**

- **Asking for reasoning steps in one answer.** "Work step by step, then give the total" is called *chain-of-thought* prompting. It is one prompt and one answer that contains its intermediate steps. It can help with calculations and logic. A chain of prompts has several requests, and you can check what passes between them.
- **A conversation.** Correcting the same draft three times is iteration, even if there are three messages.

Here, a person designs the steps in advance. Chapter 53 makes a monitored workflow of them; in chapter 61, an agent decides its next step itself.

<!-- section: combining | objectives: 2.2.1 -->
## Combining the techniques, and choosing under constraints

The techniques work together: each prompt of the chain can be refined by iteration, and step 2 can contain three examples of themes.

| Situation and constraint | Reasonable choice | Why the others don't fit |
| --- | --- | --- |
| One internal message, wrong tone, needed in ten minutes | Iterate | There is nothing to repeat, so examples and steps cost more than they bring |
| 2,000 tickets a day, fixed labels, irregular format | Few-shot, tested on checked tickets | Nobody can correct 2,000 answers by hand |
| Contract review: extract the dates, compare them with a list, write a letter; a lawyer must approve the dates before the letter | Chain, with approval after the extraction | A single prompt offers no point where the lawyer can stop the work |
| Chat with customers, answer needed in 2 seconds, each call takes 1.5 seconds | One prompt | Two calls in a row already take 3 seconds |
| A calculation is often wrong, and one request must be enough | Ask for the steps in the answer, then check the result | A chain breaks the limit of one request |

When the missing element is a **fact**, such as a price changed yesterday, none of these techniques creates it. Put the fact in the prompt, or retrieve it (chapter 15).

<!-- section: key-points -->
## Key points

- Start with a clear zero-shot prompt. Add a technique for a problem that you have seen.
- Iterative: a person reads the answer, names the defect and refines the same request. Set the stop criteria first. After several failed corrections, start again with one complete prompt.
- Few-shot: solved examples in the prompt show the labels, the layout and the borderline cases. The model isn't trained.
- Balance the labels, mix the order, check each example, use invented data, and test on cases that aren't in the prompt.
- Chained: the output of one prompt feeds the next. You gain control at each step; you pay with more calls, more waiting, and errors that travel if nothing checks them.
- When a chain fails, look for the first wrong output. Reasoning steps inside one answer are not a chain.
- No technique replaces a missing fact or a check of the result.
