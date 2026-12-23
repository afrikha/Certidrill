# Q-wlsi-2b — report (2026-12-23)

41 questions, domain `qos`, prefix `wlsi-2b-`, English only, all draft: 2.2.1 = 23, 2.3.1 = 18.

- Types: single 30, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 21 medium, 10 hard. 14 questions with an exhibit.
- Positions of the right answer (`single`): a 7, b 8, c 8, d 7. The right answer is the longest option in fewer than a third of the `single` questions.
- Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-2b-` → `41 files, 0 problem(s)`.

## Sources read (2026-12-23)

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`.

- `CG/m_wireless_qos_cg_vewlc1_from_17_3_1_onwards.html` (four readings), `CG/m_avc_ewlc.html` (two readings)
- `SD/215441-configure-qos-rate-limiting-on-catalyst.html`, `SD/222241-configure-validate-and-troubleshoot-wire.html`, `SD/222242-understand-avc-on-the-catalyst-9800-wire.html`
- `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html` (from character 100,000 to the end)

WebFetch returns extracts and paraphrases, not the full page: check a quote on the page before copying it.

## Doubts

1. **AVC in a wireless QoS policy.** The 17.18 AVC chapter and note 222242 say that NBAR-based QoS policies are allowed only on wired physical ports, while the QoS chapter and note 215441 use `match protocol` in wireless policies. The questions follow the last two: `class-with-two-applications`, `policer-with-two-drop-actions`, `limit-one-application-per-client`, `branch-policy-not-received`. No question tests the restriction.
2. **Per client or per flow in FlexConnect.** The rule used is the one of the QoS chapter: default class alone = per client, another class = per flow. The classes are always given. No question on a release.
3. **`two-policy-maps-six-flows`**: 18 Mbps is arithmetic on this rule (6 × 3 Mbps), not an example of Cisco.
4. **Order of the sources** (`tablet-with-several-sources`): AAA override, native profiling, configured policy, default policy comes from note 215441 only. The question uses the case where ISE returns no QoS policy, so the next source applies.
5. **AVC, IPv6 in FlexConnect**: the pages still disagree. No question.
6. **`selective-reanchoring-decision`**: it follows the guide and contradicts chapter 23 (see below).
7. **Number of recognized applications**: 1,400 or 1,500 according to the page. No question.

## Chapter to complete / correct

- **`23-avc.en.md`, section "Selective reanchoring"**: "a client that runs one of the listed voice or video applications is anchored again on the new controller when it roams." The guide says the opposite about the clients that are moved: "The clients get deauthenticated when they do not transmit traffic for the applications listed in the AVC rules while roaming between controllers", and the statistics decide whether a client is reanchored or deferred. Source: `CG/m_avc_ewlc.html`. Restrictions to add: not with guest tunneling or export anchor; the old address is kept until its lease ends.
- **`23-avc.en.md`, section "Configure visibility"**: "The **monitor** uses the ready-made record `wireless avc ipv4 basic`." To complete: the guide says that this command isn't supported in FlexConnect or fabric modes, where `record wireless avc basic` is used. Same source. No question depends on it.

## Access and rules

- **Rule slip, once**: two www.cisco.com pages (best practices guide and AVC chapter) were requested in the same message. Every other www.cisco.com WebFetch was alone. No `curl` on that site.
- No refusal, and no instruction addressed to an AI in the extracts. No git, no sub-agent. Only the 41 question files and this report were written in the repository.
