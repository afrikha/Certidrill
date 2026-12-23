# QZ-dcid-25-ucs-x-design: quiz of chapter 25 (2026-12-23)

`content/dcid/quizzes/25-ucs-x-design.yaml`: 10 questions, English only, draft. `npx tsx factory/check-quiz.ts dcid 25-ucs-x-design`: 0 problem, 0 warning.

- Objective: 2.4.1 for all.
- Types: 8 single, 1 multi, 1 dragdrop. Right answers of the single: a 2, b 2, c 2, d 2. The right answer is the longest option in 1 of 8.
- Calculations redone: 06 (400 / 6, 300 / 6, 200 / 6, 600 / 6), 07 ((8.4 - 0.9) / 1.3 = 5.77, so 5 servers and 6 chassis), 08 (300 / 6, 200 / 6), 10 (48 slots, 6 chassis, 4 links, 400 / 8).

## Sources read today

X9508 installation guide (overview), X9508 data sheet, X-Series Direct data sheet, X215c M8 data sheet, X210c M8 spec sheet V.20 (WebFetch returned an unreadable PDF: text extracted from the copy that WebFetch stored outside the repository); Intersight Help Center (server policies) with Playwright.

## Doubts

- VIC 15230 with the 100G IFM: the bandwidth is in the exhibit of 06, as the pipeline notes ask. The throughput table of the spec sheet gives 100G per IFM.
- X580p per chassis: the Help Center says up to two. No answer depends on the maximum: 09 and 10 give two.
- Another page disagrees with the Help Center on the X580p. The FlashStack AI design guide says that a PCIe node is paired with one compute node and holds a single GPU model, while the Help Center allows two servers and one model per cage. Question 09 gives its rules in the exhibit.
- 08: the effects are averages that follow from the figures of the exhibit. No page describes them for this chassis.
- Invented and given: loads in kW, free ports, the requirement of AMD processors.
- The installation guide also names an Extended Power mode that adds part of the redundant reserve. The questions don't use it.

## Chapter to complete / correct

1. **25-ucs-x-design**, section `power-management`, sentence "On 100–127 V, the usable power is halved.": give the figures, 7.0 kW (N+1), 5.6 kW (N+2) and 4.2 kW (Grid), tested by 04. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x/hw/x9508/install/b-ucs-x9508-install/m-ucsx-9508-chassis-overview.html
2. **25-ucs-x-design**, section `pcie-nodes`, line "One server receives 1, 2 or 4 GPUs, never 3, all of the same model.": add that one X580p can hold two models, one in each of its two cages, and that GPUs joined by NVLink go to the same server. https://intersight.com/help/saas/resources/server_policies
3. **25-ucs-x-design**, section `chassis-fabric`, sentence "It has no midplane, so the compute nodes connect directly to the modules at the rear.": correct, but without a link. https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-x-series-modular-system/datasheet-c78-2472574.html

## Access

Each `www.cisco.com` page was fetched with WebFetch, alone in its message, except one: the fetch of the X210c M8 spec sheet went out **with a local grep in the same message** (rule slip, no effect on the facts). No refusal, no instruction addressed to an AI, no git command, nothing downloaded into the repository.
