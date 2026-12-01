# QZ-gcp-adp-22-ml-models — report

File: `content/gcp-adp/quizzes/22-ml-models.yaml` (10 questions, English only). Check: 0 problem(s), 0 warning(s).

## Verified (WebFetch, 2026-12-01)
- AI.GENERATE_TEXT: Gemini `temperature` 0.0–1.0, default 0, 0 is deterministic; `max_output_tokens` default 1024, range 1–8192; `prompt` column required (Q1, Q9).
- ML.EVALUATE / evaluation overview: without input data returns metrics generated during training; supervised models use the split options; k-means, PCA, autoencoder, ARIMA_PLUS use all input data; k-means reports Davies-Bouldin index and mean squared distance (Q3, Q8, Q10).
- ML.PREDICT: input column names must match the model's; unused columns are passed through (Q6).
- ARIMA_PLUS_XREG = ARIMA_PLUS with linear external regressors; supports `TIME_SERIES_ID_COL` (Q7).
- Anomaly detection overview: ARIMA_PLUS / ARIMA_PLUS_XREG for time series with `ML.DETECT_ANOMALIES`, no labels needed (Q5).
- Model version aliases: first version gets `default`; default is used when no version is specified; reassigned manually (Q4).

## Doubts / not verified
- Q10: "lower Davies-Bouldin index is better" and "mean squared distance tends to fall as clusters are added" are standard k-means facts; the fetched pages list the metrics without interpreting them.
- Q7: launch stage of ARIMA_PLUS_XREG not stated on the fetched part of the page (no Preview label seen; Preview labels there are only on `AI.FORECAST` and the console UI). `HOLIDAY_REGION` (ARIMA_PLUS option) not re-fetched.

## Chapter vs current docs
- Chapter says `ML.EVALUATE` with no table returns the evaluation split metrics; the docs add that for `ARIMA_PLUS` / `ARIMA_PLUS_XREG`, `ML.EVALUATE` without input data is deprecated in favour of `ML.ARIMA_EVALUATE`. Worth a line in the chapter (and in any bank question that uses `ML.EVALUATE` without input on an ARIMA model).
- Chapter's AI.GENERATE_TEXT facts (temperature 0.0–1.0 default 0, max_output_tokens default 1,024) match the page.
