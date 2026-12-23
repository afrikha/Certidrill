# QZ-wlsd-34-fast-roaming-clients — quiz report (2026-12-23)

`content/wlsd/quizzes/34-fast-roaming-clients.yaml`: 10 questions, objective 3.2.1. Types: single 7, multi 2, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 34-fast-roaming-clients` → 0 problem, 0 warning. The right answer is never strictly the longest option of a `single` question. All calculations redone.

## Sources read

Read with WebFetch, which returns extracts, often paraphrased: check the wording before quoting.

- Roaming primer (cisco.com): frames of each method, OKC, adaptive mode, group name, FlexConnect site tag.
- Best practices guide (characters 0 to 300,000 of 324,861): both key types on one WLAN, over the DS left disabled, dual-band 802.11k list not for single-band clients, 28,800 seconds, site tags in local mode and FlexConnect, policy profiles.
- 17.18 chapters 802.11r BSS Fast Transition and Assisted Roaming; note 221671.
- Meraki Roaming Technologies: PMK caching and OKC aren't used with WPA2-Personal.
- Also read, not cited: Microsoft Learn, fast roaming in Windows.

## Calculations

- `05`: 36,000 s; 7,200 → 5 expiries, 10,800 → 3, 14,400 → 2, 28,800 → 1.
- `07`: 55, 70, 265, 280 and 40 + 10 + 270 + 20 = 340 ms.
- `10`: 110, 60, 270, 60 and 230 ms.

## Doubts

- `05`: the restart of the timeout after a full authentication, and the absence of effect of a fast roam, are given in the stem. No page read says it in these words.
- `06`: "as long as before" concerns OKC and 802.11r only. The stem adds nothing else to the WLANs.
- `08`: the table of methods is data of the case. WPA3-Enterprise means the ordinary mode, not the 192-bit mode (doubt of C-wlsd-6).
- `09`: only Apple is named for adaptive mode, on WPA2, as C-wlsd-6 asks. The behavior of the terminals is quoted from their fictional guide. The primer (2021) still advises adaptive mode and warns that old clients failed on a mixed WLAN; the best practices guide, newer, changed its advice to mixed. The pilot in the stem removes the doubt for the printers.
- `10`, border 4: the mobility chapter speaks of a full authentication for 802.1X clients after a roam between controllers (doubt of C-wlsd-6). The stem gives 802.11r, one mobility group and one WLAN profile, as the pipeline notes ask.
- `07`, `08`, `10`: all the times are in the stem or the exhibit.

## Neighbors in the bank

- `10` / `3b-borders-on-the-courier-route`: same facts on site tags; here the round trip decides, and a border with a full authentication passes.
- `05` / `3b-sound-lost-at-regular-times` (a diagnosis there, a value to choose here).
- `07` / `3b-search-takes-the-time`; `08` / `3b-new-security-old-handsets`; `09` / `3b-template-against-best-practices`, `3b-two-models-refuse-pilot`.

## Chapter to complete / correct

- `34-fast-roaming-clients`, section `mixed-clients`, "disable over the DS, which is on by default in a new WLAN": the 17.18 chapter confirms it ("802.11r FT-over-DS is enabled by default, when a WLAN is created in the controller"). This supports the sentence against the primer (doubt of Q-wlsd-3b). No question asks for the default. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_fast_transition_ewlc.html
- Same section, "Adaptive": could add that this is the default of a new WLAN on a 9800, so the mixed WLAN must be chosen. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- No error found.

## Access and rules

Every www.cisco.com WebFetch was alone in its message. The Meraki and Microsoft pages were read in one common message, without a cisco.com page. No refusal. The Microsoft page came back as markdown. No instruction addressed to an AI seen. No git command, no sub-agent.
