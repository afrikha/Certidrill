# QZ-dcai-16-cisco-ai-solutions — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/16-cisco-ai-solutions.yaml`: 6 single, 1 multi, 2 dragdrop, 1 ordering. Objectives: 1.6.1 (4), 1.6.2 (3), 1.6.3 (3). The correct option is the longest in 2 of the 6 singles (by one character in one, four equal options in the other). `check-quiz`: 0 problem, 0 warning.

## Sources and access

- www.cisco.com, one page per message: Cloud Control Canvas article, Hyperfabric AI FAQ, Hyperfabric AI data sheet, general Hyperfabric data sheet, Secure AI Factory FAQ, AI POD training design guide (characters 60,000–160,000).
- WebFetch answers with extracts and summaries, so the wording of these pages was not read in full. No site refused access.
- Scale unit figures recomputed: 128 GPUs per Type 3 unit and 64 per Type 2 with the C885A M8, 128 and 256 with the C845A M8.

## Doubts

1. General availability of AI Canvas is not confirmed: the ordering question says "an operator who has access". Beta workflows are excluded in the stem of question 10.
2. Question 10: that each correction belongs to the product that manages the component is the operating model of the chapter; no Cisco page lists these four cases. The design guide confirms Nexus Dashboard for both fabrics and Intersight for the UCS servers, the FAQ AI Defense for runtime controls.
3. Question 8: the statement on the operation of the controller by third parties is in the FAQ of the full-stack option; the same controller serves both options.
4. Question 7: the summary and the reading of the limitations are recommended steps of a manual investigation, not a fixed procedure; the order follows from the actions themselves.
5. The FAQ says "Pure Storage" where other pages say Everpure: no question uses this name.

## Chapter to complete / correct

- `16-cisco-ai-solutions`, section `hyperfabric`, table of the two options, row "Full-stack infrastructure": "Hyperfabric network, UCS servers with NVIDIA GPUs, partner storage such as VAST Data, NVIDIA AI Enterprise as an option". The FAQ also names Supermicro GPU servers for the full stack, and the general data sheet says "Bundled Cisco UCS or Supermicro". The AI data sheet names only UCS. Say "Cisco UCS or Supermicro servers", or give the source. https://www.cisco.com/c/en/us/products/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-ai-faq.html
- Same section, row "Loss of the cloud connection": add that telemetry is buffered and sent after the connection returns. Same source.
- Section `ai-canvas`, item "**Workflows** (beta) can be run from the canvas.": add that the Workflows agent supports the Default mode only, and that up to three agents can be selected per prompt. https://www.cisco.com/c/en/us/td/docs/ai/cisco-cloud-control/articles/cisco-cloud-control-canvas.html
- Section `ai-pods`, table row "Management": the FAQ of October 2026 adds Cisco Cloud Control as the unified management above Nexus One and Intersight. https://www.cisco.com/c/en/us/solutions/collateral/artificial-intelligence/secure-ai-factory-nvidia-faq.html

No mock-exam question found wrong. No git command, no sub-agent.
