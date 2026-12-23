# QZ-wlcor-61-maintenance-upgrades — end-of-chapter quiz (350-101 WLCOR v1.0), 2026-12-23

## Result

- 10 questions in `content/wlcor/quizzes/61-maintenance-upgrades.yaml`, all for 6.1.1.
- Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Platforms: 8 on the Catalyst 9800, 2 on the Meraki dashboard. The correct answer is the longest option in 0 of 6 singles. Right answers of the singles: c, a, d, b, a, c.
- `npx tsx factory/check-quiz.ts wlcor 61-maintenance-upgrades` → 0 problem(s), 0 warning(s).
- Times recomputed: 22:00 + 6 h = 04:00 (08); 23:10 + 4:50:12 = 04:00:12 (10).

## Sources (read 2026-12-23)

- `www.cisco.com` with WebFetch, which returns extracts (see Access for the slips): 17.18 guide, chapters SMU, pre-download, ISSU, N+1 rolling upgrade (characters 0 to 100,000 of 113,450).
- Deployment guide 17.3 "High Availability using Patching and Rolling AP Upgrade": read in the text copy that the chapter's author had extracted the same day.
- `documentation.meraki.com` with `curl`: managing firmware upgrades (read again). Firmware upgrade strategy and best practices for firmware: text copies made the same day by the chapter's author; the addresses still answer.

## Doubts and choices

- **07**: the order of the ISSU stages, and the use of `install abort issu` during the access point restarts, come from the 17.3 guide. The 17.18 extracts agree with them.
- **05**: the 17.18 page says that the commit is needed within six hours after `install activate` **or** `install deactivate`, otherwise the system returns to the last committed state. The return of the patch is the application of this sentence.
- **09**: the page says that access points without a primary controller can change repeatedly between controllers with and without the service pack. The history in the exhibit is mine. Installing the pack on both controllers would also stop the changes; it isn't among the options.
- **04**: selection from RRM neighbors comes from the 17.3 guide; 802.11v steering is on both pages.
- **06**, ticket 2, uses the same fact as the mock-exam question `wlcor-4b-slow-failover-versions`, as one of five matches.
- Not tested: pairs of releases for ISSU, keyword of the timer in `install activate issu`, restart of a rolling upgrade after a switchover (the 17.18 ISSU page contradicts itself).

## Access

- **Three slips**: the WebFetch calls of the pre-download, ISSU and N+1 pages (www.cisco.com) each went out in the same message as local shell commands. Only the SMU page was fetched alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- No wrong sentence found in `61-maintenance-upgrades`. Optional additions (in addition to those of `Q-wlcor-6a.md`), source https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_smu_ewlc.html:
  - after "Without a commit in that time, the controller goes back to the last committed software.": the same rule applies to `install deactivate` (question 05);
  - after "An APSP can be limited to some sites with a **site filter**": give the access points a primary controller, otherwise they can change between a controller with the pack and one without it (question 09).
