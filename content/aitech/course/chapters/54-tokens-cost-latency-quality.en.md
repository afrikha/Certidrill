A prototype answers ten test questions for almost nothing. Three weeks later, two hundred people use it, the bill surprises everyone, the answers are slow, and long conversations go wrong. The three problems often have the same origin: the text sent to the model at each call. Chapter 13 explains tokens, the context window and what happens when it is full. This chapter explains what tokens cost, how long they take and what they do to the quality of the answers. All prices are in invented "credits", because real prices change often.

<!-- section: request-anatomy | objectives: 5.4.1 -->
## What one request contains

Hosted models are usually billed by the token. **Input tokens** are everything the model receives. **Output tokens** are what it writes. The two have different prices, and output usually costs more per token.

The question typed by the user is often the smallest part of the input. A hotel group is testing an assistant that answers employees' questions about leave and schedules. Here is one request in the middle of a conversation:

| Part of the input | Tokens | Sent again at each call? |
| --- | --- | --- |
| Instructions (system prompt) | 400 | Yes |
| Tool definitions | 600 | Yes |
| History of the conversation | 1,200 | Yes, and it grows |
| Documents found by the search (5 extracts of 500) | 2,500 | New extracts for each question |
| The question | 100 | No, but it joins the history |
| **Total** | **4,800** | |

The answer has 300 tokens. With 2 credits per 1,000 input tokens and 8 credits per 1,000 output tokens:

- input: 4.8 × 2 = 9.6 credits;
- output: 0.3 × 8 = 2.4 credits;
- total: 12 credits.

One output token costs four times more here, yet the input makes 80 percent of the bill, because there is so much more of it. Look at both the quantity and the price before you choose what to reduce.

Images, audio and video are also turned into tokens, sometimes in large numbers. And a model that "reasons" before it answers may write many intermediate tokens, which take time and budget even if the final answer is short.

<!-- section: history-growth | objectives: 5.4.1 -->
## Why a long conversation costs more at each turn

A model doesn't remember the previous request. To give the impression of a memory, the application sends the earlier exchanges again with each new question. Cisco's page on [agent tokenomics](https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/agent-tokenomics.html) calls this growth often the largest hidden cost of an agent's work.

Take a simple conversation without documents: 1,000 fixed tokens (instructions and tools), then 100 tokens per question and 300 per answer.

| Turn | Fixed part | History | Question | Input of this turn |
| --- | --- | --- | --- | --- |
| 1 | 1,000 | 0 | 100 | 1,100 |
| 2 | 1,000 | 400 | 100 | 1,500 |
| 3 | 1,000 | 800 | 100 | 1,900 |
| 10 | 1,000 | 3,600 | 100 | 4,700 |

Each turn adds 400 tokens to all the following ones. Over ten turns, the input is 29,000 tokens. Ten separate questions, each in a new conversation, would need 10 × 1,100 = 11,000. The user typed the same text in both cases.

At the prices above, the ten-turn conversation costs 58 credits for the input and 24 for the 3,000 output tokens: 82 in total. The ten separate questions cost 22 + 24 = 46.

This explains a frequent surprise. A test with one question per conversation **underestimates** the cost of real use. Measure on conversations as long as the real ones.

> **Exam trap.** If the cost per message rises during a conversation while questions and answers keep the same length, the price didn't change. The history sent with each call grew.

<!-- section: latency | objectives: 5.4.1 -->
## What makes an answer slow

**Latency** is the wait. Two measures describe it:

- the **time to first token**: how long the user waits before any text appears;
- the **generation speed**, in tokens per second: how fast the text arrives after that.

Total time is about the time to first token, plus the output tokens divided by the speed. With 0.8 seconds and 50 tokens per second:

| Answer | Calculation | Total time |
| --- | --- | --- |
| 600 tokens | 0.8 + 600 / 50 | 12.8 s |
| 150 tokens | 0.8 + 150 / 50 | 3.8 s |

So the two sides of the request act differently:

- **A long input delays the first token**, because the model must process all of it before it writes. The load on the service and the network add to this wait.
- **A long output lengthens the generation**, because tokens are produced one after another.
- **Several calls in a row add up.** Four chained steps of 3 seconds take 12 seconds.

**Streaming** displays the text while it is being written. The total time and the number of tokens stay the same, but the user reads after 0.8 seconds instead of 12.8. It suits a chat. It brings nothing to a program that needs the complete answer before it continues.

> **Exam tip.** Find out which wait the stem describes. "Nothing appears for a long time" points to the input, the queue or the network. "The text arrives, but takes long to finish" points to the length of the output or the speed of the model.

<!-- section: reduction-levers | objectives: 5.4.1 -->
## Levers, and what each one risks

| Lever | What it reduces | What to watch |
| --- | --- | --- |
| Shorten the history: keep the last exchanges, summarize the older ones | Input that grows | A detail lost in the summary. The summary itself is a paid call |
| Start a new conversation for a new subject | Input | The user must repeat useful facts |
| Retrieve fewer, better extracts | Input | The right extract may be left out |
| Send only the tool definitions the step needs | Fixed input | A missing tool |
| Ask for a short format, set an output limit | Output, generation time | A limit alone cuts the answer (chapter 13) |
| Cache repeated content | Price of the repeated input | Useful only if the same content comes back |
| Send simple requests to a smaller model | Price per token, often latency | Quality on difficult requests |
| Set a spending cap and a maximum number of steps | Runaway costs | What the user sees when the cap is reached |

**Shortening the history.** If the application keeps only the last three exchanges, the input of our conversation stops growing at 2,300 tokens. The ten turns need 20,600 input tokens instead of 29,000. But if the employee said in turn 1 that they work part time, the model no longer knows it in turn 8. A short list of the facts to keep, sent each time, is a good compromise.

**Caching.** Some services keep the processed form of content that is sent repeatedly, such as system instructions and tool definitions, and bill it at a lower price when it returns. Suppose that the 1,000 fixed tokens cost 0.2 credits instead of 2 from the second turn. Nine turns save 1.8 credits each, or 16.2 credits, and the input falls from 58 to 41.8. Caching doesn't shorten the output and doesn't free any space in the context window. If every request is different, it saves almost nothing. The conditions depend on the service: read them, and follow the share of the input that really comes from the cache.

**A smaller model.** The price per call isn't the cost of the work. **Cost per completed task** counts every call, every tool and every retry, divided by the tasks that succeeded. On 100 support tickets:

| Model | Cost per ticket tried | Tickets solved | Cost per ticket solved |
| --- | --- | --- | --- |
| Smaller | 4 credits | 60 | 400 / 60 = 6.67 |
| Larger | 6 credits | 96 | 600 / 96 = 6.25 |

The cheaper call gives the dearer result, before counting the 40 tickets that people must take back. With other figures, the smaller model would win. Calculate it, and consider a mix: simple requests to the smaller model, difficult ones to the larger.

<!-- section: context-and-quality | objectives: 5.4.2 -->
## Context and quality: not too little, not too much

It is tempting to send everything, "so that the model has all the information". A larger context window makes this possible, not wise.

| State of the context | Effect on the answer |
| --- | --- |
| Too little | The model lacks the fact, and answers in general terms or invents |
| Relevant and complete | The best conditions, though errors remain possible |
| Much irrelevant text | The useful sentence is harder to use, the answer drifts off the subject |
| Contradictory or old text | The answer may follow the wrong version |
| Too long for the window | An error, or content left out (chapter 13) |

The **position** of the information matters too. In a [study of long contexts](https://arxiv.org/abs/2307.03172), the results of several models were often best when the relevant information was at the beginning or the end of the input, and fell when it was in the middle. A fact can thus fit in the window and still be missed.

In the hotel assistant, an employee pastes the complete 90-page staff handbook and asks how much notice is needed to change a shift. The text fits, but the answer gives a general rule and misses the exception for night work on page 47. Sending the two relevant sections instead gives a better answer, faster and for less.

The opposite mistake exists. Cut the extracts from five to one, and the exception disappears from the input. Reducing tokens improves quality when it removes noise, and damages it when it removes evidence. Cisco also warns that saving tokens can sometimes lower the quality of an agent's reasoning.

Good practice: select rather than accumulate, remove duplicates and old versions, put the instruction and the key facts where they stand out, and separate the subjects into different conversations.

> **Exam trap.** "Choose the model with the largest context window" doesn't correct poor answers caused by irrelevant text. It leaves room for more of the same text, at a higher cost.

<!-- section: compare-versions | objectives: 5.4.1, 5.4.2 -->
## Decide with the three measures together

Cost, latency and quality move together, so a prototype should record all three for each version, on the same test questions (chapter 53). The hotel team requires at least 85 correct answers out of 100, then wants the lowest cost.

```text
Version                      Input  Output  Credits  Latency  Correct
A  10 extracts, large model  7,300     300     17.0    5.1 s   88/100
B   5 extracts, large model  4,800     300     12.0    4.3 s   90/100
C   2 extracts, large model  3,300     300      9.0    3.9 s   78/100
D   5 extracts, small model  4,800     300      3.0    2.2 s   81/100
```

Version D uses a model whose tokens cost a quarter of the price. C and D cost less, but miss the required quality. A sends more text than B, costs more, waits longer and isn't better. B is the choice **for this requirement**. If 80 correct answers were enough, D would win easily.

Fix the quality threshold first, then optimize cost and latency above it. Multiply the result by the expected use, not by the ten questions of the demonstration: 200 employees asking 5 questions a day make 1,000 questions, or 12,000 credits a day with version B.

<!-- section: key-points -->
## Key points

- Input includes instructions, tool definitions, history, documents and the question. Output usually costs more per token, but input is often far larger.
- The history is sent again at each turn, so the cost per message rises during a conversation.
- A long input delays the first token. A long output lengthens the generation. Streaming changes the perceived wait, not the total.
- Caching helps with repeated content only. It frees no space in the context window.
- Compare the cost per completed task, with failures and retries, not the price per call.
- Too little context lacks evidence, too much adds noise, and the middle of a long context may be used less well.
- Set the required quality first, then look for the cheapest and fastest version that reaches it.
