# QZ-wlsi-12-site-tags-roaming-image-upgrade — end-of-chapter quiz (2026-12-23)

`content/wlsi/quizzes/12-site-tags-roaming-image-upgrade.yaml`: 10 questions, 1.2.1 six times and 1.2.4 four times (single 6, multi 1, dragdrop 2, ordering 1). `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in none of the 6 singles.

## Sources (www.cisco.com, WebFetch, extracts and not full pages)

- 17.18 guide, `m_eff_image_upgrade_ewlc.html`: primary per model and site tag, TFTP, three copies at a time, `no local-site` before the flex profile, commands, out-of-band download.
- 17.18 guide, `m-sniffer-cg.html`: PMK propagation disabled by default, 300 access points and 3,000 802.1X clients.
- FlexConnect branch deployment guide (second part): site tag in the pre-download command, activation, condition of `ip overlap`.
- 9800 best practices (from character 225,000): 100 access points, one site tag per roaming area, no *DHCP required* with the default flex profile.
- Roaming primer: table of methods, connected and standalone.

## Doubts

- Question 6 uses OKC and 802.11r over the air in standalone mode, as the primer gives them ("with conditions": key already distributed, session still valid). CCKM is left out: the primer's table and text disagree.
- 802.11r with local authentication isn't used (disputed for Wave 2 access points): question 6 says central authentication.
- Question 3: the page says that the flex profile "is not applied" in the wrong order. Entering it again is the correction that follows from the documented order; no page gives a separate repair procedure.
- Question 9: the output of `show ap primary list` is shortened (no `WTP Mac` column), and the names are invented.
- The choice of the primary by the lowest MAC address decides no question.

## Rules and access

Every www.cisco.com fetch was alone in its message. No refusal, no instruction addressed to an AI, no git, no sub-agent.

## Chapter to complete / correct

- `12-site-tags-roaming-image-upgrade`, "Why the default site tag is never the answer", sentence "The `ip overlap` command in the flex profile accepts it, provided that the sites have different site tags, with local switching and a local DHCP server.": **confirmed**. The branch guide says "every site needs to be assigned to a unique site-tag" and limits it to Flex local DHCP and local switching. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/cat-9800-flexconnect-branch-deployment-guide-og.html
- Same chapter, "Fast roaming inside a site tag", table line "802.11r over the air | Yes | Yes | Yes, until the session expires": still to settle for local authentication (see `Q-wlsi-1a.md`). The primer says yes. No question rests on it.
- Same chapter, "Running the upgrade": the efficient upgrade section of the 17.18 page also mentions port 8443. The chapter gives this port for the out-of-band download only: reread the page.
