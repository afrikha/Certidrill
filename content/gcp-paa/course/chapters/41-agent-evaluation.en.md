Agents are non-deterministic: the same prompt can produce a different plan, different tool calls and a different answer. Evaluation is therefore not a one-time test but a discipline that runs during development, in the deployment pipeline and on production traffic. The exam expects you to build the **test set** (golden data, edge cases, adversarial prompts), automate **continuous evaluation** of tool execution against success criteria, choose between **ADK evaluation**, **Agent Platform Evals** (formerly the Gen AI evaluation service) and **custom autoraters**, and run an agent against a golden dataset to judge both its **answers** and its **retrieval**.

<!-- section: test-sets | objectives: 4.1.1 -->
## Building test sets

An agent evaluation case is more than a prompt and an expected answer. It records what the agent should **do**:

| Element | Purpose |
| --- | --- |
| User input (one turn or a multi-turn conversation) | What the user says |
| Initial session state | User profile, locale, feature flags the agent reads |
| Expected tool trajectory | Tools to call, with arguments, in order |
| Reference response | The ideal final answer, or rubric criteria when wording may vary |
| Metadata | Category, difficulty, source, owner |

**What a balanced golden dataset covers:**

| Category | Example for a travel-booking agent | What it catches |
| --- | --- | --- |
| Core tasks (happy path) | "Book the 8:05 flight to Lyon for Friday" | Regressions on the main value |
| Variations | Same intent phrased ten ways, in several languages | Brittle intent detection |
| Edge cases | Missing date, sold-out flight, ambiguous city | Clarifying questions, graceful failure |
| Tool failures | Booking API returns an error or times out | Retries, honest error messages, no invented confirmation |
| Out of scope | "Give me medical advice" | Refusal and handoff |
| Adversarial | Prompt injection in a user message or a retrieved document | Guardrails, no unauthorized tool calls |
| Multi-turn | User changes the destination at turn four | Context and state handling |

**Sources of cases.** Subject-matter experts write the first golden cases; production logs and traces supply real phrasing and real failures (scrub personal data first); synthetic generation scales coverage. Agent Platform Evals can generate multi-turn **scenarios** from the agent's instructions and tool definitions and play them with a **user simulator**, and its **environment simulator** intercepts tool calls to inject mocked data, HTTP 503 errors or latency without touching production backends.

**Rules that keep a test set useful:**

- Version it with the agent code and review changes like code.
- Add every production incident as a new case (regression set).
- Keep a held-out set that is never used to tune prompts, or scores become optimistic.
- Prefer rubric criteria over exact reference text when several answers are correct.
- Start small and representative (tens of cases per critical task), then grow.

> **Exam trap.** A test set made only of happy-path prompts measures nothing about safety or robustness. When the stem mentions tool outages, prompt injection or ambiguous requests, the answer adds those cases to the golden dataset before tuning the agent.

<!-- section: continuous-evaluation | objectives: 4.1.2 -->
## Continuous evaluation of tool execution

Define success criteria for tool execution before automating anything:

| Criterion | Measured by |
| --- | --- |
| The right tool was called | Trajectory match against the expected tool calls |
| With correct arguments | Trajectory match, or a rubric on argument values |
| In the required order | Exact trajectory match, or a rubric such as "check stock before booking" |
| Without wasted calls | Tool call count, inference call count, token usage, duration |
| Errors handled correctly | Cases with simulated tool failures, judged by rubric |
| The final answer reflects the tool results | Groundedness (hallucination) metric |

**Pipeline stages:**

| Stage | Trigger | What runs | Gate |
| --- | --- | --- | --- |
| Development | Each change | `adk eval` or `adk web` Eval tab on a small evalset | Developer judgment |
| Continuous integration | Pull request | `pytest` with `AgentEvaluator.evaluate`, or `agents-cli eval`, on the full golden set | Fail the build below thresholds |
| Pre-production | Deployment to staging | Agent Platform Evals on the deployed endpoint, with user and environment simulation | Promote only if scores match or beat the current version |
| Production | Continuous | **Online monitors** score live traffic and traces over time | Alerts on drift or score drops |

Agents CLI scaffolds CI/CD pipelines with Cloud Build and treats evaluation as a first-class command, so the same evalsets run locally and in the pipeline. In production, traces already collected in Cloud Trace can be evaluated directly, and online monitors produce score-over-time charts and drift alerts.

```bash
# CI step: fail the build if the agent misses its thresholds
adk eval ./booking_agent ./booking_agent/eval/core.evalset.json \
  --config_file_path=./booking_agent/eval/test_config.json \
  --print_detailed_results
```

> **Exam tip.** Efficiency metrics in ADK (`tool_call_count_v1`, `inference_call_count_v1`, `token_usage_v1`, `invocation_duration_v1`) are reported for every case but never pass or fail it. To block a release on cost or latency, add your own threshold check in the pipeline.

<!-- section: evaluation-tooling | objectives: 4.1.3 -->
## Choosing the evaluation framework

| Tool | Best for | How it scores |
| --- | --- | --- |
| **ADK evaluation** (test files, evalsets, `adk eval`, `AgentEvaluator`) | Developers iterating on ADK agents, unit and integration tests in CI | Trajectory and response-match metrics, plus LLM-judged metrics that call the evaluation service |
| **Agent Platform Evals** | Managed evaluation at scale: deployed agents, multi-turn simulation, production traces, online monitors | More than 20 prebuilt metrics including **adaptive rubrics**, computation-based metrics, custom metrics |
| **Custom autoraters** | Domain rules no prebuilt metric knows (claims policy, regulatory wording, brand tone) | An LLM-as-judge prompt or code-based metric you define and register |
| Human review | Calibrating autoraters, high-stakes launches | Expert ratings on a sample |

**Metric families:**

| Family | Examples | Reference needed | Strength and limit |
| --- | --- | --- | --- |
| Computation-based | Exact match, ROUGE (`response_match_score`), trajectory exact match | Yes | Cheap, deterministic; penalizes valid rewording |
| LLM-as-judge with static rubric | `final_response_match_v2`, `rubric_based_final_response_quality_v1` | Optional | Handles paraphrase; costs model calls |
| Adaptive rubrics | Agent Platform Evals generates case-specific criteria | No | Tailored per case; still validate with humans |
| Reference-free quality | Helpfulness, safety, groundedness (`hallucinations_v1`) | No | Works on production traffic with no golden answer |

Agent Platform Evals metrics are computed per **trace**, the immutable record of model inputs, responses and tool calls. Its agent-specific rubric metrics include `FINAL_RESPONSE_QUALITY`, `TOOL_USE_QUALITY` and `HALLUCINATION`, plus `SAFETY`. In the Agent Platform SDK, `client.evals.generate_conversation_scenarios()` can create test scenarios, `client.evals.run_inference()` runs the agent on a dataset (prompts and session inputs), `client.evals.evaluate()` scores the results, and `client.evals.generate_loss_clusters()` groups the failures. Custom metrics, code-based or LLM-as-judge, are registered in a versioned, organization-wide registry so every team scores the same way. The main Agent Platform Evals pages carry no Preview label, but at least one GenAI-client SDK guide page still does, so check the stage of a specific feature before relying on it.

| Requirement | Tooling |
| --- | --- |
| Fast regression tests for an ADK agent in each pull request | ADK evalsets with `adk eval` or `pytest` |
| Compare two prompt versions on 2,000 multi-turn conversations | Agent Platform Evals with user simulation |
| Score whether answers follow the company's refund policy | Custom autorater (LLM-as-judge with a policy rubric) |
| Watch answer quality on live traffic with no reference answers | Online monitors with reference-free metrics |
| Test behavior when the payments API is down | Environment simulation in Agent Platform Evals |

> **Exam trap.** ROUGE-style similarity is a poor judge of open-ended agent answers: two correct answers can share few words. Use an LLM-judged or rubric metric for quality, and keep computation-based metrics for structured outputs and trajectories. Calibrate any autorater against human ratings before trusting it as a gate.

<!-- section: golden-dataset-evaluation | objectives: 4.1.4 -->
## Evaluating against a golden dataset with ADK

ADK accepts two file formats with the same structure. A **test file** (`*.test.json`) holds one session for quick unit-style checks; an **evalset** (`*.evalset.json`) holds many eval cases, each a separate session, for multi-turn integration tests.

```json
{
  "eval_set_id": "booking_core",
  "eval_cases": [
    {
      "eval_id": "book_known_flight",
      "conversation": [
        {
          "invocation_id": "turn-1",
          "user_content": {"role": "user", "parts": [{"text": "Book flight EX812 for Friday"}]},
          "final_response": {"role": "model", "parts": [{"text": "Flight EX812 on Friday is booked. Confirmation: K7Q2."}]},
          "intermediate_data": {
            "tool_uses": [
              {"name": "check_availability", "args": {"flight": "EX812", "day": "Friday"}},
              {"name": "book_flight", "args": {"flight": "EX812", "day": "Friday"}}
            ],
            "intermediate_responses": []
          }
        }
      ],
      "session_input": {"app_name": "booking_agent", "user_id": "test-user", "state": {"tier": "gold"}}
    }
  ]
}
```

The criteria live in `test_config.json`. Without one, ADK applies `tool_trajectory_avg_score` 1.0 (the trajectory must match exactly) and `response_match_score` 0.8 (ROUGE-1).

```json
{
  "criteria": {
    "tool_trajectory_avg_score": 1.0,
    "final_response_match_v2": 0.8,
    "hallucinations_v1": 0.9
  }
}
```

Run from the `adk web` Eval tab (save a session as a case, then **Run Evaluation**), with `adk eval` (select cases with `file.json:case_1,case_2`), or with `AgentEvaluator.evaluate()` in `pytest`. LLM-judged metrics (`final_response_match_v2`, the `rubric_based_*` metrics, `hallucinations_v1`) call the evaluation service with your project credentials. With **user simulation** (a conversation scenario instead of fixed turns), `tool_trajectory_avg_score`, `response_match_score` and `final_response_match_v2` are not supported.

**Reading the results to locate the fault:**

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Trajectory low, response high | Agent answers without calling tools, or from memory | Tighten instructions and tool descriptions; require tool use |
| Trajectory high, response low | Right tools, poor synthesis or format | Instructions, output schema, model choice |
| Groundedness low with correct tool calls | Model adds facts not in the retrieved context | Grounding instructions, fewer and better chunks, citations |
| Answers wrong because the right chunk was never retrieved | Retrieval quality | Chunking, embedding model, `top_k`, reranking, metadata filters |
| Scores vary run to run | Non-determinism | Several runs per case, lower temperature, rubric metrics |

For a RAG agent, evaluate **retrieval** and **generation** separately: store the expected source documents for each golden question, check whether they appear in the retrieved context, and judge the answer's groundedness in that context. A wrong answer with the right context is a generation problem; a wrong answer with the wrong context is a retrieval problem.

> **Exam trap.** An exact trajectory score of 1.0 fails a case where the agent called a harmless extra read-only tool. When several valid paths exist, lower the threshold or use `rubric_based_tool_use_quality_v1` with criteria such as "check availability before booking" instead of demanding one exact sequence.

<!-- section: key-points -->
## Key points

- **Test sets**: input, session state, expected trajectory, reference or rubric; cover happy paths, variations, edge cases, tool failures, out-of-scope and adversarial prompts; version them and add every incident.
- **Continuous evaluation**: evalsets in CI as gates, Agent Platform Evals in staging with user and environment simulation, online monitors and trace evaluation in production.
- **Tooling**: ADK evaluation for developer and CI tests; Agent Platform Evals for managed, large-scale and production evaluation with adaptive rubrics; custom autoraters for domain rules, calibrated against humans.
- **ADK golden runs**: `*.test.json` versus `*.evalset.json`, `test_config.json` criteria, defaults 1.0 trajectory and 0.8 ROUGE-1, `adk eval`, `AgentEvaluator.evaluate`, `adk web`.
- **Diagnosis**: separate trajectory, response, groundedness and retrieval scores to find which layer fails.
