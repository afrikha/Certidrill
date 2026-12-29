Every Copilot answer is the end of a round trip: context leaves the editor, is filtered, reaches a model, comes back through more filters and waits for a person to accept it. Exam questions ask which data takes that trip, who may reuse it, in which order the steps happen, and which weakness comes from the model rather than from the service.

<!-- section: data-by-plan | objectives: 3.1.1 -->
## Which data is collected, kept or used for training

Three questions are easy to confuse. Keep them apart:

- **Processing**: to answer, Copilot must send your prompt and its context to a model. This happens on every plan and no setting avoids it for a cloud-hosted model.
- **Retention**: how long GitHub, or the company that hosts the model, keeps prompts and outputs.
- **Training**: whether the data may be used to improve AI models.

Training depends on the plan first, then on a setting:

| Plan | Used to train AI models? | Who decides |
| --- | --- | --- |
| Copilot Free, Pro, Pro+, Max | Possibly, since 24 April 2026: inputs, outputs, code snippets and associated context | The user, who can opt out in the personal Copilot settings |
| Copilot Business, Copilot Enterprise | No | Nobody has to act: the data protection agreement forbids it without the customer's authorization |

The personal setting is **Allow GitHub to use my data for AI model training**; set it to **Disabled** to opt out. People who receive Copilot for free through GitHub Education as students or teachers aren't affected by the change of April 2026. A user with a Business or Enterprise seat doesn't see the setting at all, because it has no purpose there.

> **Exam trap.** On an individual plan, training is opt-**out**: doing nothing leaves it possible. On Business and Enterprise there is nothing to opt out of. An answer that asks an organization owner to "disable training for every member" solves a problem that doesn't exist.

Retention has no single figure. It depends on the plan, the settings, the surface (editor, command line, website) and the model:

- For most models, GitHub has zero data retention agreements or equivalent commitments with the external provider, and these providers commit not to train on the data.
- A few models are exceptions: their provider keeps prompts and outputs by default to detect harmful use. An administrator must check the documentation of a model before enabling it.
- For current periods, GitHub refers to its Copilot Trust Center. Distrust any answer that gives one retention period for all of Copilot.

Other data that a question may mention:

| Data | What happens to it |
| --- | --- |
| Repository index used for semantic search | Built to find relevant code; **not** used to train models |
| Session of Copilot CLI or the GitHub Copilot app | Stored on the machine and, by default, synced to the user's GitHub account. With Business or Enterprise, syncing requires that the policy **Store local sessions in the Cloud** allow it |
| Cloud agent session run with GitHub Actions | Its log stays on GitHub, visible by default to people with access to the repository |
| Repository URL sent to look up content exclusions | Sent so that the server returns the right rules; not logged |
| Web search from chat | Off by default for an individual. When it is on, a search query built from the prompt goes to Bing, under Microsoft's privacy statement |
| Thumbs up or down, accepted or rejected suggestions | Feedback signals |

<!-- section: path-of-a-request | objectives: 3.1.2 -->
## Where a request travels

```text
Editor, CLI or website
   |  1. prompt + context, over HTTPS
   v
GitHub Copilot service: proxy and input filters
   |  2. filtered prompt
   v
Model host (depends on the model selected)
   |  3. raw answer
   v
GitHub Copilot service: output filters, public code check
   |  4. approved answer
   v
Editor, CLI or website: display, then your decision
```

- The client connects to GitHub **directly over HTTPS**. On a corporate network, it can go through an HTTP proxy and trust the certificates of the company; the administrator of the firewall must allow the Copilot addresses.
- The **proxy** of the Copilot service is not your corporate proxy. It sits on GitHub's side, in front of the model, and blocks attempts to manipulate the system or to make it reveal its instructions.
- The **model host** varies with the model: Azure, OpenAI, Amazon Web Services, Anthropic, Google Cloud, xAI, or Fireworks AI for some open-weight models. Selecting another model in chat can therefore change the company that processes the prompt.
- **Inline suggestions** have their own models: hosted on Azure for Copilot Business and Copilot Enterprise.
- With the models that GitHub provides, the answer returns through GitHub's filters before it is displayed.

Three variations matter:

| Situation | What changes |
| --- | --- |
| Bring your own key (BYOK), added by a user in a client | The client sends the prompt **directly to the provider**, not through GitHub's Copilot API. The provider's retention and privacy terms apply. In agent mode, some built-in actions can keep using Copilot's own models |
| Custom models added by an organization or an enterprise (public preview) | An administrator holds the provider's key, and the requests **pass through GitHub's Copilot API**. The provider's terms apply too |
| Copilot connected to an MCP server | A tool call can send data to that server, which is outside the path above and has its own rules |

> **Exam trap.** The model doesn't run in the editor. The extension gathers context and shows results; generation takes place on a remote host. An editor that is offline gets no new suggestion from a cloud-hosted model.

<!-- section: gathering-context | objectives: 3.1.3 -->
## How context becomes a prompt

What you type is only part of what the model receives. For an **inline suggestion**, there may be no typed request at all: the code around the cursor is the request.

| Ingredient | Why it helps |
| --- | --- |
| Code **before** the cursor | What you were writing: signature, comment, imports |
| Code **after** the cursor | What the suggestion must connect to |
| File name, path and type | Language, and the role of the file (`invoice.test.ts` announces a test) |
| Snippets from other open tabs | Neighboring types, conventions, functions to call |
| Recent edits | Basis for next edit suggestions |
| Project structure, languages and frameworks | Style and libraries that fit |

Using both sides of the cursor is called **fill-in-the-middle**. With it, Copilot can complete the body of a function whose closing lines and callers already exist, instead of continuing the text as if nothing followed.

In **chat**, the prompt adds your question, the conversation history, the selection or files you attached, the custom instructions of the repository and, if needed, results of a search in the indexed code. **Agents** go further: they search and read files on their own, and each result enters the context.

The whole project is never sent as a block. Copilot selects what seems relevant, because the model reads a limited amount of text. This has three consequences:

1. A file that is neither open, attached nor found by a search has no influence.
2. Irrelevant open tabs take the place of useful ones.
3. An excluded file (see content exclusion) is left out: it isn't completed and doesn't inform suggestions elsewhere. The IDE can still pass on indirect information about it, such as a type shown on hover.

> **Exam tip.** "Suggestions ignore the types of our shared library" calls for more context: open or attach the file that declares the types. Changing the model or the plan is not the first step.

<!-- section: filters | objectives: 3.1.4 -->
## What the filters check, before and after the model

| Stage | Check | Result when it fails |
| --- | --- | --- |
| Before the model | Attempts to hack the prompt or to extract system information (proxy) | The request is blocked |
| Before the model | Hateful, offensive or otherwise harmful content | The request is refused |
| After the model | Harmful or offensive content, again | The content is removed |
| After the model | Code quality: frequent bugs and vulnerable patterns such as SQL injection or cross-site scripting | The suggestion is cut or discarded |
| After the model | Matches with public code, **if the setting is Block** | The matching suggestion isn't shown |

Harmful content is thus checked **twice**; public code only **once**, on the output, since the question is what the model produced.

The public code check compares the suggestion, with about 150 characters of the code around it, with an index of public repositories on GitHub:

| Setting for suggestions matching public code | Behavior |
| --- | --- |
| **Block** | A match or near match is not displayed |
| **Allow** | The suggestion is displayed, with references to the matching repositories and their licenses if found |

The index contains neither private repositories nor code hosted outside GitHub, and it is refreshed periodically. "No match" therefore doesn't prove that the code is original.

Microsoft Learn also describes a filter for personal data on the way in. Treat it as a net, not as permission: secrets and customer records don't belong in a prompt.

> **Exam trap.** Filters reduce risk; they don't certify the code. A suggestion that passed every filter can still contain a vulnerability or a logic error. "The security filter ran, so the review can be skipped" is always wrong.

<!-- section: suggestion-life-cycle | objectives: 3.2.1 -->
## The life of a code suggestion, step by step

1. **Trigger**: you type or pause, or write a comment that describes the code.
2. **Gather context**: the extension collects the code around the cursor, details of the file and snippets from open tabs.
3. **Build and send the prompt**: the pieces are assembled and sent over HTTPS.
4. **Filter the input**: proxy checks, then harmful content.
5. **Generate**: the model predicts the most likely text or edit.
6. **Filter the output**: harmful content, code quality, public code if blocked.
7. **Display**: dimmed text at the cursor, or an edit proposed elsewhere in the file. The file hasn't changed.
8. **Decide**: accept all, accept a part, dismiss, or keep typing.
9. **Repeat**: the accepted text is now part of the context of the next suggestion.

GitHub's documentation groups the same path into four phases: input processing, language model analysis, response generation, output formatting. A question can use either vocabulary; the order is identical.

Points often tested:

- Context is gathered **before** the prompt is sent, and filters surround the model on both sides.
- Nothing is written to the file before step 8. Human approval is the last control, and it comes after all the automatic ones.
- Step 9 explains why quality drifts: accepting a poor suggestion makes similar ones more likely, since it becomes an example.
- Chat follows the same path, plus the conversation history on the way in and formatting (highlighted code, links to the sources used) on the way out.

<!-- section: model-limits | objectives: 3.2.2 -->
## Limits that come from the model

| Limit | What you see | What to do |
| --- | --- | --- |
| **Training data has a date** | Suggestions with an old version of an API, or ignorance of a recent library | Give the current documentation or an example, or use web search if allowed |
| **Training data reflects public code** | Common habits, including bad ones; biases in names, comments or design | Set conventions, review |
| **Uneven language coverage** | Good results in JavaScript, which is widespread in public repositories; weaker ones in a rare or in-house language | Provide more examples, test more |
| **Limited context window** | In a long session, forgotten constraints; in a large project, files that were not considered | Attach what matters, split the task, start a new session |
| **Probabilistic generation** | The same prompt gives different answers | Judge each answer; don't expect a reproducible result |
| **Plausibility, not truth** | Functions, options or packages that don't exist, stated with confidence | Compile, test, check dependencies |

The **context window** is the total text, counted in tokens, that a model can consider at once. System instructions, tool definitions, your messages, the answers and the results of tools all share it. Its size varies from one model to another, so a figure learned for one model says nothing about the others.

The model predicts; it doesn't run your code or prove it. Agents can run tests, which gives them feedback, but the text they write still comes from a prediction. Prompts in natural language also work best in English, the main supported language of Copilot Chat.

> **Exam trap.** Accepting or rejecting suggestions doesn't teach your conventions to the model during the session. It follows them because they are in the **context**: open files, instructions, conversation. Close them, and the effect stops.

To link symptom and cause: a *recent* API unknown to Copilot points to the training data; a *file of the project* that it ignores points to the context; an answer that *changes* between two attempts points to probabilistic generation; a suggestion that *disappears* points to a filter.

<!-- section: key-points -->
## Key points

- Processing, retention and training are three separate matters. Business and Enterprise data never trains models without the customer's authorization; individual plans allow it unless the user opts out.
- The route is editor, GitHub service, model host, GitHub service, editor. The host depends on the model. A key that a user adds goes straight to the provider, whose terms apply; the models added by a company pass through GitHub.
- Context = code before and after the cursor, file name and type, open tabs, and in chat the history, attachments and instructions.
- Filters run before and after the model; the public code check applies to the output, over about 150 characters with the surrounding code.
- A suggestion changes the file only when a person accepts it.
- Dated knowledge, context window, chance and uneven language coverage are limits of the model: no filter removes them.
