# QZ-clcor-52-locations-numbers-operating-modes — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/52-locations-numbers-operating-modes.yaml`: 10 questions. Objectives: 5.4.1 (3), 5.4.2 (3), 5.4.3 (4). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 6 `single` questions.

## Sources read

help.webex.com, whole pages: njvdjf2 (locations), wkj3f0 (numbers), pxtu15 (internal and external dialing), fozeml (operating modes), n5dkowx (switch of a mode).

## Doubts and choices

- **Mode without a schedule** (06): the page fozeml also says that such a mode "becomes active outside the scheduled hours" (doubt 2 of C-clcor-8). The four calls of the question are all inside a scheduled mode, so both readings give the same answer.
- **Calls outside all schedules**: no question. No call of 06 and 10 falls in a weekend.
- **Time zone of a service**: only the fact that schedules are read in the time zone of the service is used (06).
- **Order of the actions** (07): the page of the numbers asks for a location when a number is added; that the PSTN connection comes before is in the chapter and in the course of the wizard. The stem says that the numbers are entered by hand and that the users must have them before the transfer.
- **Number of prefixes** (04): arithmetic only; the page gives the rule on the steering digit.
- Closest mock-exam questions: `clcor-5b-loc-extension-range-new-site` (08 judges six locations and adds the steering digit as the outbound digit), `clcor-5b-num-location-only-for-trunk` and `clcor-5b-num-extension-only-warehouse` (09 is a diagnosis), `clcor-5b-om-one-mode-many-time-zones` (06), `clcor-5b-num-prepare-before-port` (07 asks for the whole order).

## Access

- No page of www.cisco.com was needed. help.webex.com was read with `curl` and its own User-Agent. No refusal, no git, no sub-agent, no page saved in the repository. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **52-locations-numbers-operating-modes**, section `internal-dialing`, "Don't let extensions begin with the steering digit or the outbound dial digit.": add that the outbound dial digit should also be different from the steering digit (tested in 08). Source: https://help.webex.com/en-us/article/pxtu15/Configure-your-Webex-Calling-dial-plan
- Same chapter, section `operating-modes`, "**No schedule** | When a person starts it by hand": the page also says that this mode "becomes active outside the scheduled hours". Decide during the correction pass. Source: https://help.webex.com/en-us/article/fozeml/Call-routing-based-on-operating-modes-in-Webex-Calling
- Nothing wrong found.
