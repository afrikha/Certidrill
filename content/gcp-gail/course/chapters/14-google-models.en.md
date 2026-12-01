Google offers several families of foundation models, each with its own strengths. The exam describes a business need (reason over long documents, run a model on a device, create a product image, produce a short promotional clip) and asks which model fits. Learn the family, what it produces, how it is delivered (managed service or open weights) and where it is available; version numbers change often and are not what the exam tests.

<!-- section: gemini | objectives: 1.4.1 -->
## Gemini: Google's multimodal flagship

**Gemini** is Google's most capable family of foundation models, built by Google DeepMind. It is **multimodal**: one model understands text, code, images, audio, video and documents in the same prompt, and reasons across them. It also supports a very **long context window** (around one million tokens in the current models), so a whole contract set, codebase or hours of transcripts fit in a single request.

Gemini is offered in tiers that trade capability for speed and cost:

| Tier | Best for |
| --- | --- |
| **Most capable tier** (Pro in earlier generations; the frontier Gemini 4 models in late 2026) | The most complex tasks: deep reasoning, analysis of long documents, advanced coding |
| **Flash** | The "workhorse": a balance of intelligence, speed and cost for most production workloads |
| **Flash-Lite** | The most cost-efficient tier for high-volume, latency-sensitive tasks (classification, simple extraction, routing) |
| **Specialized models** | Image generation and editing (Gemini image models, nicknamed Nano Banana), live voice conversations, text-to-speech, embeddings |

> **Exam trap.** Tier names and launch stages change quickly. On Agent Platform, Gemini 2.5 Pro retired on October 20, 2026 and Gemini 3.1 Pro is in Preview, so no Pro model is generally available in December 2026. The exam tests the trade-off (capability vs speed and cost), not a version name: pick the most capable generally available model only when the stem puts quality above cost and latency.

Gemini is a **proprietary** model consumed as a **managed service**: you call it, Google hosts it. The same model family powers many surfaces:

| Surface | Audience |
| --- | --- |
| **Gemini app** | Individuals |
| **Google Workspace with Gemini** and **Gemini Enterprise** | Employees of an organization |
| **Gemini Enterprise Agent Platform** (Agent Platform) | Enterprise developers building applications and agents on Google Cloud |
| **Gemini API** through **Google AI Studio** | Developers prototyping and building quickly |

Typical use cases: summarize and compare long reports, answer questions over documents and images together, write and explain code, extract data from scanned forms, power chat assistants and agents that plan and call tools.

> **Exam tip.** When a scenario mixes content types (a video plus its transcript plus a spreadsheet) or needs reasoning over a large amount of content at once, the answer is Gemini.

<!-- section: gemma | objectives: 1.4.2 -->
## Gemma: lightweight open models

**Gemma** is a family of **lightweight, open models** built from the same research and technology as Gemini. Google publishes the **model weights**, so an organization can download them, run them where it wants and adapt them.

| Characteristic | What it means for a business |
| --- | --- |
| **Open weights** | Full control: inspect, fine-tune and deploy the model yourself |
| **Small sizes** (from a few billion parameters) | Runs on mobile and IoT devices, laptops and workstations, as well as cloud servers |
| **Runs anywhere** | On-premises, at the edge, offline, or in a controlled environment where data must not leave |
| **Customizable** | Fine-tune on your own data for a narrow task; specialized variants exist (for example MedGemma for health, ShieldGemma for safety classification) |
| **On Google Cloud** | Available in **Model Garden** of Agent Platform, as a managed model or deployed on your own endpoints, or on GKE |

Choose Gemma when the requirement is **local or on-device execution**, **no dependence on a hosted API**, **full control over the model**, or a **small, cheap, specialized model** tuned for one task.

> **Exam trap.** Gemma is not "a smaller Gemini you call as an API". Gemini is proprietary and hosted by Google; Gemma is open and you run it. A requirement such as "the model must run inside our factory network without internet access" points to Gemma, not Gemini.

<!-- section: imagen | objectives: 1.4.3 -->
## Imagen and Gemini image generation

**Imagen** was Google's **text-to-image** model family: it produced photorealistic or stylized images from a text description. The exam guide still names it, so know what it did:

| Capability | Example use |
| --- | --- |
| **Generate** images from a prompt | Campaign visuals, product concept art, illustrations |
| **Edit** an image with a mask (change or extend an area, replace a background) | Place a product in a new setting without a photo shoot |
| **Upscale** an image | Increase resolution for print or large displays |
| **Customize** with a subject or a style | Keep brand style or a specific product consistent across images |

Imagen images carried a **SynthID** invisible digital watermark, on by default, so AI-generated content could be identified later.

**Imagen is retired on Google Cloud**: every Imagen model on Agent Platform reached its retirement date on June 30, 2026, and the recommended upgrade is a **Gemini image model** (Nano Banana family). Gemini image models generate images from text, edit images, mix images and text in one response and support conversational, multi-turn editing. Images they generate on Agent Platform automatically carry **Content Credentials** (signed C2PA metadata that records the origin of the file).

> **Exam tip.** "Create or edit a marketing image from a description" is image generation: in the exam guide's vocabulary that is Imagen; on Google Cloud today it is a Gemini image model. Neither answer fits a request to **generate video** or to **analyze** images.

<!-- section: veo | objectives: 1.4.4 -->
## Veo: video generation

**Veo** is Google DeepMind's **video generation** model. It creates short, high-definition video clips (up to 1080p and 4K in the current version) from a **text prompt** or from **images** (a starting frame, first and last frames, reference images), and can **extend** or **edit** videos.

Since Veo 3, it generates **native audio** together with the video: sound effects, ambient noise and dialogue. Google DeepMind marks Veo videos with **SynthID**, and on Agent Platform they also carry **Content Credentials**.

Use cases: promotional and social media videos, product demonstrations, storyboards and previsualization for film or advertising, training content. Veo is available in Agent Platform (including Agent Media Studio), the Gemini API and Google AI Studio, the Gemini app, and creative tools such as Flow and Google Vids.

> **Exam trap.** Image models produce **still images**; Veo produces **video**. Gemini understands images and video as input, but a requirement to **generate a video clip** from a description points to Veo, Google's dedicated video generation family.

<!-- section: choosing-google-model | objectives: 1.4.1, 1.4.2, 1.4.3, 1.4.4 -->
## Choosing among Google's models

| Requirement | Model |
| --- | --- |
| Summarize, reason, converse or write code across text, images, audio and video | **Gemini** |
| Analyze a very large document set in one prompt | **Gemini** (long context window) |
| Cheapest, fastest answers for a high-volume simple task, as a managed service | **Gemini Flash-Lite** (or Flash) |
| Run a model on a device, on-premises or offline, with full control of the weights | **Gemma** |
| Fine-tune a small open model for one narrow task | **Gemma** |
| Create or edit a marketing image from a description | **Gemini image model** (Imagen in the exam guide, now retired) |
| Create a short video clip with sound from a description or a still image | **Veo** |
| Show that generated media was made by AI | Provenance marks: **SynthID** watermark, **Content Credentials** metadata |

Gemini, Gemma and Veo are reachable from **Model Garden** in Agent Platform, next to third-party and other open models, so a team can compare and switch models without changing platform.

<!-- section: key-points -->
## Key points

- **Gemini**: proprietary, multimodal, long context, tiers from most capable to Flash and Flash-Lite; behind the Gemini app, Workspace, Gemini Enterprise, Agent Platform and the Gemini API.
- **Gemma**: lightweight **open-weight** models from Gemini research; run on devices, on-premises or in the cloud; fine-tune and control them yourself.
- **Imagen**: text-to-image (generate, edit, upscale, customize), retired on Google Cloud on June 30, 2026; **Gemini image models** replace it. **Veo**: text- or image-to-video with native audio.
- Generated media carries provenance marks: SynthID watermarks and, on Agent Platform, Content Credentials.
- Match the output type (text, image, video) and the deployment need (hosted service vs open weights) to the model.
