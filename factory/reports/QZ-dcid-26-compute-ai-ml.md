# QZ-dcid-26-compute-ai-ml: quiz of chapter 26 (2026-12-23)

`content/dcid/quizzes/26-compute-ai-ml.yaml`: 10 questions, English only, draft. `npx tsx factory/check-quiz.ts dcid 26-compute-ai-ml`: 0 problem, 0 warning.

- Objective: 2.5.1 for all.
- Types: 8 single, 1 multi, 1 dragdrop. Right answers of the single: a 2, b 2, c 2, d 2. The right answer is never the longest option.
- Calculations redone: 01 (40 x 2), 03 (3 x 384 = 1,152), 06 (282 against 160, 600, 262, 332, 257), 07 (2.0 kW left, 3 GPUs by power, 2 by the assignment rule), 09 (330 GB against 282 and 564), 10 (202 requests per pair, 45 per GPU; 3 servers).

## Sources read today

FlashStack AI POD design guide (whole, two parts); AI POD training design guide (first 100,000 characters); X9508 installation guide (overview); X210c M8 spec sheet (front GPU of 24 GB and 70 W); Intersight Help Center (server policies) with Playwright.

## Doubts

- 01 and 02: the bytes per parameter are arithmetic. The guide names the parts of the memory (weights, context cache, margin) and the effect of the precision, without a formula. The sentence "system memory doesn't replace GPU memory" comes from the chapter. In the extracts I read, the guide only describes the uses of system memory. Some runtimes can offload part of the cache, so 02 says what the design must place in GPU memory.
- 05: the exhibit gives the functions of Intersight. The guide says that firmware management of the C885A is planned for later, so reread this question when it arrives.
- 06: the memory of the fine-tuning methods is the estimate of the AI POD guide for one 70-billion-parameter model.
- Invented and given: context cache per request, margins, loads in kW, 330 GB per copy.
- No question uses the maximum power of the C845A M8. The FlashStack guide gives about 12.5 kW, like the C885A (doubt 9 of C-dcid-5).
- Close to other questions, with another decision: 04 and the backend question of `dcid-2c-ai-dd-role-of-resource`; 10 and `dcid-2c-ai-servers-for-peak-and-failure` (there the capacity of a copy is given).

## Chapter to complete / correct

1. **26-compute-ai-ml**, section `ucs-options`, table line "Limits | … | Two hosts per PCIe node, two PCIe nodes per chassis": the FlashStack guide says that each X580p is paired with one compute node, while the Intersight Help Center lets two servers share it. Keep the Help Center rule and link it. https://intersight.com/help/saas/resources/server_policies
2. **26-compute-ai-ml**, section `ucs-options`, table line "Interconnect | All eight | Bridges of 2 or 4 | Bridges of 2": add that only the H200 NVL has bridges, and that a copy over four GPUs with NVLink needs a C845A M8, tested by 09. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html
3. **26-compute-ai-ml**, section `host-resources`, paragraph "Network adapters have two separate roles.": the same guide gives sizing targets for the frontend, at least 25 Gbps per GPU for applications and inference and 12.5 Gbps per GPU for storage. Same page.

## Access

Each `www.cisco.com` page was fetched with WebFetch, alone in its message (the X210c M8 spec sheet: see the slip in the report of chapter 25). No refusal, no instruction addressed to an AI, no git command, nothing downloaded into the repository.
