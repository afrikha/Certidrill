# Q-sncf-4b — questions report (2026-12-22)

50 questions in `content/sncf/questions/integration/`, prefix `sncf-4b-`, English only, all `status: draft`.

| Objective | Count | single | multi | dragdrop | ordering |
| --- | --- | --- | --- | --- | --- |
| 4.5.1 pxGrid | 13 | 10 | 2 | 1 | 0 |
| 4.6.1 Rapid Threat Containment | 13 | 9 | 2 | 1 | 1 |
| 4.7.1 Security Analytics and Logging | 12 | 9 | 1 | 1 | 1 |
| 4.8.1 Splunk, AI-driven detection | 12 | 9 | 3 | 0 | 0 |

Difficulty 13 / 25 / 12 (26 / 50 / 24 %). 22 questions have an exhibit (44 %). Single-answer positions: a 9, b 10, c 10, d 8. In no `single` question is the correct option the longest.

Check: `CERT=sncf npx tsx factory/validate.ts --prefix sncf-4b-` → 50 files, 0 problem(s).

## Sources

- WebFetch, one www.cisco.com page per message, no refusal. One 404: a guessed address of the SnortML inspector page; the right one came from the table of contents. WebFetch returns a summary with short quotations, not the page.
- Read with WebFetch: ISE/ISE-PIC, remediations, correlation policies, correlation events, data purge and storage (10.x guides); SAL On Premises 7.5.3 (Introduction, Deployment, Next Steps); SAL SaaS guide; Cisco Security Cloud app guide; SnortML white paper and inspector page; ISE 3.5 "Maintain and Monitor" (first half); tech note 210524.
- Read in the text copies saved the same day by R-cisco-15, not fetched again: external tools, pxGrid Cloud and EVE chapters, integrations overview, old Splunk app guide, 10.x release notes, and the full text of the ISE and remediation chapters.
- The title of the SAL "Next Steps" page follows the pattern of the two other chapters; WebFetch gave only the book title.

## Doubts for the reviewer

1. **`spl-tls-both-ends`**: the guide contradicts itself on TLS from data interfaces ("only basic TLS", or "not supported"). Both sentences exclude authentication with certificates, which the stem requires, so the answer holds in both cases.
2. **`ai-inbound-and-outbound`**: that SnortML needs decryption for HTTPS is deduced from "HTTP data"; Cisco doesn't write it (already said in C-sncf-7).
3. **`rtc-no-active-session`**: the error text and its cause (address missing from the session) are in the ISE guide. The missing accounting on the switch as the reason is a deduction.
4. **`rtc-quarantined-but-full-access`, `rtc-event-to-restriction`**: the flow comes from tech note 210524 (version 6.1). Only the flow is used, no menu or attribute name.
5. **`sal-proxy-breaks-query`**: Cisco says that proxy exclusions aren't supported and that queries may time out. The exhibit and the refusal by the proxy are ours.
6. **`sal-data-plane-messages`**: based on the comparison table of the integrations overview guide, which lists LINA for on premises only.
7. **`sal-datastore-retention`**: the figures are Cisco's estimates for 7.5.3, given in the exhibit.
8. **`px-second-node-other-ca`, `px-two-fmc-same-name`**: the rules are documented; the symptoms are described more precisely than in the guide.
9. **`spl-fmc-failover`** covers the events sent by the Management Center only.
10. Exhibits are tables in our own layout, except the message text of rule 411:1 and the ISE error, quoted from Cisco. No CLI output.

## Avoided

The name "Rapid Threat Containment", options of the ANC module, ANC against EPS, destination SGT when only a session tag exists, SAL SaaS minimum versions and storage tiers, default state of SnortML in the base policies (changed in 10.1), EVE modes and levels, menu paths. Regional clouds and the Security Services Proxy are left to `sncf-4a-xdr-*`.

## Chapter to complete

- **43**: both pxGrid nodes (and both MnT nodes) need certificates from the same authority; each Management Center connected to ISE needs a unique host name; ISE Network Filter accepts IPv4 blocks only, separated by commas.
- **44, SAL**: a new Flow Collector is used only after the device assignment is changed; the data source of the event pages is automatic by default, and a choice of "Local" persists for the user without any warning; the proxy of the Management Center applies to queries to the Manager, without exclusions; direct sending to the cloud isn't supported with an on-premises Smart Software Manager; retention depends on the event rate and the Data Nodes; clear order of deployment, up to the higher limits for other event types.
- **44, Splunk**: events of the Management Center start when the profile is saved, those of the devices after a deployment; the configuration is synchronized in high availability; mutual authentication by certificate only through the management interface.
- **44, SnortML**: parameters `uri_depth` and `client_body_depth`; forms sent with POST are inspected from 10.1.
