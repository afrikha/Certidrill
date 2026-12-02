# Q-gcp-cdl-3c — report

27 questions (`gcpcdl-3c-*`, `content/gcp-cdl/questions/ai/`): 3.2.4 ×9, 3.2.5 ×9, 3.2.6 ×9; single 22, multi 5; difficulty 10 / 13 / 4. EN + FR. Validator: 0 problem(s), 0 warning(s).

## Sources fetched (2026-11-30/12-01)
- AutoML beginner's guide; Choose a training method (AutoML codeless, no data science expertise, limited hyperparameter control, predefined objectives, "quickly prototype models and explore new datasets"; custom training any objective; BigQuery ML).
- Agent Studio overview + Agent Studio capabilities (prompt design, side-by-side comparison, grounding in enterprise data via RAG Engine / Agent Search, agent design).
- Introduction to tuning (supervised fine-tuning with hundreds to thousands of labeled examples; start with prompting, tune when needed).
- AI Hypercomputer overview (three layers, GKE / Cluster Director, high-throughput storage against I/O bottlenecks, goodput) and Consumption options for AI Hypercomputer (on-demand best-effort, Spot preemptible, flex-start up to 7 days, reservations very high assurance + CUDs, future reservations in calendar mode up to 90 days).
- BigQuery ML introduction (model types, remote and imported models: TensorFlow, TF Lite, ONNX, XGBoost), End-to-end user journeys (ML.EVALUATE, ML.PREDICT), BigQuery Generative AI overview (Gemini from SQL).

## Doubts
- **Agent Studio and tuning**: neither Agent Studio page mentions model tuning, so tuning questions say "tune a Gemini model on Agent Platform", not "in Agent Studio". The course chapter 32 (3.2.4 table) says Agent Studio lets you "tune" models: the course may need to be corrected.
- **Overlap with 3b (3.2.1 / 3.2.3)**: `gcpcdl-3c-automl-defect-images` uses the course's classic trap (pre-trained Vision API vs AutoML on own labeled images). Batch 3b may test the same decision under 3.2.1 or 3.2.3. Its files did not exist when this batch was written, so check for duplicates.
- **Overlap with 1b (1.1.4)**: 1b already covers the AI Hypercomputer definition and layers, TPUs, DWS/flex-start for a GPU block, Spot for checkpointed batch inference, and BigQuery ML forecasting. This batch tests other decisions: reservations, on-demand, calendar mode, cost levers, storage bottleneck, GKE, open frameworks, imported models, segmentation, churn classification, Gemini from SQL.
- **Depth**: calendar-mode future reservations (`gcpcdl-3c-hyper-calendar-mode`, d3) and BigQuery ML model types (k-means, logistic regression) may go beyond the foundational level. Removable if the reviewer judges them too deep.
- **French terms not checked on Google's French docs**: « réservation future en mode calendrier (calendar mode) », « remise sur engagement d'utilisation », « VM flex-start », « réglage supervisé (supervised fine-tuning) », « ancrer » (grounding). The 2nd, 3rd and 5th follow course chapter 32.
- Reference title "Generative AI overview" (BigQuery) is as fetched, with no "| BigQuery | Google Cloud Documentation" suffix.
