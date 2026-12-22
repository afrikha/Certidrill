# Q-sncf-4a — report (2026-12-22)

52 questions in `content/sncf/questions/integration/`, prefix `sncf-4a-`: 13 for each of 4.1.1, 4.2.1, 4.3.1, 4.4.1. Types: single 37, multi 9, dragdrop 4, ordering 2 (the task's mix adds up to 53, so one single less). Difficulty: 13 easy, 26 medium, 13 hard. 17 questions have an exhibit. `validate.ts` and `content:validate`: 0 problem.

## Sources and access

- `www.cisco.com`, read with WebFetch, one call per message, no refusal: File Policies, Threat Intelligence Director, File/Malware Events, Event Analysis Using External Tools (10.x guides); Threat Defense and XDR integration guide (contents page, introduction, direct sending, syslog).
- `docs.xdr.security.cisco.com`: R-cisco-15 reported a browser check that refused its headless browser. WebFetch was served normally on every page, as for C-sncf-7, so eight questions refer to it. If the orchestrator prefers to treat this host as refused, these are the ones to change: `xdr-purpose`, `xdr-no-incident-without-sal`, `xdr-block-address-everywhere`, `xdr-current-verdict`, `xdr-investigate-advisory`, `xdr-priority-score`, `xdr-response-phases`, `xdr-response-products`.
- WebFetch gives a small model's extract, not the page. Nothing was compared with the raw text.
- The title of the introduction page of the XDR guide is built from the guide's contents page and the title pattern of its syslog page.

## Main doubt: chapter 41 to correct

**IP addresses in Secure Endpoint events.** The exam trap of chapter 41 says that a malware event without source and destination addresses is an endpoint event or a retrospective event. The File/Malware Events page says that endpoint events have no *connection data* (ports, protocol), but that Receiving IP is the address of the endpoint whose connector reported the event. Only retrospective events have no IP address. `se-event-source` relies on the path, the missing ports and the missing file event, not on addresses.

## Chapter to complete (facts tested but not taught)

| Question | Fact | Chapter |
| --- | --- | --- |
| `se-pending-connection` | A registration left without Allow or Deny stays pending; delete it and create it again; no health alert | 41 |
| `xdr-priority-score` | The score combines the detection risk and the value of the assets | 44 |
| `xdr-response-products` | Users are disabled through Duo, e-mails quarantined through Secure Email Threat Defense | 44 |
| `xdr-response-phases` | Example tasks of the four phases | 44 |

## Other doubts and choices

- `xdr-block-address-everywhere`: the XDR page says that Secure Firewall consumes the feed at its URL. "As a Security Intelligence feed" is the deduction already noted in C-sncf-7.
- `tid-hash-over-https`: the need for decryption is general (file inspection of encrypted payloads); the TID page mentions decryption only for one case of default action.
- `tid-si-do-not-block`: tested with an IPv4 address and Do Not Block, where the page is clear. For Security Intelligence Block with TID Monitor, the page gives different incident results for addresses and for URLs: not tested.
- `se-missing-group`: "most likely cause" is a deduction from the choice of groups during the authorization.
- `mal-threat-score-override`: the score is inside the range of the chosen threshold, so the direction "equal to or worse than" isn't tested.
- Exhibits are summaries in our own layout, not copies of screens. There is no CLI output. No answer is a menu path.
- Not tested because of the disagreements in C-sncf-7: minimum versions for XDR, storage tiers.
