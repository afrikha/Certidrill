# FIX-wlsi-course-2 — correction pass, chapters 21, 22, 23 and their quizzes (2026-12-23)

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `QOS` = `CG/m_wireless_qos_cg_vewlc1_from_17_3_1_onwards.html`; `AVC` = `CG/m_avc_ewlc.html`; `BP` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`.

Check: `check-cert.ts wlsi` → 0 problem; `check-quiz.ts wlsi` → 17 files, 0 problem, 0 warning. `content:validate -- --cert wlsi` reports only quizzes that aren't written yet. Words (`wc -w`): 21 about 2,415, 22 2,074, 23 about 2,345.

## Changed files

- `chapters/21-qos-wired-wireless-mapping.en.md` (additions only, each one tested by a bank question):
  - `air-markings`: AIFS and contention windows of voice and video. https://www.rfc-editor.org/rfc/rfc8325.txt (6.2.3, 6.2.4)
  - `air-markings`: off-channel scan delayed for UP 4, 5 and 6, 100 ms. SD/221906-understand-troubleshoot-qos-over-wirel.html
  - `mapping-tables`: line CS2, UP 0 or UP 2. RFC 8325 (4.1.2), QOS (Tables 4 and 5)
  - `auto-qos`: priority levels 1 and 2 of the port policy. SD/222241-configure-validate-and-troubleshoot-wire.html; service order: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_conmgt/configuration/xe-17/qos-conmgt-xe-17-book/qos-conmgt-multilevel-pq.html
  - `auto-qos`: ADDTS, bandwidth check, DELTS. SD/214863-voice-deployment-on-catalyst-9800-wirele.html
  - `auto-qos`: new ACM values in the beacons after the profile is shut down and enabled. CG/m_wireless_autoqos_cg_vewlc.html
  - `auto-qos`: EDCA procedure and keywords. CG/m_edca_ewlc.html
- `chapters/22-client-qos.en.md`: same limits on the foreign and the anchor controller; the limit per client comes back when the second class is removed. QOS
- `chapters/23-avc.en.md`:
  - **error corrected**, `selective-reanchoring`: the clients that send **no** traffic for the listed applications are deauthenticated and reanchored; the others are deferred. Restrictions, fixed class map name, class map created at boot, old address kept until the end of the lease; key point added. AVC
  - `configure-visibility`: `record wireless avc ipv4 basic` isn't supported in FlexConnect and fabric modes; `record wireless avc basic` there. AVC
  - `configure-control`: `match protocol attribute`; the limit per client takes precedence; one paragraph on the disagreement about NBAR in wireless policies. AVC, QOS, SD/215441-configure-qos-rate-limiting-on-catalyst.html (this note was read by the earlier tasks, not again here)
- `quizzes/23-avc.yaml` (no answer changed):
  - questions 5, 6 and 7: the stem says that the application classes work, so nothing depends on the disagreement about NBAR
  - question 8: the stem says that no other class map contains `jabber-audio`, because the controller creates `AVC-Reanchor-Class` with default applications at boot; option c and explanation d reworded. AVC
  - question 10: the stem says that the limits of an access point concern only the WLANs that it classifies itself. BP gives "only one AVC profile is supported per AP" in FlexConnect mode, without this detail
- `quizzes/21-qos-wired-wireless-mapping.yaml`, `quizzes/22-client-qos.yaml`: reread, not changed. Question 5 of quiz 22 (three periods) is confirmed by the use cases of QOS.

No bank question became wrong. Bank questions not modified.

## Settled, no change needed

- Chapter 22, "so the clients of all WLANs mapped to it are disconnected": confirmed, "Disabling policy profile will result in associated AP/Client rejoin". SD/222242-understand-avc-on-the-catalyst-9800-wire.html
- DSCP trust upstream by default from 17.4.1, no metal policy pushed to the access points and no upstream ceiling in local switching, custom map for Hotspot 2.0 only, Tables 4 and 5: read again, confirmed. QOS

## Not confirmed / left as is

- NBAR in wireless policies: AVC and note 222242 say wired physical ports only; QOS uses `match protocol`. The chapter says so.
- AVC also mentions a limit of 32 filters in its DSCP section, beside the 23 rules. The chapter and the questions keep 23.
- AVC, IPv6 in FlexConnect: AVC and note 222242 still disagree; the chapter names the 17.18 guide as its source. No question.
- Note 221906 says that the access points trust the UP upstream by default; QOS says that DSCP trust is the default from 17.4.1. The chapter follows QOS.
- Note 214863 doesn't show a refused call; the chapter only says that the controller accepts the call or not.
- The default applications of `AVC-Reanchor-Class` aren't fully listed (jabber-video, WiFi-calling "and others").
- "Deferred" for the clients that use a listed application: read from two sentences of AVC (reanchor or defer according to the statistics; deauthentication without such traffic).
- Profile `factory/profiles/wlsi.md` not changed: "9800 map vs RFC 8325" is only partly true (doubt 1 of C-wlsi-2), but the two tables do differ.

## Priority for the human review

1. Chapter 23, table of selective reanchoring, and question 8 of quiz 23.
2. Chapter 23, paragraph on NBAR in wireless policies.
3. Question 10 of quiz 23 (scope of the limit of one profile, now stated in the stem).

## Access and rules

- Every www.cisco.com WebFetch of the task was meant to be alone; **three slips**: the two readings of QOS and the reading of note 222242 each went in the same message as a local shell command. No `curl` on that site.
- WebFetch returns extracts, not full pages. No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent.
