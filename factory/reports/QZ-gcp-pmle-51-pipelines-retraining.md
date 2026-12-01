# QZ-gcp-pmle-51-pipelines-retraining — report

Quiz: `content/gcp-pmle/quizzes/51-pipelines-retraining.yaml` (10 questions, 8 single + 2 multi, objectives 5.1.1, 5.1.2, 5.1.3, 5.2.1, 5.2.2). Check: 0 problem(s), 0 warning(s).

The mock bank has 112 questions on these objectives; the quiz avoids their decisions: CT definition, TFX for TensorFlow on terabytes, self-managed Kubeflow → Agent Platform Pipelines, a volume-threshold trigger, BigQuery ML `TRANSFORM` applied twice, per-model retraining policies, sklearn `Pipeline` exported as `model.joblib`, canary traffic split inside CT, label leakage (point-in-time + time split), TensorFlow Transform.

## Pages fetched (2026-12-01)
- MLOps: Continuous delivery and automation pipelines in machine learning (levels, triggers, offline/online validation, canary/A-B).
- Build a pipeline (TFX for TensorFlow on terabytes of structured or text data, KFP otherwise); Introduction to Gemini Enterprise Agent Platform Pipelines (serverless, managed ML Metadata).
- Perform feature engineering with the TRANSFORM clause; Export model artifacts for inference and explanation; Serve historical feature values; Get Started with TensorFlow Transform (tensorflow.org).
- Note: the Architecture Center page "Data preprocessing for ML with TensorFlow Transform" now redirects to tensorflow.org.

## Doubts / unverified
- Q7: the export page confirms that scikit-learn pipelines can be exported as `model.joblib` for the prebuilt container. It does not say how instances are passed (lists, no column names), so a `ColumnTransformer` that selects columns by name may need positional selection. The question stays generic.
- Q9: the time-based split is not documented on a fetched Google Cloud page (the reference covers only point-in-time retrieval). The chapter teaches it.
- The export page lists only `model.joblib` for scikit-learn (no `model.pkl`); the bank/chapters could be checked for `model.pkl` mentions.

## Chapter vs current docs
- No error found in the chapter for the facts used here. The chapter gives Workflows as an orchestrator choice; it was not verified in this run and is not tested.
