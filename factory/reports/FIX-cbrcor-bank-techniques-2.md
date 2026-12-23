# FIX-cbrcor-bank-techniques-2: correction pass, CBRCOR domain `techniques`, batches 2d, 2e and 2f (2026-12-22)

165 questions read in full (2d 53, 2e 53, 2f 59) and the arithmetic of their exhibits recomputed. 24 files changed: 12 rewritten because the decision was the same as in another question of the bank, 6 content fixes, 6 changes of reference only. Ids, objectives, types, difficulty, answer letters and `status: draft` are unchanged. Files 2a, 2b and 2c belong to `FIX-cbrcor-bank-techniques-1.md`.

Checks: `npm run -s content:validate -- --cert cbrcor`: 1104 question files, 0 problem, 0 warning (the command also reports two missing quizzes, 44 and 45, outside this scope). `CERT=cbrcor npx tsx factory/validate.ts --prefix`: 0 problem for `cbrcor-2d-`, `cbrcor-2e-` and `cbrcor-2f-`. Correct answer strictly longest in single questions: 2d 8 of 38, 2e 10 of 38, 2f 8 of 43. No option was shortened for its length alone.

## Rewritten (same decision as another question)

- `cbrcor-2d-app-invoice-owner` (was close to `3e-dl-api-root-cause`): retest after a fix, the PDF function still lacks the ownership check. https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/
- `cbrcor-2e-na-app-still-reads-mail` (`3a-ic-acct-app-consent`): mailboxes to review after a delegated and an application permission. https://learn.microsoft.com/en-us/entra/identity-platform/permissions-consent-overview
- `cbrcor-2e-na-mfa-denied` (`3a-ic-acct-mfa-stopped`): the new password is stolen again, so examine the laptop. https://attack.mitre.org/techniques/T1056/001/
- `cbrcor-2e-wf-procedure-first` (`4b-opp-three-ways`): written procedure for an outage of the SOAR platform. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (2.3), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf (CP-13)
- `cbrcor-2e-wf-protected-addresses` (`2c-tip-own-resolver-blocked`, `4b-opp-blocked-payroll`): the protected list is out of date, so read it from the inventory at each run. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (ID.AM-04)
- `cbrcor-2f-dr-empty-command-line` (`3d-ep-empty-command-line`): two groups of computers, each lacks a different audit setting. https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/component-updates/command-line-process-auditing
- `cbrcor-2f-dr-list-or-all` (`3e-ioc-contains-all`): reverse case, `all` must be removed. https://sigmahq.io/docs/basics/modifiers.html, https://attack.mitre.org/techniques/T1490/
- `cbrcor-2f-na-nat-attribution` (`1a-tl-nat-report`): the report lacks the source port. https://www.rfc-editor.org/rfc/rfc6302.html
- `cbrcor-2f-pc-acked-unseen-next` (`3b-ext-lost-segments`): the workstation has all the bytes, only the capture has gaps. https://www.wireshark.org/docs/wsug_html_chunked/ChAdvTCPAnalysis.html
- `cbrcor-2f-pc-reflected-dns` (`1b-dos-reflectors`): seen from the company's own open recursive server. https://www.rfc-editor.org/rfc/rfc5358.html, https://attack.mitre.org/techniques/T1498/002/
- `cbrcor-2f-tt-hunt-behavior` (`3d-ia-new-tools`): one technique, two procedures. https://attack.mitre.org/techniques/T1053/005/, https://attack.mitre.org/resources/faq/
- `cbrcor-2f-tt-brute-force-level` (main doubt of Q-2f, note on password spraying): the passwords are recorded and the origin of the pairs is known, so wave 1 is spraying and wave 2 is stuffing. https://attack.mitre.org/techniques/T1110/003/, https://attack.mitre.org/techniques/T1110/004/

## Content fixes

- `cbrcor-2d-si-clock-periods`: times changed (08:05:50 to 08:13:40). With the old times, some runs every 2 minutes could miss part of the attack, against the explanation. Arithmetic, no source.
- `cbrcor-2d-dm-pci-tiers`: the stem now quotes requirement 10.5.1. https://learn.microsoft.com/en-us/entra/standards/pci-requirement-10
- `cbrcor-2e-db-false-positive-causes`: "TP, expected" becomes "BP, expected" (Benign Positive in version 8.8, True Positive in 8.7); reference moved to 8.8. https://help.splunk.com/en/splunk-enterprise-security-8/user-guide/8.8/analytics/soc-operations-dashboard
- `cbrcor-2e-na-spray-interrupted`: "consistent with password spraying". https://attack.mitre.org/techniques/T1110/003/
- `cbrcor-2e-ue-token-replay`: distractor c said "after lunch" for an event at 09:17. Exhibit, no source.
- `cbrcor-2f-na-ingress-span-acl`: the stem names the Catalyst 9300, the platform for which the fact is documented. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/nmgmt/b_1715_nmgmt_9300_cg/configuring_span_and_rspan.html

## References only

- `cbrcor-2e-db-suppression-effect`: 8.8 page, which says "You have the option to include suppressed findings in this dashboard" (the 8.7 page says nothing). https://help.splunk.com/en/splunk-enterprise-security-8/user-guide/8.8/analytics/soc-operations-dashboard
- `cbrcor-2f-tt-copied-or-executed`: the page of event 4697 answers 404; replaced by Appendix L. https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor
- `cbrcor-2d-cl-bucket-guardrail`: full title. https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html
- `cbrcor-2e-wf-lost-laptop`: full title. https://docs.aws.amazon.com/security-ir/latest/userguide/contain.html
- `cbrcor-2f-pc-kernel-drops`, `cbrcor-2f-pc-snaplen-limit`: full title. https://www.tcpdump.org/manpages/tcpdump.1.html

## Doubts settled without a change

- `cbrcor-2f-dr-throttle-missing-field`: confirmed. If a field of "Fields to group by" isn't in the results, Splunk throttles all the results. https://help.splunk.com/en/splunk-enterprise-security-8/administer/8.1/detections/create-event-based-detections-in-splunk-enterprise-security
- Close but different decisions, both answers correct for their stems: `2f-pc-snaplen-limit` / `3b-ext-short-snapshot`; `2e-ue-slow-growth` / `2a-ai-slow-growth`; `2d-tu-disposition-change` / `2e-db-false-positive-causes`; `2d-dm-quiet-source` / `2e-db-lost-log-source` / `2c-tip-silent-feed`; `2d-si-zero-results` / `1a-tl-siem-blind`; `2d-app-false-contacts` / `2c-dst-decoy-customer`; `2e-na-before-reenable` / `3a-ic-acct-persistence`; `2e-wf-approval-expired` / `1a-pb-approval-deputy`; `2f-tt-push-requests` / `3d-ia-push-fatigue`; `2e-ue-new-exit-address` / `2e-na-exclusion-request`; `2d-dm-keep-for-case` / `3e-dl-shortest-retention`; `2f-pc-order-extract` / `3b-ext-identify-order`; `2e-wf-first-automation` / `4b-opp-net-gain`.

## Not confirmed / left as is

- `cbrcor-2e-na-resigned-employee`: no source read says "do not warn the person". The CISA Insider Threat Mitigation Guide answered 403 to batch 2e and was not requested again. SP 800-53 supports the coordination with HR and legal.
- `cbrcor-2d-dm-pci-tiers`: the Microsoft page gives the text of 10.5.1 but not the version of PCI DSS, so the stem names no version.
- Appendix L describes event 4697 as "Attempt to install a service". It confirms the event, not its fields; the file name in the event comes from the page that is now 404.
- Titles of the www.cisco.com pages: only the SPAN page was opened again in this pass. The other Cisco titles are as recorded by the writing batches.
- Two titles of SP 800-61 Rev. 3 and of SP 800-53 Rev. 5 (with and without the number) coexist in the bank. Both are correct.
- **Outside this scope, dead links**: every page cited under https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/ answers 404 on 2026-12-22 (33 addresses tested by direct download; event 4688 also with WebFetch). They are cited 150 times in 104 files of `content/`, all certifications together. It may be a move or a temporary failure: test again, then search for the new addresses. For the command line of event 4688, the "Command line process auditing" page above can replace it. No file of batches 2d, 2e and 2f depends on this section any more.

## Chapter to complete / correct

To correct:

- `212-ttps`, "If you know that passwords failed in series, but not how they were chosen, map Brute Force, not Password Spraying." Align with the bank: add "Many accounts with one or two attempts each are consistent with password spraying. Name Credential Stuffing only if the pairs come from another breach." (https://attack.mitre.org/techniques/T1110/003/, https://attack.mitre.org/techniques/T1110/004/; `2f-tt-brute-force-level`)
- `32-investigating-common-cases`, "One attempt per account, every 32 seconds, from one source: this is password spraying." Replace the end with "this is consistent with password spraying." (https://attack.mitre.org/techniques/T1110/003/)

Confirmed, no change needed: `29-soar-workflows-dashboards`, "In Splunk, suppressed findings are left out of these metrics by default". The 8.8 page offers an option to include them. Cite this page. (https://help.splunk.com/en/splunk-enterprise-security-8/user-guide/8.8/analytics/soc-operations-dashboard)

To complete, tested by the rewritten questions:

- `211-network-analysis-captures`, row "Address translation and proxies", "Join with NAT, proxy and DHCP logs for that exact time": add "and source port". (https://www.rfc-editor.org/rfc/rfc6302.html; `2f-na-nat-attribution`)
- `211-network-analysis-captures`, section `artifacts`, row "Source address": add "A DNS server that accepts recursive queries from any address can be used as a reflector: the source of the repeated queries is the victim." (https://www.rfc-editor.org/rfc/rfc5358.html; `2f-pc-reflected-dns`)
- `210-ueba-user-alerts`, section `contain-account`: add "A delegated permission gives an application the reach of its user. An application permission covers all the data of the permission, for example every mailbox." (https://learn.microsoft.com/en-us/entra/identity-platform/permissions-consent-overview; `2e-na-app-still-reads-mail`)
- `29-soar-workflows-dashboards`: add "Keep the steps of each workflow in a written procedure and practice it, for the day when the platform is unavailable." (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf; `2e-wf-procedure-first`)

The other chapter items of `Q-cbrcor-2d.md`, `Q-cbrcor-2e.md` and `Q-cbrcor-2f.md` are still valid.
