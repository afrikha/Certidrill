# QZ-wlsd-14-materials-attenuation — quiz report (2026-12-23)

`content/wlsd/quizzes/14-materials-attenuation.yaml`: 10 questions on 1.2.1. Types: 7 single, 2 multi, 1 dragdrop. `check-quiz.ts`: 0 problem, 0 warning. The right answer is never the longest option of a `single`; positions b, d, c, b, a, c, c. Every calculation was done again, with a script for 06, 08, 09 and 10.

## Sources read

- www.cisco.com with WebFetch (extracts): RF reference guide (characters 0 to 100,000), large public networks guide (0 to 100,000), survey guidelines 116057.
- Full text with curl: docs.hamina.com (`simulation/walls`, `simulation/attenuating-objects`), Meraki location guidelines (device offset), and the Ekahau article on wall attenuation.

## Doubts

1. Every loss is in the stem or the exhibit, as asked by the pipeline notes. No question asks a typical value of a material.
2. 03: the distance isn't asked as a rule (Ekahau: at least 5 m; Hamina: 3 to 5 m). The two measurements, at 0.5 m and 5 m, are shown.
3. 07: the profiles are named by their loss only, because sources disagree on brick and concrete.
4. 09: 8 dB for the audience and 3 dB for the survey device are values of the stem. The guide says that a body attenuates strongly and gives no figure; the offset method is in Meraki's location guide.
5. 05 and 10: "strong walls help the reuse of channels" is the teaching of the chapter; no single sentence of the pages read says it. It follows from the loss given in the stem.

## Neighbors in the bank

- 09 and `wlsd-1b-hand-loss-survey-threshold`: here two corrections are combined and four zones are judged.
- 06 and `wlsd-1b-partitions-uplink-limit`: here the weakest of three devices has to be found.
- 08 and `wlsd-1b-rack-loss-per-meter`: here a change in one row affects the aisles behind it.
- 10 and `wlsd-1b-dd-building-fact-to-decision` (access points inside the rooms): here the spacing is calculated.

## Point for the orchestrator

`www.ekahau.com` is accepted in `lib/vendors.ts` for the path `/products/` only, so each reference to `https://www.ekahau.com/blog/…` gives a warning. This quiz uses Hamina pages instead. About 33 references of the bank (`content/wlsd/questions/`, batches 1c and 1d) use `/blog/` addresses: accept this path, or replace them.

## Chapter to complete / correct

- Section `measure-wall`, step 1, "Put a 5 GHz transmitter **at least 5 m** from the wall, in line of sight.": this is Ekahau's advice; Hamina writes "3 to 5 meters away", because the signal drops quickly within the first two meters. Naming the source is enough. https://docs.hamina.com/hamina/simulation/walls
- Section `measure-wall`, "Identify the wall **types** of the building, three to five as a rule": this is Hamina's advice, correct. Same page.

## Access and rules

Each www.cisco.com WebFetch was alone in its message; no curl on that site. No refusal, no git command, no sub-agent, no page saved in the repository. The pages of docs.hamina.com carry a line for AI agents (an index of the documentation): ignored.
