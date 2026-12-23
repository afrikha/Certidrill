# Q-clhct-6b — 32 questions, CLHCT domain `security` (6.2.2 to 6.2.5, 6.3.1)

Date: 2026-12-23. Files: `content/clhct/questions/security/clhct-6b-*.yaml`, English only, all `draft`.

| Objective | Questions | Subjects |
|---|---|---|
| 6.2.2 | 7 | States of customer main keys, key revoked by mistake, key of a file, new participant and earlier messages, TLS inspection, checks of the KMS that owns a key, who holds the main key |
| 6.2.3 | 4 | What leaves the site with Hybrid Data Security, number of values for a search, short words and roots, what a search decrypts |
| 6.2.4 | 4 | Labels of the requesters in the syslog, place in the path of a message, service token, SDK or REST API |
| 6.2.5 | 3 | Disk encryption defeated, preview images, equipment that isn't needed at the site |
| 6.3.1 | 14 | RSA certificate, database name check, node name, address of the setup tool, syslog over TLS, user removed from the trial, incomplete test, standby site after a rotation, change of hypervisor, other database type, proxy with Digest, outage, cloud agents, unmounted ISO |

- Types: single 24, multi 5, dragdrop 2, ordering 1. Difficulty: 8 easy, 16 medium, 8 hard. Exhibits: 10.
- Answers of the single questions: a 6, b 5, c 7, d 6. The right answer is the only longest option in 4 of 24.
- Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-6b-` → `32 files, 0 problem(s)`.
- `idx-values-for-one-search`: 3 words x 4 spaces = 12. The paper gives the same calculation for 2 words and 10 spaces ("around 20").

## Sources read

- https://help.webex.com/en-us/article/n5hs5mg (`curl`): Hybrid Data Security guide. Not read in detail: the NFVIS and Nutanix installation procedures and the Podman section.
- https://help.webex.com/en-us/article/yih9oo (`curl`): Manage your own customer main key.
- https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cloudCollaboration/spark/esp/cisco-spark-security-white-paper.pdf: one WebFetch, alone in its message. The tool gave no text but saved the PDF outside the repository; it was read with `pdftotext`. The title used in the references is the one in the PDF properties; the cover shows "Webex Messaging Security".

## Doubts

1. **The messaging paper dates from December 2022.** The questions on 6.2.3 and 6.2.5, and `kms-file-key-in-message`, `kms-hide-earlier-messages`, `kms-behind-tls-inspection`, `kms-owner-checks`, `cmp-ediscovery-proof-for-kms` and `cmp-integration-decrypts-locally` rest mainly or only on it (`cs-lines-to-remove-from-plan` rests on the guide). The paper says "master key", the questions "main key". To reread first: `cmp-integration-decrypts-locally` (the behavior of the SDK wasn't checked on developer.webex.com).
2. **`hds-cloud-agents-disabled`:** the guide gives the lost functions after "such as", so the list isn't complete. The guide doesn't list what continues. The wrong options concern requests made by the users themselves. The effect on eDiscovery, which uses an org agent, isn't stated: it isn't an option.
3. **`hds-standby-after-rotation`:** the sentence on the active ISO mounted without change on the standby nodes combines two documented facts (an ISO without passive mode makes a node active; the standby nodes must not handle traffic).
4. **`hds-other-database-engine`:** the guide says that the migration between the two types isn't supported and that another type needs a new deployment. "A new deployment doesn't hold the old keys" follows from this; the guide says it for a loss of the keys.
5. **Existing content after the activation of a customer main key:** the page contradicts itself (C-clhct-7). No question depends on it. `kms-byok-key-states` uses only the definitions of the states.
6. **End of a trial:** two extents in the guide (C-clhct-7). No question.
7. The exhibits are simplified extracts with invented values, not screens of the products. The syslog identifiers are shortened as in the guide.
8. The guide prints a registry login, a registry token and a default console password. They aren't in the questions.

## Compare in the review

- `cs-lines-to-remove-from-plan` is close to `clcor-5f-hyb-hds-functions-that-move` (same fact, other decision), and `kms-owner-checks` to `clcor-5f-hyb-hds-space-of-partner` (checks instead of path).
- `hds-who-notices-the-outage` applies a rule that chapter 64 gives.
- No file of `clhct-6a-` existed when this batch was finished: compare 6.2.1 with `cmp-ediscovery-proof-for-kms`, and 6.1.4 with the two questions on eDiscovery.

## Chapter to complete / correct

Source, when no other is given: https://help.webex.com/en-us/article/n5hs5mg

- **64-hybrid-data-security**, section `cluster`, step 4, "It must also be mounted after a restart.": true for the standard configuration, but the guide also permits the ISO to be unmounted, one node at a time, when all the nodes have taken the configuration (recent software version required). After a change, the new ISO is mounted again on all nodes.
- **64**, section `pieces`, "The clients *inside* the company also reach the nodes on TCP 443.": the guide says that clients need access to the nodes on TCP ports 443 and 22, for administrative purposes. Add this purpose and port 22.
- **64**, section `pieces`, list on the certificate: add that only RSA certificates are supported and that a SHA-1 signature isn't accepted.
- **64**, section `pieces`, line on the database: add that the keys can't be migrated between PostgreSQL and SQL Server.
- **64**, section `cluster`, step 3: add that the host name of a node must be in lowercase (the static address is already there).
- **64**, section `cluster`, table of proxies, line "Explicit": add that Digest authentication exists only with the HTTPS protocol, and that an HTTPS proxy needs its root certificate on the nodes.
- **64**, section `iso`, last paragraph: add that the check of the host name compares the certificate with the database address field, so an IP address in this field fails. For the syslog server, TLS needs a `tcp://` address and its root certificate.
- **64**, section `trial`: optional, the labels `o-agent`, `c-agent` and `userAgent` in the syslog, and the setting `cloudAgentUpdateEnabled: 'false'` with the functions that it removes.
- **64**, section `maintenance`: optional, the replacement of a node on another hypervisor (order asked in `hds-ord-change-hypervisor`), and the alert "ISO is outdated or incompatible" on the standby nodes after a rotation.
- **63-security-realms**, section `three-kms`, "**Revoke**: for a *compromised* key only.": add that a revoked key must be reactivated before a rotation, and the states Pending, Active, Rotation and Retired. Source: https://help.webex.com/en-us/article/yih9oo
- **63**, section `compliance`: optional, the difference between the SDK (decryption on the machine of the integration) and the REST API (decryption by a Webex API server). Source: the messaging security paper above.

## Access and rules

- No 401, 403 or 429. No instruction addressed to an AI was noticed in the text read. No git, no sub-agent, no page saved in the repository.
