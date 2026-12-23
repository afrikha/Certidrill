# Q-wlsd-2a — questions report (2026-12-23)

44 questions in `content/wlsd/questions/infrastructure/`, prefix `wlsd-2a-`, English only, `status: draft`.

- Objectives: 2.1.1 16, 2.1.2 15, 2.1.3 13. Types: single 32, multi 7, dragdrop 3, ordering 2. Difficulty: 11 easy, 22 medium, 11 hard.
- 13 questions have an exhibit. The right answer is the only longest option in 4 of the 32 `single` questions.
- Check: `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-2a-` → `44 files, 0 problem(s)`.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts and paraphrases: check the wording before quoting.

| Point | Source |
|---|---|
| Functions on 802.3at and 802.3af, UPOE not supported by Wi-Fi 7 access points, CDP or LLDP, injectors | Cisco access point power note (215467) |
| 802.3bt mode of switches with UPOE ports, watts per standard | Cisco UPOE+ white paper |
| Auto and static ports, budget | Catalyst 9300 PoE chapter, 17.18 |
| Power-sharing and redundant modes | Cisco StackPower white paper |
| Cat5e, Cat6 and Cat6a limits, 45 m in a bundle, two patch cords of 5 m | Catalyst 9300 hardware guide, Product Overview |
| Access points spread across switches, local mode tunnels | Cisco campus LAN and WLAN design guide (not its last 8,000 characters) |
| Ceiling, wall, above the tiles, brackets, anchors, padlock, grounding indoors | Access Point Mounting Instructions |
| Ground before power, 100 m, SFP and DC, 65 / 55 °C, 40 feet | Catalyst 9124AX install guide |
| 2 m between radios, metal, plenum and shielded cable, drip loop, arrestor | Wireless RF Reference Guide |
| CDP and LLDP together above 30 W; CW9176I and CW9178I ports, brackets; outdoor guidance | documentation.meraki.com (four pages) |

Also read, not cited: CW9176 deployment guide, FlexConnect note 213945, MS390 802.3bt page.

## Doubts

- **`pwr-upoe-ports-check`**: the white paper says that UPOE line cards and switches rated 60 W per port need a command to work in 802.3bt Type 3 mode. It gives no list of models, so the answer is only "verify whether the ports can work in an 802.3bt mode".
- **`pwr-two-ports-two-switches`**: the behavior after the loss of one port is stated in the stem. The CW9178I guide confirms that power isn't combined and that the second port serves for high availability; it doesn't describe a connection to two switches.
- **`mnt-pattern-not-as-designed`**: the measures are invented. The link between a turned unit and this pattern follows from antenna theory; Cisco's page only says that integrated antennas perform best on a horizontal surface. The question asks what to check first.
- **`pwr-battery-for-the-floor`, `cab-closets-in-long-hall`, `cab-count-fast-ports`**: calculations on data of the stem. The references support the budget, the 100 m limit and the ports, not a Cisco rule for a battery or a number of closets.
- **`cab-fifteen-year-hospital`**: "the labor costs the same for every category" is common sense, not a quoted fact.
- The 9300 hardware guide gives two contradictory PoE budgets for the C9300-48UN and C9300-48UXM (490 and 610 W, inverted between two tables). No question uses a switch model for its budget.
- The title of the mounting guide was inferred by WebFetch from the page header.

## Neighbors to compare in the correction pass

- `mnt-indoor-inspection` (AP6 against a duct) and `1b-access-point-against-duct`: one line of an inspection here, the whole decision there.
- `mnt-invisible-in-the-museum` and `1a-courtroom-listed-ceiling`: different constraints and answers.
- A first question on a cold room at -25 °C was replaced, because `1a-freezer-model-table` tests the same decision.
- WLCOR has close subjects (`wlcor-3b-lldp-above-30w`, `wlcor-3b-standard-not-only-watts`, `wlcor-3b-speed-on-cat5e`): the decisions here are a template exception, a check before an order, and keeping the old cables.

## Chapter to complete / correct

- `21-ap-power-poe-budget`, section `standards`, sentence "Some switches offer both, others only one.": could add that some Cisco switches with 60 W UPOE ports must be set to 802.3bt mode. Source: https://www.cisco.com/c/en/us/solutions/collateral/enterprise-networks/nb-06-upoe-plus-it-ot-wp-cte-en.html
- `22-cabling-ports-mounting-grounding`, section `outdoors`: could add the height recommended for clients on the ground, 40 feet (about 12 m) at most for the 9124AX. Source: https://www.cisco.com/c/en/us/td/docs/wireless/access_point/9124ax/install-guide/b-hig-9124ax/installation-overview.html

No error found in the two chapters.

## Access and rules

- **Rule slip, once**: the WebFetch of the Catalyst 9124AX install guide (www.cisco.com) went out in the same message as a local `grep` command. Each of the other www.cisco.com WebFetch calls was alone in its message. No `curl` on that site.
- Meraki pages: `curl` with its own User-Agent. No refusal, and no instruction addressed to an AI seen.
- No git command, no sub-agent. Pages and scripts are in the private scratch folder only.
