# QZ-wlsd-37-site-tags-roaming-domains — quiz report (2026-12-23)

`content/wlsd/quizzes/37-site-tags-roaming-domains.yaml`: 10 questions, objective 3.4.1. Types: single 7, multi 1, dragdrop 1, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 37-site-tags-roaming-domains` → 0 problem, 0 warning. The right answer is never strictly the longest option in the 7 `single` questions; positions a 2, b 2, c 2, d 1.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts: check the wording before quoting.

- Best practices guide of the 9800, characters 0 to 100,000: size of the tags, processes per model, load value, FlexConnect limits (100, 300), one tag per FlexConnect site, copy of the software, fast roaming across tags in local mode.
- Note 221965 (CPU load): a new tag goes to the process with the lowest number of site tags; default tag in turn.
- 17.18, RF based Automatic AP Load Balancing: all access points deployed and time to discover neighbors, restart or CAPWAP reset, affinity output not usable.
- 17.18, New Configuration Model (first 100,000 characters): content of the three tags, local site option.
- 17.18, Access Points Modes (characters 0 to 200,000): 300 access points and 3,000 802.1X clients, PMK propagation off by default.

## Calculations

- 04: 460 + 150 = 610. 06: 45 + 45 = 90; 470 + 460 = 930. 09: 310 / 290 / 290 / 300 / 300.
- 10: the four options were simulated by script; at each choice, the lowest sum is unique. Results (access points per process): 40 → CONF with DEPOT (150); 100 → CONF with SHOP (120); 160 → CONF with ANNEX (90), at most 300; 320 → PLANT + ANNEX = 350.

## Doubts

- `10`: that the heaviest tags are placed first is documented; that each one then goes to the least loaded process is a deduction (report C-wlsd-7). The stem therefore gives the method of the designer as a rule of the case, and the question asks for the result of that method.
- `03`: "never blocks a join" rests on the sentence that the value is only an estimate and is used only for balancing.
- `08`: the order is that of the restrictions of the page, not a numbered list of Cisco. Nothing depends on the size of the tags or of the network for which the method is recommended (extracts disagree).
- `06`: the limits are given in the stem as limits of the plan.
- `04`: no tie between processes in the exhibit, because the choice in case of a tie isn't documented.

## Neighbors in the bank

- `04` and `wlsd-3d-no-guarantee-for-headquarters`: same rule, here applied to a table.
- `06` and `wlsd-3d-six-sites-to-review`, `wlsd-3d-thirty-shops-one-tag`: here the corrections are chosen, with traps on local mode and on the number of tags.
- `08` and `wlsd-3d-half-installed-hospital`: one step of the ordering is the decision of that question.
- `09` and `wlsd-3d-ten-schools-own-accounts`: other constraints.

## Chapter to complete / correct

- `37-site-tags-roaming-domains`: nothing wrong found. In section `roaming-domain`, "Up to **300 access points and 3,000 clients** with the propagation of client keys": the 17.18 page writes "3000 802.1x clients"; "802.1X" could be added. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-sniffer-cg.html

## Access and rules

- Every www.cisco.com WebFetch of this chapter was alone in its message. No `curl` on that site.
- No refusal. No instruction addressed to an AI seen. No git command, no sub-agent, no page saved in the repository.
