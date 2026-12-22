# QZ-sncf-26-discovery-detectors-eve

10 questions, `npx tsx factory/check-quiz.ts sncf 26-discovery-detectors-eve`: 0 problems, 0 warnings.

| Position | Objective | Type | Decision tested |
| --- | --- | --- | --- |
| 1 | 2.3.4 | single | Threat confidence against process confidence |
| 2 | 2.3.1 | single | Default behaviour at the host limit |
| 3 | 2.3.2 | single | Rule naming an application without an active detector |
| 4 | 2.3.1 | single | Log NetFlow Connections |
| 5 | 2.3.4 | single | EVE exception by process instead of a Trust rule by network |
| 6 | 2.3.2 | single | One-way copy of traffic: no server response, no identification |
| 7 | 2.3.4 | ordering | From EVE off to a rule on a process assignment |
| 8 | 2.3.2 | dragdrop | Immediate restart, restart at deployment, no restart |
| 9 | 2.3.1 | multi (2) | Which addresses become hosts |
| 10 | 2.3.4 | multi (3) | Process assignment, exception rule, indication of compromise |

## Sources

Fetched on www.cisco.com with WebFetch, one call per message, no refusal. All from the 10.x device configuration guide: `discovery-policies`, `discovery-app-detection`, `encrypted-traffic-eve`, `get-started-deployment`, `discovery-host-sources`, `discovery-overview` (the last two are not cited). WebFetch returns an extract, not the page. The end of `get-started-deployment` and of `discovery-host-sources` was not read.

## Points avoided

EVE modes, block levels and default state; "Trust and Fastpath skip discovery" (listed as unsettled in the pipeline notes; the bank report says it is confirmed). The quiz depends on neither.

## Doubts

- **Question 10, S1**: Cisco says that a connection matching an exception rule bypasses the block verdict of EVE. No page says in so many words that access control rules still apply to it. The quiz deduces this, as the chapter does ("it is not trusted or fastpathed").
- **Question 8, POP3 and inactive detector**: "no restart" for POP3 is deduced from the Cisco list, which names only HTTP, FTP and MDNS. The guide states that saving an inactive detector doesn't restart Snort.
- **Question 9**: the page says that discovery rules are evaluated sequentially, but not what happens when an address is in both an Exclude and a Discover rule. The Exclude rule is first and no option names the excluded address, so the answer doesn't depend on it.
- **Question 10** shows "Highest threat confidence level: Yes/No" instead of the value of the product (Very High), to stay away from the EVE levels.

## Chapter to complete / correct

Chapter `26-discovery-detectors-eve`. No sentence contradicts the quiz.

1. **To complete**, section `detectors`, sentence "Activating or deactivating a detector, or deleting an active custom one, **restarts Snort immediately, without a deployment**, on the managed devices of the domain and its child domains.": creating a user-defined application, and saving and reactivating an active custom detector, also restart Snort immediately. Saving an inactive detector doesn't. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/discovery-app-detection.html
2. **To correct**, section `detectors`, sentence "For encrypted traffic that is not decrypted, only certificate information is available, and applications of one company can share an identification.": Cisco writes this, but the same page says that an SSL Host pattern matches the server name of the Client Hello, and EVE also uses the Client Hello. Write "only handshake information (server name, certificate)". Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/discovery-app-detection.html
3. **To complete**, section `eve-applications`, sentence "The connection event then shows "Encrypted Visibility Engine" as detection type, instead of "AppID".": add that the event keeps AppID if no application is assigned to the process (used in question 10). Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/encrypted-traffic-eve.html
4. **To complete**, section `eve`, sentence "**Exception rules** stop EVE from blocking known good traffic.": since 10.0, exception rules form one global list that applies to every policy with EVE, and only the global domain can edit it (before, they belonged to each policy). Same source as point 3.
5. **To complete**, section `discovery-data`, sentence "Enabling or disabling traffic-based user detection for HTTP, FTP or MDNS also restarts Snort during that deployment, which interrupts inspection for a moment.": say that the other protocols (POP3, IMAP, LDAP…) aren't in the list of changes that restart Snort (used in question 8). Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/get-started-deployment.html
6. **To check**, section `detectors`, table row "Fingerprint-based application protocol": the WebFetch extract of the 10.x page calls this type "Firepower-based". Same source as point 1.

## Mock-exam questions

No error found in the questions of 2.3.1, 2.3.2 and 2.3.4.
