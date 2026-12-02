# QZ-gcp-gail-14-google-models — report

Quiz: `content/gcp-gail/quizzes/14-google-models.yaml`, 10 questions (8 single, 2 multi at positions 6 and 9). Check: 0 problem(s), 0 warning(s).

## Coverage
1.4.1 (q1, q3, q6, q10), 1.4.2 (q5, q7), 1.4.3 (q2, q8), 1.4.4 (q4, q9).

## Major currency issues (chapter and mock bank, not edited)
1. **Imagen is retired.** Model versions and lifecycle page: `imagen-4.0-generate-001`, `imagen-4.0-ultra-generate-001`, all `imagen-3.0-*` and `imagegeneration@002–006` retired on 2026-06-30, upgrade = `gemini-2.5-flash-image`. Gemini API page: "Imagen is Google's legacy image generation model. It is now shut down". The Agent Platform models overview lists Google flagship models as "Gemini, Gemma, Veo, and Lyria" (no Imagen); the Google models page lists no Imagen. The old Vertex AI image overview still says Imagen 4 is GA, but it is marked "no longer being updated".
   - Chapter 14 (Imagen section, choosing table "Imagen (or a Gemini image model)", key points) and chapter 13 (Models table) present Imagen as current: should say retired, Gemini image models (Nano Banana) are the replacement.
   - Mock questions where Imagen is the correct answer for a current need (e.g. gcpgail-1d-imagen-campaign-visuals, -imagen-veo-pairing, -imagen-subject-reference, -imagen-outpaint-banner, -imagen-remove-object, -imagen-negative-prompt, -imagen-person-generation, -imagen-synthid, -imagen-two-use-cases) need review. The objective 1.4.3 names Imagen, so the quiz tests it with the stage stated (q2 explanation, q8 stem).
2. **No GA Gemini Pro text model on 2026-11-30.** `gemini-2.5-pro` retired 2026-10-20 (replacement `gemini-3.8-flash` or `gemini-3.5-flash`); Gemini 3.1 Pro is Preview. The chapter's "Pro" row and mock gcpgail-1c-gemini-pro-reasoning (Pro as correct answer) need review. The quiz never makes Pro correct (q6 uses Flash vs Flash-Lite). Also `gemini-2.5-flash-lite` retired 2026-10-20.
3. **Google Vids**: the Vids help page ("Use AI to generate video clips in Google Vids") no longer names Veo; clips are generated with "Omni" settings. The chapter's "Veo is available in ... Google Vids" is unverified/out of date. Gemini Omni Flash models exist on Agent Platform as Preview. Not tested.
4. Chapter says Imagen and Veo outputs carry SynthID; the Veo 3.1 page lists Content Credentials (C2PA); SynthID was not re-verified. Not tested.

## Facts verified (fetched 2026-12-01)
- Google models page: Flash = "balance of intelligence and latency" / workhorse; Flash-Lite = most cost-efficient, high-volume; Live = real-time bidirectional; image models (2.5 Flash Image, 3.1 Flash Image) GA with conversational editing; Veo 3.1 Generate and Fast GA, Veo 3.1 Lite Preview.
- Veo 3.1 page: GA (veo-3.1-generate-001, retirement May 4, 2027 or later); 4/6/8-second clips; text-to-video, image-to-video, first/last frame, extension, reference images, sound generation; 720p/1080p/4K (Generate).
- Use Gemma page: lightweight open models based on Gemini; small variants for mobile devices and laptops; open weights, tunable; MedGemma, ShieldGemma 2, CodeGemma, etc.; Gemma MaaS in Model Garden.

## Doubts
- q7 assumes hosted Gemini needs connectivity (implicit) and that small Gemma models run on laptops (stated on the Gemma page).
- q2 uses Lyria as a distractor (named as a Google flagship model on the models overview page).
