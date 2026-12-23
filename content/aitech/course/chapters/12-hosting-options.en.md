A clinic wants an assistant that drafts letters from patient notes, a shop wants a chatbot for the sales season, and a factory wants to classify alarms beside a machine. All three can use a language model. They shouldn't run it in the same place. This chapter compares cloud-hosted and locally hosted models on the four trade-offs of the exam: cost, scalability, latency and privacy. Chapter 14 explains how to choose the model itself.

<!-- section: what-hosting-means | objectives: 1.2.1, 1.2.2 -->
## Where the model runs, and who runs it

Using a model is called **inference**. It needs memory to hold the model and processors, often GPUs, to compute each token. Who owns and operates these machines?

| Option | What it is | What your team manages | What you pay |
| --- | --- | --- | --- |
| **Hosted model behind an API** | The provider runs the model; your application sends requests over the network | Prompts, access, data sent, spending | Usually the tokens used |
| **Your own model on rented cloud servers** | You choose and install a model on machines of a cloud provider | Model, software, scaling, updates | The machines, while they are reserved |
| **Locally hosted** | The model runs on your servers, in your data center | All of that, plus the hardware | Equipment, power, staff |
| **On the device, or at the edge** | A model runs on a laptop, a gateway or a small server near the user | Distribution and updates on many devices | The devices and their management |

Cisco describes a common path: most teams [start with a hosted model behind an API](https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-stack.html), and some later host a model themselves to control the cost and the location of the data.

The second line of the table sits between the two ends of the exam topic. Read in the stem *who operates* the model and *where the data goes*, not only the word "cloud".

To run a model yourself, you need a model whose files you can download and whose licence allows your use (chapter 14). Many of the largest models are available only as a hosted service. A small site also often [can't run the largest models](https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-stack.html), because its hardware lacks the memory.

**Quantization** stores the numbers of the model with less precision, so that it fits in less memory, [sometimes with a slight loss of accuracy](https://docs.nvidia.com/vgpu/toolkits/fine-tunning-llms/deployment). Test the reduced model on your own task before you accept it.

> **Exam trap.** "Local" describes where the model runs. It says nothing about its quality, its safety or its price.

<!-- section: cost | objectives: 1.2.1 -->
## Cost: variable against mostly fixed

A hosted model is usually billed by use: tokens in, tokens out. The cost starts near zero and follows the volume. With a local model, you pay for the servers, the power and the people even if nobody asks a question. The next question then costs little, until the servers are full.

The volume decides. Take invented figures: a hosted model costs $2 per million tokens, all types together. A local installation costs $6,000 per month, everything included, and can process up to 6,000 million tokens per month.

```text
Volume per month        Hosted        Local       Local cost per million tokens
  500 million tokens     $1,000       $6,000      $12.00
3,000 million tokens     $6,000       $6,000      $2.00
5,000 million tokens    $10,000       $6,000      $1.20
```

The break-even point is 6,000 / 2 = 3,000 million tokens per month. Below it, the hosted model is cheaper; above it, the local one is, as long as the volume stays within its capacity. Beyond it, the local cost rises by a whole server: calculate again. A local server is economical when it is **busy**.

Before you use such a calculation, check that nothing is missing:

- **On the local side:** purchase or depreciation, power and cooling, spare capacity for failures, monitoring, security updates, and the time of skilled staff.
- **On the hosted side:** output tokens, which usually [cost more than input tokens](https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-stack.html), retries, long conversations (chapter 54) and any minimum commitment, which is billed even in quiet months.
- **On both sides:** the same quality. If the local model needs twice as many corrections by employees, the comparison is false.

Predictability is a separate argument from the amount. A budget owner may prefer a fixed cost to a bill that varies with the season.

| Situation | Cost points to |
| --- | --- |
| Prototype, uncertain future, few users | Hosted: no purchase before the idea is proved |
| High, steady volume, servers and team already there | Local can win: calculate |
| Occasional use with long quiet periods | Hosted: you don't pay for idle machines |

> **Exam trap.** "The model can be downloaded free of charge, so local hosting is free" forgets the hardware, the energy and the operation.

<!-- section: scalability | objectives: 1.2.1 -->
## Scalability: following the demand

**Scalability** is the ability to serve more requests without a collapse of the service. Cloud inference [scales without a purchase of hardware](https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-stack.html). A local installation has the capacity that you bought. To grow, you order, install and test.

Consider the shop. On a normal day, 8 customers use the chatbot at the same time. During the sales, there are 60. One local server handles 20 conversations at the same time with an acceptable delay.

- For the peak, the shop needs 60 / 20 = 3 servers, without any spare for a failure.
- On a normal day, 8 conversations use 8 / 60, about 13 %, of this capacity.

A short and high peak favors the cloud. Above local capacity, there are other choices than buying: put the requests that aren't urgent in a queue, use a smaller model for the easy ones, or send the overflow to a hosted model if the data allows it.

"The cloud scales" doesn't mean "without limit". A hosted service applies **quotas** or rate limits: requests or tokens per minute for each customer. An application must expect a refusal, wait and try again, and the team asks for a higher quota *before* the sales. Spending needs a limit too: every request is billed, including those of a script stuck in a loop.

> **Exam tip.** Look for the shape of the demand. "Unpredictable", "seasonal" and "launch next week" point to hosted capacity. "Constant, day and night" removes the scaling argument, and the cost calculation decides.

<!-- section: latency | objectives: 1.2.2 -->
## Latency: the network is only one part

**Latency** is the time that the user waits. For a language model, it has three parts:

1. the **network** round trip to the model;
2. the **time to first token**: waiting for a free processor, then reading the prompt;
3. the **generation**, token after token: its length divided by the speed.

A local model removes most of part 1. It can lose much more in part 3 if its hardware is slow. Compare two installations, with invented measures:

```text
                      Hosted model        Local small server
Network round trip      120 ms                 5 ms
Time to first token     300 ms               200 ms
Generation speed      80 tokens/s          25 tokens/s

Answer of 200 tokens  120 + 300 + 2,500 = 2,920 ms    5 + 200 + 8,000 = 8,205 ms
Label of 5 tokens     120 + 300 + 63    =   483 ms    5 + 200 + 200   =   405 ms
```

For the long answer, the hosted model is almost three times faster in spite of the network. For a label of 5 tokens, the local server is ahead. "Local is faster" is a statement to measure, never a rule.

Two facts can decide in favor of a model near the user:

- **The link is slow, unstable or absent**: a ship, a mine, a vehicle. Without a connection, a hosted model gives no answer at all.
- **The answer is very short and must come in a fixed time**, as for an alarm beside a machine.

**Streaming** displays the first words while the rest is being generated. The user waits less before reading, but the complete answer doesn't arrive sooner. It doesn't help a program that needs the whole record before it continues.

> **Exam trap.** If the measures show that most of the time goes into generation, moving the model closer changes almost nothing. Ask for shorter answers, or use a faster model.

<!-- section: privacy | objectives: 1.2.2 -->
## Privacy: where the data goes, and who can read it

With a hosted model, the prompt leaves your network: the question, and also the documents, the history and the results that the application adds. With a local model, this content can stay inside.

Three requirements look alike and have different answers:

| Requirement in the stem | What satisfies it |
| --- | --- |
| "No data may leave our site" | A local model, with its logs and its backups on the site too. A hosted service in the same country doesn't satisfy it |
| "The data must stay in this country" (**data residency**) | A local model, or a hosted service with a contractual commitment on the region, including storage and support |
| "The provider must not use our data to train its models" | A clause of the contract and the right settings; local hosting isn't mandatory |

So hosted isn't forbidden for confidential data in general. The organization checks the contract: use of the data for training, retention time, region, access by the provider's staff, other companies involved, deletion. It also reduces what it sends. Chapter 32 details these controls.

And local isn't safe by nature. Your team now has to:

- control who can query the model and which documents each user may see;
- protect the logs, which contain the prompts;
- update the servers and the software around the model;
- check the origin of the model files that it downloads.

Moving the model inside also changes nothing about prompt injection or hallucinations. A local assistant connected to the internet or to an email box can still send data out, if its permissions allow it.

> **Exam trap.** "Encrypted in transit" doesn't mean that the provider can't read the data. To answer, the hosted model has to process the content of the prompt.

<!-- section: choosing | objectives: 1.2.1, 1.2.2 -->
## Choosing: one constraint eliminates, the others compare

Start with the constraints that can't be negotiated, then compare what is left:

1. **Rule on the data.** Does it forbid the transfer? This can exclude the hosted model at once.
2. **Connection and time limit.** Must it work offline, or within a fixed time?
3. **Quality.** Does a model that you can run locally succeed on your test cases?
4. **Demand.** What volume, with what peaks?
5. **Cost and skills.** Calculate for the real volume, staff included.

| Criterion | Cloud-hosted, API | Locally hosted |
| --- | --- | --- |
| Start | Quick | Purchase and installation |
| Cost | Follows the use | Mostly fixed; good when busy |
| Peaks | Extra capacity on demand, within quotas | Limited by the hardware bought |
| Choice of model | Includes very large models | Limited by hardware and licence |
| Data | Leaves your network; contract to check | Can stay inside; protection is your work |
| Version of the model | Follows the provider's schedule | Changes when you decide |

The three cases of the introduction now have an answer. The **clinic**, whose policy forbids notes to leave its site, hosts locally and buys enough capacity. The **shop**, with public product data and a seasonal peak, uses a hosted model with a spending limit. The **factory** runs a small model near the machine, because the alarm must be classified even when the link is down.

A **hybrid** design is often the sensible one: requests with sensitive data or a tight time limit go to the local model, the others go to a larger hosted model. The rule that sorts the requests becomes critical: when in doubt, it keeps the request inside.

<!-- section: key-points -->
## Key points

- A hosted model is billed by use and starts quickly; a local model has mostly fixed costs and pays off when it is busy.
- Break-even volume = monthly local cost / hosted price per unit; include staff, energy and spare capacity.
- Cloud capacity follows peaks within quotas; local capacity is what you bought.
- Latency = network + time to first token + generation. Local isn't automatically faster.
- "May not leave the site", "must stay in the country" and "not used for training" are three different requirements.
- Local hosting keeps data inside but leaves you the access control, the logs and the updates.
- Eliminate with the firm constraint first, then compare the costs. A hybrid design sorts requests by sensitivity and need.
