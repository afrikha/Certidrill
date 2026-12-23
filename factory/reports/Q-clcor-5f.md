# Q-clcor-5f — 45 questions, CLCOR domain `cloud` (5.8.2, 5.8.3, 5.9.1, 5.10.1)

Date: 2026-12-23. Files: `content/clcor/questions/cloud/clcor-5f-*.yaml`, English only, all `draft`.

| Objective | Questions | Subjects |
|---|---|---|
| 5.8.2 | 8 | Choice of the method, `userName` mapping, 409 conflict, result of each Entra ID action, assignment, emptied attribute, order of the setup, wizard or custom application |
| 5.8.3 | 9 | Pre-built roles, custom roles and their permissions, role by group, conflict with the read-only role, location administrator, advanced troubleshooting access |
| 5.9.1 | 14 | Data sent, order of the connection, missing nodes, TLS inspection, NTP, CDR parameters, call grades, failed and dropped calls, certificates, log collection, Directory Service, FIPS, pause |
| 5.10.1 | 14 | Service for a need, Hybrid Calendar (cloud, pilot, keywords, security), Expressway trust list, connector rollback, Hybrid Data Security, private meetings on Video Mesh, Webex Edge for Devices, mutual TLS |

- Types: single 33, multi 7, dragdrop 3, ordering 2 (the mix of the task adds up to 46: one multi less). Difficulty: 11 easy, 23 medium, 11 hard. Exhibits: 17.
- Answers of the single questions: a 8, b 8, c 9, d 8. The right answer is the only longest option in 8 of 33.
- Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-5f-` → `45 files, 0 problem(s)`.
- Calculations (`ccuc-grade-four-calls`, `ccuc-failed-and-dropped`) were done again with a script. Every value and scale is in the exhibit or the stem.
- `design/clcor-1a-ccuc-keep-onprem` already asks for the choice of Cloud-Connected UC as an offering: this batch doesn't ask it again. The 5.8.1 questions of `clcor-5e-` were compared at the end: other decisions.

## Sources read

- `help.webex.com`, saved with `curl` and read as text, in full or, for the long guides (`n6cwujdb`, `2r5gv7`, `n5hs5mg`, `iyg20c`, `ntm7wvk`), only the parts on the points tested: `3211gv`, `d3p9vfb`, `heauzeb`, `nj34yk2` (5.8.2); `fs78p5`, `x7l1qbb`, `760wbi` (5.8.3); `jv0u1db`, `55mug2`, `fg3qim`, `nzt6c0b`, `oh49ck`, `ntm7wvk`, `nfeu3q7`, `np48a3j`, `n8xe443`, `eg4iz8`, `14611x` (5.9.1); `ngcto76`, `jja499`, `nec4qs7`, `nfv3e4v`, `n6cwujdb`, `n5hs5mg`, `2r5gv7`, `cy2l2z`, `iyg20c`, `7dmbcr` (5.10.1).
- RFC 7643 and RFC 7644 (attributes, creation, PUT, status codes).

## Doubts

1. **409 `uniqueness`** (`scim-conflict-answer`): the RFC requires this answer. The Webex documentation wasn't read on this point, so the stem speaks of "a cloud service", not of Webex.
2. **User and device administrator**: `fs78p5` says that this role can give the location administrator role, `760wbi` names only the full administrator. No question uses this point.
3. **Admin audit log and read-only administrator** (`rbac-dd-role-for-task`): the table of `fs78p5` has no mark for the read-only role on this line. If the table changes, target t4 has two answers.
4. **Data discarded because of the clock** (`ccuc-one-cluster-without-data`): the page says that a time difference "can" cause it. The exhibit excludes the other causes.
5. **Trace level and Serviceability Connector** (`ccuc-analyze-failed-call`): conditions of `n8xe443` for the log analysis, not for Operational Metrics as a whole.
6. **Trust list of Expressway-C** (`hyb-expressway-registration-tls`): the exhibit is a summary written for the question, not a log of the product. The same is true for the other status tables.
7. **Mutual TLS on port 5061** (`hyb-mutual-tls-on-5061`): the page speaks of Jabber clients. The question says "applications of remote employees", because Jabber is out of scope.
8. Points of the C- report that no question uses: synchronized group objects, life of the token, exact tenant URL, number of days before a deletion, version that contains the agent, "No publisher" status, content of Deployment Insights, Exchange Online on the Calendar Connector as a new design.

## Access

- No page of `www.cisco.com` was needed, so there was no WebFetch on it. No refusal on the other sites.
- No instruction addressed to an AI was seen in the text read. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Nothing wrong was found. These tested points are missing:

- **58-cloud-users**, section `scim-configuration`, after "Removing a user from the application or blocking the sign-in makes the Webex account **Inactive**.": a deleted user is renamed and Inactive, comes back when restored from the recycle bin, and is deleted from Webex with the permanent deletion (https://help.webex.com/en-us/article/d3p9vfb). An attribute that is emptied in Entra ID isn't emptied in Webex (https://help.webex.com/en-us/article/3211gv).
- **58-cloud-users**, section `scim-configuration`, "Control Hub offers a guided application for Entra ID, which uses Microsoft's Graph API.": add that only this application synchronizes pictures and room objects (https://help.webex.com/en-us/article/3211gv).
- **58-cloud-users**, section `scim`, table of the requests: a creation with a `userName` already in use gives 409 with `uniqueness` (https://www.rfc-editor.org/rfc/rfc7644.html).
- **58-cloud-users**, section `rbac`, table of the roles: add the security activity administrator (log of the administrators' actions) and the advanced troubleshooting access, which a full administrator can't assign to themselves (https://help.webex.com/en-us/article/fs78p5).
- **58-cloud-users**, section `rbac`, "With a role assigned to a **group**, a person who leaves the group loses the role.": a user with a direct read-only role doesn't inherit a custom role or a location administrator role from the group (https://help.webex.com/en-us/article/fs78p5).
- **58-cloud-users**, section `rbac`, "It answers "this person must manage phone numbers, and nothing else".": the permission for phone numbers is in the PSTN group, not in the Calling group (https://help.webex.com/en-us/article/x7l1qbb).
- **59-cloud-connected-hybrid**, section `ccuc-services`, "For calls that aren't very short, Cisco grades below 3 % as good and above 7 % as poor.": calls under 20 seconds use 20 % and 30 % (https://help.webex.com/en-us/article/nfeu3q7). Dropped calls are a part of the failed calls (https://help.webex.com/en-us/article/ntm7wvk).
- **59-cloud-connected-hybrid**, section `ccuc-services`, "A **Directory Service** can also import users from a cloud directory, through Webex, into Unified CM and Unity Connection.": add the three mappings of the user ID and the new account when nothing corresponds (https://help.webex.com/en-us/article/14611x).
- **59-cloud-connected-hybrid**, section `ccuc-services`, table line Operational Metrics: detailed SIP traces are also necessary (https://help.webex.com/en-us/article/n8xe443).
- **59-cloud-connected-hybrid**, section `ccuc-onboarding`: pausing the services stops every cloud operation on a node, updates included; deleting the cluster uninstalls the agent (https://help.webex.com/en-us/article/nzt6c0b).
- **59-cloud-connected-hybrid**, section `expressway-connectors`, "When a user types `@webex` or `@meet` as the location, it completes the invitation with the meeting details.": by default `@webex` gives the Personal Room and `@meet` a space; Microsoft 365 users outside a resource group move to the cloud-based service (https://help.webex.com/en-us/article/n6cwujdb). A connector can be rolled back on Expressway-C (https://help.webex.com/en-us/article/nec4qs7).
- **59-cloud-connected-hybrid**, section `devices`: a linked device accepts one calendar source, TMS or Hybrid Calendar (https://help.webex.com/en-us/article/cy2l2z); mutual TLS needs a port of its own, such as 5062, when the pair also serves Mobile and Remote Access (https://help.webex.com/en-us/article/jja499).
- **59-cloud-connected-hybrid**, section `security-media`, "If the node is full or fails, new participants go to the cloud: this is **overflow**.": a private meeting never overflows to the cloud, only to other Video Mesh clusters (https://help.webex.com/en-us/article/2r5gv7). For a space of another organization, the company's KMS requests the key from the other KMS (https://help.webex.com/en-us/article/n5hs5mg).
