# QZ-gcp-pmle-22-notebooks-experiments (2026-12-01)

File: `content/gcp-pmle/quizzes/22-notebooks-experiments.yaml`. It has 10 questions in English only: 8 single and 2 multi (07 and 09, choose two, 5 options, no scoring note). Difficulty runs 1,1,2,2,2,3,3,3,3,3.
Objectives: 2.2.1 (02, 06), 2.2.2 (04), 2.2.3 (08), 2.3.1 (03, 10), 2.3.2 (01, 07), 2.3.3 (05, 09).
Check: `npx tsx factory/check-quiz.ts gcp-pmle 22-notebooks-experiments` gives 0 problem(s) and 0 warning(s).

## Pages fetched
- Workbench: the `.../workbench/instances/schedule-notebook-run` URL now serves "Introduction to Agent Platform Workbench". It covers the executor limit under VPC SC, idle shutdown, third-party credentials and conda kernels.
- Colab Enterprise: Schedule a notebook run
- Ray on Agent Platform overview
- Experiments: Manually log data to an experiment run
- Gen AI evaluation service overview
- AutoML: Evaluate classification and regression models
- Model Garden: Use models in Model Garden
- ML Metadata introduction
- VPC Service Controls with Gemini Enterprise Agent Platform

## Doubts and unverified facts
- 02: The default idle-shutdown delay isn't on the fetched page, so the question doesn't state it.
- 03: The fetched Ray page shows no launch stage label, so I assumed GA.
- 06: The Workbench page confirms third-party credentials through Workforce Identity Federation, with access granted "by assigning a workforce pool principal" to the instance's service account. "Workload Identity Federation is for workloads, not people" comes from IAM knowledge and wasn't fetched.
- 08: The fetched Model Garden excerpt confirms only "undeploy to stop using resources". The comparison of per-request billing for managed models with machine billing for self-deployed models comes from the chapter and long-standing knowledge.
- 09: The ML Metadata page excerpt doesn't say that Pipelines records lineage automatically. The chapter says so, and so does report Q-gcp-pmle-2b. Summary metrics holding one value per key is inferred from "single-value scalars".
- 10: The VPC SC page lists Agent Platform Pipelines as supported and documents PyPI downloads timing out, with custom containers or Artifact Registry as the workarounds. I didn't verify on that page whether the Colab Enterprise schedules work under VPC SC, so Colab isn't offered as an option.
- Naming: the fetched page title is still "Gen AI evaluation service overview". The code sample uses `client.evals`. The profile's name "Evals" isn't the page title yet, and no question depends on it.
- Chapter 22: the experiments page says that once a run's `experiment_tensorboard` is set, it can't be changed. The chapter doesn't say this, and it could be added. The chapter's claim that Colab Enterprise notebook code uses the user's credentials by default matches the schedule page: runs use end-user credentials only if the runtime template enables them, otherwise a service account. Consider saying in the chapter that scheduled runs depend on the template setting.
