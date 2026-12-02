# C-gcp-gail-4 — 43-responsible-ai (EN)

Sources fetched 2026-11-30: ai.google/principles, cloud.google.com/responsible-ai, docs.cloud.google.com Sensitive Data Protection pseudonymization page, Gemini data governance page, Agent Platform responsible AI page, Imagen generate-images page (SynthID).

Doubts / choices:
- Length: `wc -w` gives ~1,660 (tables and markup inflate the count) vs the 600–1,200 fundamentals target; chapter 11 is similar. Trim if a reviewer finds it long.
- Explainability: Vertex Explainable AI is deprecated (profile, 2026-03-16), yet the Agent Platform docs still list feature attribution pages; the chapter describes feature attributions as a technique only, without naming the product.
- SynthID: verified only for Imagen images on Agent Platform (watermark on by default); not claimed for Veo or text.
- "Anonymized data is no longer personal data" and "pseudonymized data remains personal data" follow the GDPR concept; not stated on the Google page fetched (it does not define anonymization).
- Google AI Principles: current three headings (Bold innovation / Responsible development and deployment / Collaborative progress, together); older exam prep may still quote the 2018 seven objectives.
