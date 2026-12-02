# Q-gcp-gail-1d — report

22 questions in `content/gcp-gail/questions/fundamentals/` (prefix `gcpgail-1d-`): 1.4.3 Imagen 11 (10 single + 1 multi), 1.4.4 Veo 11 single. Difficulty 9 / 10 / 3. Validator: 0 problem(s). No existing gcp-gail questions to deduplicate against at writing time.

## Main doubt: Imagen is retired on Google Cloud
- "Model versions and lifecycle" (Agent Platform docs, fetched 2026-11-30) lists **every Imagen model as retired on 2026-06-30** (imagen-4.0-*, imagen-3.0-*, imagegeneration@00x; imagetext 2025-09-24), with `gemini-2.5-flash-image` as the replacement. The "Google models" page no longer lists Imagen; image generation is now offered by Gemini image models (Nano Banana family). The Imagen docs survive only as "deprecated Imagen pages" under the old Vertex AI URLs.
- The exam guide (undated PDF) still lists Imagen under 1.4 ("use cases and strengths"), so the questions test Imagen as a model family (text-to-image, editing, SynthID, person generation, negative prompt, subject customization) and never say it is currently available on Agent Platform. References point to the deprecated Vertex AI Imagen pages (the only Imagen docs left). Architect decision needed: keep, rephrase around "Gemini image generation", or deactivate 1.4.3 questions.
- Consequence for distractors: Gemini image models generate images and Gemini Omni (GA) generates video, so Gemini is never used as a wrong option in an image- or video-generation question.

## Other notes
- Veo facts from the "Veo 3.1" page: GA models Generate and Fast (Lite is Preview, not used); 4/6/8 s clips; text-to-video, image-to-video, first/last frame, extension, reference images (not Lite), sound generation, Content Credentials (C2PA). Veo 3.0 and 2.0 retired 2026-06-30; Veo 3.1 retirement "May 4, 2027 or later", replacement `gemini-omni-1.2-flash` — the Veo bank may age quickly.
- SynthID could not be verified for Veo on Google Cloud docs (only C2PA), so the Veo provenance question uses Content Credentials; SynthID is used only for Imagen (`addWatermark` default true, verified).
- Celebrity filter (Veo responsible AI page): photorealistic depictions of prominent people are rejected unless the project is allowlisted — question wording says "unless specifically allowed by Google".
- No version numbers in any stem or option.
