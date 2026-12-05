# QZ-aip-c01-11-solution-design — report

File: `content/aip-c01/quizzes/11-solution-design.yaml` (10 questions, 1.1.1 ×5, 1.1.2 ×2, 1.1.3 ×3; multi at 7, 8, 9). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- Generative AI Lens overview (wellarchitected/latest/generative-ai-lens/generative-ai-lens.html)
- Converse API (bedrock/latest/userguide/conversation-inference.html)
- Cross-Region inference (bedrock/latest/userguide/cross-region-inference.html)
- Custom Model Import (bedrock/latest/userguide/model-customization-import-model.html)
- Model customization overview (bedrock/latest/userguide/custom-models.html)
- Batch inference (bedrock/latest/userguide/batch-inference.html), Amazon Bedrock Pricing (batch 50 % lower than on-demand)
- AWS CDK Constructs (cdk/v2/guide/constructs.html)

## Doubts / unverified
- Q3 uses fictional prices (stated as an assumption in the stem); no real price is claimed.
- Q6 relies on the Custom Model Import Region list read today: eu-central-1, us-east-1, us-east-2, us-west-2. If AWS adds eu-west-1, option a becomes valid: recheck before publishing.
- Q8 assumes requests above the provisioned capacity are throttled and can be resent on demand through the US geographic profile (design pattern, not a single documented sentence).
- Q9: the pricing page says batch inference is 50 % lower than on-demand; it may apply to select models only (the stem says the model supports batch inference).

## Chapter issues (11-solution-design.en.md)
- "Its six design principles are design for controlled autonomy, …": not on the lens overview page fetched; unverified (may be on a sub-page).
- "first published April 15, 2025": the overview page only shows November 19, 2025; first-publication date unverified.
- The lens overview still says it addresses business applications built with Amazon Q; Q Business is closed to new customers (profile) — the chapter doesn't mention it, nothing to fix, but avoid it in questions.
- Missing fact worth adding to the model-access paragraph: Custom Model Import is available only in eu-central-1, us-east-1, us-east-2 and us-west-2, models must have a context length under 128K, and GPT-OSS imports only in us-east-1 (Q6 tests the Region limit).
- Mock questions: none found wrong.
