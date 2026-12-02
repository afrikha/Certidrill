# Q-gcp-cdl-1b — QUESTIONS gcp-cdl, transformation (1.1.4, 1.2.1, 1.2.2)

42 questions, prefix `gcpcdl-1b-`, EN + FR: 14 / 14 / 14; single 34, multi 8; difficulty 17 / 19 / 6.
`CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-1b-` and `npm run content:validate -- --cert gcp-cdl --prefix gcpcdl-1b-`: 0 problem(s), 0 warning(s).
Every reference was fetched on 2026-12-01 (titles = title tags).

## Doubts and choices
- **Multi stem format**: "Choose two." / « Choisissez deux réponses. » at the end of the stem (BRIEF-GCP, gcp-ace style). The parallel batch gcpcdl-1a uses "(Choose two.)" with parentheses: harmonize the cert in the FIX pass. No scoring NOTE (multi is all_or_nothing in the blueprint).
- **French terminology**: no Google Cloud French glossary exists (content/glossary.yaml is Microsoft's). Terms used without checking docs.cloud.google.com/?hl=fr (fetch budget): « niveau Premium / niveau Standard », « VM Spot », « remises sur engagement d'utilisation », « équilibreur de charge d'application externe global / régional », « adresse IP externe statique / éphémère », « réseaux appairés », « parc » (fleet), « emplacements en périphérie », « point de présence », « cloud hybride », « multicloud », « cloud privé ». A gcp-cdl glossary would be worth creating.
- **Dynamic Workload Scheduler**: the AI Hypercomputer consumption page names the modes "flex-start" and "calendar mode" and never says "Dynamic Workload Scheduler"; the product page (cloud.google.com/solutions/ai-hypercomputer) and the exam profile do. Flex-start runs last at most 7 days, so the scenario uses a five-day run. Launch stage not stated on the page.
- **Private cloud**: Google has no page defining it (cloud.google.com/learn/what-is-private-cloud returns 404); the question cites "What Is Hybrid Cloud?" (on-premises servers "often referred to as private clouds") and the Architecture Center hybrid/multicloud page.
- **Cloud bursting**: the Architecture Center says the pattern suits batch work best (interactive workloads need careful traffic distribution), so the scenario is a batch render farm.
- **Google Distributed Cloud connected**: the customer is responsible for the hardware (Google-certified, Google maintains the software remotely): the stem avoids "Google-managed hardware".
- **Global external Application Load Balancer**: the docs confirm a single anycast IP, GFE closest to the client, multi-region backends and automatic multi-region failover; "closest healthy backend with capacity" is stated only for the classic ALB / proxy NLB, so the stem does not rely on it.
- **Gemini**: the Google DeepMind page does not describe the models as multimodal; the second reference (ai.google.dev models page) calls several Gemini models multimodal. The explanation says "many Gemini models are multimodal".
- **GKE attached clusters**: the .../attached/eks/concepts/architecture URL used by other banks failed to load (client_error); the question cites .../attached/eks/concepts/overview.
- Overlap check with gcpcdl-1a (written in parallel): 1a covers open source / global reach as 1.1.1–1.1.3 benefits; `gcpcdl-1b-kubernetes-portability` (why open-sourced Kubernetes reduces lock-in) and `gcpcdl-1b-latency-distant-players` (deploy in a nearby region) test different decisions, but a reviewer should look at them side by side.
