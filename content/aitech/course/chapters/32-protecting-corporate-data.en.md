On a Friday evening, a sales manager pastes a customer contract into a free public chat tool and asks for a summary. The summary is excellent. The contract contains prices, names, a bank account and a confidentiality clause, and it has just left the company for a service nobody has examined. Protecting corporate data in AI systems starts with this ordinary case, then follows the data through the approved systems: prompts, retrieved documents, vector databases, logs, agents. This chapter covers privacy (is this use of the data permitted and limited?) and security (who can reach the data, and how is it protected?). Personal data inside an analysis is in chapter 43, attacks in chapter 33.

<!-- section: where-data-goes | objectives: 3.2.1, 3.2.2 -->
## Where the data goes

People think of the answer on the screen. In an AI system, the data passes through many more places, and each one can expose it.

| Place | What it can contain | Often forgotten because |
| --- | --- | --- |
| Prompt and attached files | Contracts, source code, customer lists | It feels like a private conversation |
| Retrieved documents (RAG) | Everything the search is allowed to read | The user never sees the search |
| Tool calls of an agent | Names, identifiers, amounts sent to another system | They are not in the final answer |
| Conversation history and memory | Data from earlier questions | It stays after the task is finished |
| Logs and traces | Full prompts and answers | They are made for debugging, and read by many people |
| Vector database and its backups | Numbers that represent the texts | "They are only numbers" |
| Training or fine-tuning data | Examples taken from real cases | The model may repeat them later |

Follow the data of a question through these places and ask three things at each stop: who can read it, how long it stays, and whether it may be reused.

<!-- section: privacy-rules | objectives: 3.2.1 -->
## Privacy: permitted, limited, for a stated purpose

**Personal data** is information about an identified or identifiable person: a customer, an employee, a patient. **Confidential business data** may concern nobody: a price list, a recipe, source code. Both need protection, but privacy adds a question: may we use this person's data for this purpose at all? Access rights alone do not answer it. An employee who is allowed to open the customer file is not automatically allowed to feed it to a model for a new purpose.

Four principles guide the choice:

| Principle | In practice |
| --- | --- |
| **Purpose** | Data collected to deliver an order is not free material to train a model |
| **Minimization** | Send only the fields the task needs |
| **Limited retention** | Prompts, files and histories are deleted after a defined time |
| **Control over the life cycle** | The protection lasts from collection to deletion, copies included |

Minimization is the cheapest control, because data that was never sent can't leak from the service. Compare two prompts for the same task.

```text
Prompt 1
Summarize this complaint and propose a reply:
Customer: Maria Lindqvist, born 1981-04-12, account 4471-20918
Phone 555-0142, 18 Harbor Street
"The router I received on 3 May restarts every hour. I want a refund."

Prompt 2
Summarize this complaint and propose a reply:
Customer: [CUSTOMER]
"The router I received on 3 May restarts every hour. I want a refund."
```

The model loses nothing useful: neither the birth date nor the account helps to answer. The application puts the name back afterwards. Be careful with the word "anonymous", which is used in several senses. If the company keeps a table that links each code to a name, it can find the person again. So can someone who combines a rare job, a small town and a date. Look at the data, not at the label.

> **Exam trap.** Minimization comes before protection. If the task doesn't need the salary, the best answer is not "encrypt the salary" but "don't send it".

<!-- section: public-tools | objectives: 3.2.1 -->
## Public tools and approved services

The Friday case has a precise problem: nobody has checked the conditions of the service. A service that uses prompts to improve its models may expose them later, and unclear terms are a risk in themselves. Before approving a service, the company obtains written answers:

- Are our prompts, files and answers used to train or improve a model?
- How long are they kept, and can we require deletion?
- Who can read them: the provider's staff, its subcontractors?
- In which countries are they stored and processed?
- What happens after an incident, and how fast are we told?
- Can we control access with our own accounts, and obtain the logs?

Payment is not the criterion. A paid service may keep data for a long time; the contract and the settings decide. Prefer a technical setting that prevents training and retention to a sentence in a policy.

| Situation | Reasonable decision |
| --- | --- |
| Text already published on the company's website | A public tool may be acceptable if the policy allows it |
| Internal but not sensitive document | Approved service, under contract |
| Customer data, contracts, source code | Approved service whose terms cover this class of data, with minimization |
| Data that must not leave the company's network, by contract or by law | A model hosted inside the company, or no AI for this task |

Hosting the model locally keeps the prompts inside, which answers the last line. It does not protect them from colleagues, from badly protected logs or from an unpatched server: chapter 12 compares the options.

> **Exam trap.** Blocking every AI tool looks strict, but the need remains, and people use a phone or a personal account that nobody sees. When a case shows employees using unapproved tools, the durable answer combines an approved service, a clear rule, training, and technical checks on what leaves.

<!-- section: classification | objectives: 3.2.1, 3.2.2 -->
## Classify first, then decide

**Classification** gives each document a level, and the level decides what an AI system may do with it.

```text
Extract of an internal rule on AI tools

Class          Public tool   Approved hosted service   Internal model
Public         allowed       allowed                   allowed
Internal       forbidden     allowed                   allowed
Confidential   forbidden     allowed, fields reduced   allowed
Restricted     forbidden     forbidden                 allowed, named users
```

Take the class, then the tool, then the condition. A confidential contract may go to the approved service, but not with every field. A restricted acquisition plan stays on the internal model, and only for named users.

The labels also feed the tools. A **data loss prevention** check (DLP) inspects what leaves and can block a file marked confidential. It helps against mistakes, with limits: a rule that searches for the shape of a card number can miss the same number in a picture or written in words. Combine the detection with labels, training and minimization.

A combination of allowed sources can also reveal something forbidden. A budget, a hiring plan and a travel calendar are each internal; together they may announce an acquisition.

<!-- section: retrieval-access | objectives: 3.2.2 -->
## Access rights and retrieved documents

A company connects an assistant to its shared drives. The next day, a trainee asks "What are the salaries of the directors?" and receives them. The model answered with the documents it was given. The error is in the access.

Two possible causes, two corrections:

| Cause | Correction |
| --- | --- |
| The search runs with a powerful technical account and ignores who asks | Apply the rights of the user in the search itself, for each document or passage |
| The folder was open to everybody for years, and nobody noticed | Correct the rights of the folder; the assistant only made the error visible |

The check must come **before** the retrieval. If a forbidden passage reaches the model, it is too late: the model may quote it, summarize it or let it be guessed. An output filter can catch some of it, never all. Give the rights to the passage and not only to the file, because a public report can contain one confidential page. For very sensitive groups, such as two customers who compete, separate indexes are safer than one index with labels.

> **Exam trap.** "Add to the system prompt: never reveal salaries" is not an access control. The model can be led to ignore the instruction, and the instruction itself can be discovered. Authorization is decided by code, with the identity of the user, outside the model.

Agents follow the same logic. An agent that acts for a user should reach only what that user may reach, with the smallest rights the task needs (chapter 62).

<!-- section: security-controls | objectives: 3.2.2 -->
## Security controls along the path

| Risk | Control | What the control doesn't do |
| --- | --- | --- |
| Interception or theft of a disk | Encryption in transit and at rest | It doesn't stop an authorized account that asks too much |
| Stolen account | Strong authentication, few rights, quick removal of leavers | It doesn't correct a badly shared folder |
| Key or password in a prompt | Keep secrets in a secret store, used by the code | A hidden prompt is not a secret store |
| Logs readable by everybody | Mask before writing, restrict readers, delete after a set time | Masking doesn't catch every form of a name |
| Copy of the vector database | Same protection as the source documents | Storing "only vectors" protects nothing by itself |
| Unusual volume of questions | Quotas, alerts, review of the logs | It detects or slows; it doesn't classify the data |

Two lines deserve a word. **Embeddings** are not a form of encryption: researchers have reconstructed a good part of the original text from stolen vectors. A leaked vector database is treated as a leak of the documents. When a document is deleted, its passages and vectors must be deleted too, or the assistant continues to quote it.

**Logs** are useful for quality and investigations, and they collect everything people typed. The answer may be clean while its trace, open to 300 engineers, holds the full customer file.

Training is the least reversible step. A fine-tuned model can memorize rare examples and repeat them. Deleting the source file afterwards does not remove what the model has learned: the model has to be withdrawn, or trained again without those examples. Remove personal data and secrets **before** fine-tuning. If the facts must stay under access control or be deleted on request, keep them in documents that the system retrieves, not in the model.

<!-- section: data-incident | objectives: 3.2.1, 3.2.2 -->
## When data has already left

Back to the contract pasted on Friday. The good order is:

1. **Report** at once to the security or privacy contact.
2. **Contain**: delete the conversation if possible, ask the provider for deletion, change any password or key that was in the text.
3. **Assess**: which data, how many people, which terms apply to the service, which contracts require a notice.
4. **Notify** the customer, the authority or the persons if the law or the contract requires it. This is a decision for the privacy and legal teams.
5. **Prevent**: ask why the person used that tool. If no approved service existed, a reminder won't be enough.

Deleting the conversation from the screen doesn't prove that every copy is gone. A key that was exposed must be replaced, even if the message was deleted a minute later.

<!-- section: key-points -->
## Key points

- Follow the data everywhere: prompt, retrieval, tool calls, memory, logs, vectors, training. The answer on the screen is only one exit.
- Privacy asks whether the use is permitted and limited; security asks who can reach the data. A case may fail one and pass the other.
- Send only what the task needs. Data that was never sent doesn't leak from the service.
- An approved service has checked terms on training, retention, access and location.
- The class of the data decides which tool may receive it.
- Apply the user's rights before retrieval, in code. A system prompt or an output filter is not an access control.
- Vectors and logs deserve the protection of the documents they come from.
- What a model has learned is hard to remove: clean the data before fine-tuning.
- After a leak: report, contain, assess, notify if required, and correct the cause.
