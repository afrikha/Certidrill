"The new employees aren't in Webex." The fault can be in Active Directory, on the connector's server, in a proxy, in Entra ID or in the domain settings of Webex. Chapter 12 configured the synchronization. This chapter finds why it fails, and corrects it without deleting anybody.

<!-- section: first-question | objectives: 2.1.1, 2.1.2 -->
## One user, some users, or everybody?

| Who is missing or wrong | Look first at | Typical causes |
| --- | --- | --- |
| **Everybody**, since a given time | The link between the source and Webex | Service stopped, proxy, refused account, expired token, quarantine |
| **A group** of users | The scope | Filter, base DN, nested group, assignment missing |
| **One user** | The data of this user | Required attribute empty, invalid value, address already used elsewhere |
| **Nobody missing**, but a value is old | The type of synchronization, or the client's cache | Change of mapping without a full synchronization, null value, cache of the Webex App |
| **Too many** users deactivated | The scope, before anything else | Filter or list of groups changed |

A second question saves much time: **which source feeds this organization?** With Directory Connector, the evidence is on a Windows server and in Control Hub. With Entra ID, the evidence is mostly in the Entra ID provisioning logs, because Entra ID starts every exchange.

> **Exam trap.** A change of name visible in Control Hub but not in the Webex App isn't a synchronization failure. The app keeps a cache, and the change can need up to 72 hours to appear there. Don't launch a full synchronization for this.

<!-- section: connector-evidence | objectives: 2.1.1 -->
## Directory Connector: where the evidence is

| Source of evidence | What it gives |
| --- | --- |
| **Dashboard** of the connector | State of the last run, red when there are errors. An incremental run can't be started before a complete full run, or while the synchronization is paused |
| **Event Viewer** of the Windows server, log *Cisco Directory Connector* | Each error, with its object. It can be exported |
| **Notifications** of Control Hub and email reports | The report of the synchronizations |
| **Dry run** | What the next run would do, without doing it |
| **Diagnostic tool**, installed with the connector | A test of the LDAP connection to the directory |
| **Troubleshooting** feature | A capture of the network exchanges in a file, to send to support |

For a full synchronization, the notification always arrives. For an incremental one, it arrives only with a warning or an error: silence is normal.

For the **Troubleshooting** feature, make the Windows service run with a domain account that has rights on Active Directory, instead of Local System. An empty log file means that this account lacks the rights.

<!-- section: connector-link | objectives: 2.1.1 -->
## Nobody is synchronized: service, proxy, account

| Evidence | Cause | Correction |
| --- | --- | --- |
| An alert says that the connector is stopped | **Cisco DirSync Service** not started, bad installation, or no network | Start the service, then check internet access |
| `The Cisco DirSync Service Connector could not be registered` | The Windows server isn't a member of Active Directory | Join it to the domain |
| `Unable to register the connector. A general exception occurred.` | In most cases, the account can't connect to the LDAP root context | Test with `ldp.exe` and the same account, then give the rights |
| `Unable to connect to the remote server` | Proxy or network | Test the URL of the synchronization service, as below |

For the last line, open a browser **on the connector's server** and go to the test address given in the deployment guide, on `cloudconnector.webex.com`:

- **The page can't be reached**: correct the proxy settings or the firewall. The connector uses the proxy settings of Windows, those of Internet Explorer.
- **The page opens, but the connector receives a `407`**: the proxy asks for an authentication. Install the latest version of the connector.
- **The page opens, but nothing is synchronized**: the browser runs with *your* account, the service with *its own*. Change the login account of the service.

> **Exam trap.** "It works in the browser, so the proxy is fine." The browser proves the path for the person who is signed in to Windows. The service can run with another account. Both must be configured for the proxy and must be able to reach the URL.

**TLS inspection isn't supported.** The Webex App can trust the company's certificate authority, but the hybrid connectors can't. A proxy that decrypts traffic must leave the connector's traffic untouched.

<!-- section: connector-objects | objectives: 2.1.1 -->
## Some users are missing: data and conflicts

The connection works, but a few objects have errors. A simplified report:

```text
Full synchronization        completed with errors
Objects in scope            240
Without error               236
With an error                 4
  ana.lopez                 required attribute without a value: mail
  bruno.keller              invalid value: telephoneNumber "+"
  chloe.martin@example.com  user already exists in another organization
  dan.novak                 invalid value: telephoneNumber "+"
```

- **Required attribute empty.** The user isn't created in Control Hub until *all* the required attributes have a value. Fill in the email address of Ana in Active Directory, then synchronize.
- **Invalid value.** A telephone number must contain at least one digit: a `+` alone is refused. Correct Bruno and Dan in Active Directory.
- **Address used elsewhere.** Chloe created a free Webex account in the past, or belongs to the directory of another organization.

For the third case, follow this order:

1. Verify the email domain in Control Hub.
2. **Disable the synchronization temporarily.** While it is active, the conversion of the user fails.
3. Claim the user.
4. Check that Active Directory holds the user with exactly the same address, then do a **dry run**: the user must not be in the list of deletions.
5. Enable the synchronization again.

> **Exam trap.** A claimed user who has **no account in Active Directory** becomes inactive, then is deleted after 30 days. Create the corresponding account in Active Directory, with the same address, and synchronize.

**A whole team is missing?** Leave the data and look at the scope. The classic case: the filter names one group, and the missing people belong to a group *nested* in it. Name both groups in the filter, joined by `|`.

<!-- section: connector-deletions | objectives: 2.1.1 -->
## The run stops, or wants to delete too much

The **delete threshold** stops an accident. When the number of deletions exceeds it, the synchronization doesn't apply them and warns the administrator. It protects full and incremental runs.

Yesterday, an administrator changed the filter of the connector. This morning:

```text
Dry run
  Objects in Active Directory       180
  Objects in Control Hub            405
  Matched                           172
  To add                              8
  To delete                         233
Delete threshold                     20
Last full synchronization         not applied: threshold exceeded
```

The figures agree: 172 + 8 = 180 and 172 + 233 = 405. But 233 people didn't leave the company in one night: the filter excludes them.

| Reaction | Result |
| --- | --- |
| Raise the threshold, or use **Override Threshold** | 233 users become inactive |
| Correct the filter, dry run again, then full synchronization | The report shows few deletions, and nobody loses the service |

Override it only when the deletions are **expected**, after reading the names.

**The harm is done?** A user deleted by a synchronization becomes inactive and is kept for a time (7 days, says the connector's guide). Restore the account in Active Directory, or correct the filter; do a dry run; do a full synchronization. The users come back with their status and services. A user whose account is only **disabled** is inactive too, but isn't deleted after this time.

<!-- section: scim-evidence | objectives: 2.1.2 -->
## Entra ID: read the job, then the user

With SCIM, Webex waits for the requests of Entra ID. The investigation starts at the sender.

**1. The state of the job.** In Entra ID, the **Provisioning** page of the application shows the current cycle. In the Entra ID Wizard App of Control Hub, a job is **Active**, **NotRun** just after the first setup, or in **Quarantine** after repeated failures.

**Quarantine** means that most or all of the requests to the target fail. Entra ID then slows its cycles down, to one per day. A job that stays there for more than four weeks is disabled.

| Reason in Microsoft Graph | Meaning | Correction |
| --- | --- | --- |
| `EncounteredQuarantineException` | The credentials were refused | Enter a valid token, then **Test Connection** |
| `EncounteredEscrowProportionThreshold` | Too large a proportion of the operations failed | Read the provisioning logs and correct the data or the mapping |

After the correction, **Restart provisioning** launches a full initial cycle and takes the application out of quarantine.

> **Exam trap.** The token was obtained by an administrator who isn't a full administrator. It is valid, but it can't create users. A new token must come from a **full administrator**.

**2. The state of the user.** The provisioning logs answer for one name, and the wizard's **Provision on demand** tests one person immediately. Three results are possible:

| Result | Meaning |
| --- | --- |
| **Success** | The user was created or updated |
| **Skipped** | Entra ID chose to do nothing: out of the scope, filtered, required attribute missing, or nothing to change |
| **Failed** | Entra ID tried, and an error came back. The log gives the reason |

If the user has **no line at all**, check the assignment and the time of the last cycle.

<!-- section: scim-causes | objectives: 2.1.2 -->
## The causes that come back with SCIM

**Not assigned.** With the scope limited to assigned users and groups, the others are ignored without an error. A member of a group *nested* in an assigned group isn't assigned either: Entra ID reads only the direct members. Assign the nested group itself. In the wizard, **Sync children groups** takes the users of the child groups only, not those of the parent.

**Domain not verified.** If the organization enforces verified domains, a user whose address belongs to another domain isn't created. If only the users of a new domain fail, verify this domain in Control Hub.

**Duplicate accounts.** Here is a mapping seen from both sides:

```text
Entra ID   userPrincipalName   e.dubois@corp.example.com
           mail                emma.dubois@example.com
Webex      existing user       emma.dubois@example.com   Active
Mapping    userPrincipalName -> userName
```

Entra ID looks for `e.dubois@corp.example.com`, finds nobody and creates a second account. Emma's messages stay in the first one. Map `mail` to `userName`, and test with one user before the next cycle.

**A value that can't be erased.** You empty a job title in Entra ID, and Webex keeps the old one. Null values aren't sent: it is a known limit, not a broken mapping.

**User present, group empty.** In the wizard, users and groups have independent cycles, and groups are slower: wait.

**Manager missing on the contact card.** The manager must be synchronized too, and the employee must sign in after the change.

**User suddenly inactive.** Three actions in Entra ID give this result: the user was unassigned from the application, blocked from signing in, or deleted. Only in the last case does Webex rename the user. **Restoring** the account from the recycle bin within 30 days reactivates the user under the original name.

> **Exam trap.** The wizard's **Auto-sync** is off. No error appears, and nothing is synchronized. That isn't quarantine: nothing was tried.

<!-- section: method | objectives: 2.1.1, 2.1.2 -->
## A safe order for every case

1. Name the source, and count the users concerned.
2. Read the evidence at the source: Event Viewer and report, or job state and provisioning logs.
3. Correct **in the directory**, not in Webex.
4. Rehearse: dry run with the connector or the wizard, one user on demand with Entra ID.
5. Check the number of deactivations before you launch the real run.
6. After a change of mapping, base DN or filter in the connector, the run must be **full**.

<!-- section: key-points -->
## Key points

- Everybody: the link. A group: the scope. One user: the data.
- `Unable to connect to the remote server` points to the proxy. Test from the connector's server, and remember the account of the service.
- Hybrid connectors don't support TLS inspection.
- An empty required attribute: no user. Correct Active Directory, then synchronize.
- Address conflict: verify the domain, disable the synchronization, claim, dry run, enable.
- Threshold exceeded: look for a changed filter before you override anything.
- SCIM sends only assigned users, reads only direct group members, and never sends null values.
- Quarantine: the job fails. **Skipped**: a choice. **Failed**: an error with a reason.
- A UPN that differs from the Webex address creates duplicates.
