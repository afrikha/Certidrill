# Q-wlsd-3d — questions 3.4.1, site tags (2026-12-23)

34 questions in `content/wlsd/questions/mobility/` (`wlsd-3d-*`), all on 3.4.1. Types: single 25, multi 6, dragdrop 2, ordering 1. Difficulty 9 / 17 / 8. 9 exhibits (26 %, a little under the third asked for). Check: `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-3d-` → `0 problem(s)`. The right answer is the longest option in 6 of 25 single questions; positions a 6, b 6, c 7, d 6.

## Sources read

`www.cisco.com`, with WebFetch, which returns extracts and paraphrases: check the wording before quoting.

- Best practices guide of the 9800 (characters 0 to 100,000, four readings): size of tags, processes per model, stadium, campus and separate buildings, load value, FlexConnect limits, RF-based balancing, 802.11k/v between tags.
- Note 221965 (CPU load): default site tag in turn, process with the fewest tags, admission control per process.
- Large public networks guide (first 100,000 characters): equal roam activity, RF-based balancing whatever the tag, content of the join profile.
- 17.18 chapters: RF based Automatic AP Load Balancing; New Configuration Model (first part); Access Points Modes (characters 0 to 200,000); Aggressive Client Load Balancing.
- Roaming primer.

## Points to check

- `unbalanced-but-quiet`: rests on Cisco's rule "no CPU issue, change nothing" (best practices, about RF-based balancing; also in the 17.18 chapter). Applied here to a redesign of the tags too.
- `three-separate-buildings`: three tags for five processes is Cisco's own example. The stem adds that roams must stay in one process.
- `campus-and-many-branches`: two controllers is a suggestion ("probably best"). The stem's requirement decides.
- `average-that-hides-a-problem`: the note gives three protection levels per process (80, 85, 89 %). The question shows 91 % and asks for no threshold.
- `equal-tags-unequal-work`: the guide says to equalize the roam events per process. "Divide the busy tag in three" is the application to the table, not a sentence of Cisco.
- `thirty-shops-one-tag`: the best practices guide asks for distinct site tag names for overlapping addresses, and gives one source access point per model and per site tag for the upgrade.
- `affinity-table-after-rf-method`: the column names of the output come from a paraphrase of note 221965; the title says "columns shortened". Compare with a real output.
- `site-that-keeps-the-default-tag`, `dd-situation-to-method`: the 40 % threshold of the CPU note isn't used; the loads shown (5 to 8 % against 65 to 70 %) are clear.
- The 3,000 clients of PMK propagation come from the 17.18 chapter Access Points Modes.
- Not asked (unsettled): size of the tags for which RF-based balancing is recommended, first release of the load value, choice between processes with the same number of tags.

## Neighbors to compare in the correction pass

- `clinic-changes-to-flexconnect` and `wlsd-3b-plant-of-240-access-points` (both need one tag with PMK propagation; here the decision is what a change of mode does to the borders); also `wlsi-1a-warehouse-240-access-points`.
- `calls-cut-at-the-bridge` and `wlsd-3b-borders-on-the-courier-route` (site tags in local mode aren't a fault).
- `dd-observation-to-tag-flaw` and `wlsd-3b-dd-symptom-to-origin` (one common pair: two tags in FlexConnect).
- `hall-cut-between-two-tags` and `wlcor-4d-load-balancing-without-effect` (same restriction, other situation).
- A question on the access points that rejoin after a change of tag was removed: `wlsd-2c-new-tag-at-ten-oclock` already tests it.
- Inside the batch, `equal-tags-unequal-work` and `average-that-hides-a-problem` both show one busy process: the first asks for the correction, the second for the reading of an average.

## Chapter to complete / correct

`37-site-tags-roaming-domains` (2,162 words: cut before adding). Nothing wrong found. Facts tested here that aren't in the chapter:

- After "Three rules follow", rule 3: "Equal in load doesn't mean equal in access points: a tag with many roams needs fewer of them." Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html
- After "For a new network, Cisco still prefers site tags that are well designed.": "If an unbalanced controller has no CPU problem, change nothing." Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_auto-wncd-lb.html
- "For a large campus with many small branches, Cisco suggests two controllers, one for each part." and "Separate buildings of moderate size: one tag per building, even if processes stay idle." Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- "Aggressive client load balancing works only between access points of the same named site tag." Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_client_load_balance_ewlc.html

## Access and rules

- **Rule slips, twice**: the WebFetch of `m_auto-wncd-lb.html` went out in the same message as a shell command that did nothing, and the last WebFetch of the best practices guide in the same message as a ToolSearch call. The other www.cisco.com fetches were alone in their message. No curl on that site.
- No refusal. No instruction addressed to an AI was seen. No git command, no sub-agent, no page saved in the repository.
