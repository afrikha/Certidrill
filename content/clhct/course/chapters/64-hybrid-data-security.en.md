The Vesterhav Institute does medical research. Its board accepts messages in the cloud, on one condition: the keys must live in the institute's own data center. Webex has an answer, **Hybrid Data Security** (HDS). It also has a price: from that day, the institute is responsible for keys that nobody else can rebuild. Chapter 63 showed what moves: key management, indexing and compliance. This chapter deploys them, from the prerequisites to the bad days.

<!-- section: decision | objectives: 6.3.1 -->
## Decide with open eyes

HDS is a commitment, not a switch. Three facts must be known before the first virtual machine:

- **There is no way back.** You can't migrate from HDS to the cloud key service. If you stop HDS, users lose access to the content protected by your keys.
- **Cisco has no copy.** If you lose the configuration file or the key database, the keys are gone.
- **The content stays in the cloud.** HDS doesn't store messages at your site.

If the requirement is only "we want to supply and revoke the main key", a customer main key in the cloud (chapter 63) asks for no servers.

<!-- section: pieces | objectives: 6.3.1 -->
## The pieces to prepare

| Piece | Rules that decide |
| --- | --- |
| **Nodes**: virtual machines from a Cisco image | At least **two**, in the same data center. Three are recommended |
| **Database**: PostgreSQL or Microsoft SQL Server | A new, dedicated one, in the same data center as the nodes. The keys can't be migrated from one type to the other |
| **Certificate** for the deployment | From a trusted authority. **RSA** only, no SHA-1 signature, no wildcard. The same on **all** nodes |
| **Syslog server** | Receives the logs of the nodes |
| **Network** | **Outgoing** HTTPS and WebSocket on TCP 443. No port open from the Internet |
| **Workstation with containers** | Runs the *HDS Setup Tool*, for example with Docker |
| **Account** | Full administrator of the organization |

The certificate causes the most errors:

- Its **common name** (CN) identifies the whole deployment, for example `hds.example.com`. It doesn't need to be the name of a real machine, and the names of the nodes can be different.
- Webex reads the CN, **not** the alternative names.
- It is delivered as a PKCS #12 file, protected by a password, with the friendly name `kms-private-key`.
- After the registration, the certificate can be renewed, but its CN **can't change**.

The nodes keep nothing important on their own disk. The keys are in the shared database, and all nodes answer requests in turn. That is why a node can be lost without drama, and the database can't.

> **Exam trap.** The security team wants to open an incoming port on the firewall for HDS. It isn't necessary: the nodes open the connections to the cloud. Only *inside* the data center, clients need access to the nodes on TCP 443 and 22, for administrative purposes.

<!-- section: iso | objectives: 6.3.1 -->
## The configuration file, the most precious object

The Setup Tool runs on your workstation, in a browser at `http://127.0.0.1:8080` (the name `localhost` doesn't work). You give it the certificate, the address and credentials of the database, and the syslog server. It produces an **ISO file**.

This file contains the **main key**, which encrypts the content keys in the database. The consequences:

| You lose... | Result |
| --- | --- |
| One node | Nothing. The others continue. Build a new one with the **same** ISO |
| The database, without backup | The keys are lost, and the content can't be read |
| All the copies of the ISO | Same result: the database is there, but nobody can open it |
| The ISO to a thief | Its secrets are exposed. Rotate the main key and reset the service accounts |

So back up **both** the ISO and the database, in different protected places. You also need the latest ISO each time you change something: the tool starts from it.

The connection to the database has its own setting. By default, TLS is **preferred**: if the server doesn't offer it, the nodes can work without it. Choose a mode that **requires** TLS, and that checks the certificate, if the policy demands it. The strictest mode also compares the host name in the certificate with the database address that you entered: enter the name, not an IP address. For a syslog server with TLS, enter a `tcp://` address and upload its root certificate.

<!-- section: cluster | objectives: 6.3.1 -->
## Build the cluster, in order

1. Download the image from Control Hub.
2. Create the ISO with the Setup Tool, then **back it up**.
3. Create the first virtual machine from the image. Give it a **static** address, a name in **lowercase**, DNS and time servers.
4. Upload the ISO and **mount** it on the virtual machine. In the standard configuration, it stays mounted, also after a restart.
5. Configure the proxy, if there is one.
6. **Register** the node in Control Hub. This creates the cluster.
7. Repeat steps 3 to 6 for the other nodes, with the **same ISO**.
8. Start the trial.

Until step 8, an alarm says **Service not yet activated**. It isn't a fault: the nodes are ready, and nobody uses them.

Does your policy forbid a permanent ISO? With recent software, you can unmount it when **all** the nodes have taken the configuration, one node at a time. For each later change, mount the new ISO on all the nodes again.

**The proxy:**

| Proxy | What to do on the nodes |
| --- | --- |
| Transparent, without inspection | Nothing |
| Transparent, with TLS inspection | Install its root certificate on the nodes |
| Explicit, HTTP | Address, port, no authentication or **Basic** |
| Explicit, HTTPS | The same, plus the root certificate of the proxy. **Digest** authentication exists only here |

A proxy that inspects can also break the WebSocket connections. In this case, let the traffic to `wbx2.com` and `ciscospark.com` pass without inspection.

With an explicit proxy, the nodes may not be able to resolve Internet names by themselves. They then enter the mode **Blocked External DNS Resolution**. It is a normal mode: the proxy resolves the names, and the registration can continue.

> **Exam trap.** The second node was built with a *new* ISO, "to be clean". Cisco's guide asks for the same ISO on every node: it contains the main key of the shared database. One deployment, one ISO.

<!-- section: trial | objectives: 6.3.1 -->
## The trial: a small group, real keys

The trial gives the service to some users only. How you choose them depends on the source of the accounts:

- Without directory synchronization, add the users in Control Hub.
- With Active Directory, create the group **HdsTrialGroup**, put the pilot users in it, and **synchronize the group** before you start. Afterwards, manage it only in Active Directory.

Which key protects a space? The question is the same as in chapter 63: who **created** it? A space created by a pilot user has its keys on your nodes, for all its members, even those who aren't in the trial.

Test with two pilot users and one other user. A pilot user creates a space, invites the two others, and everybody writes. Then read the syslog:

```text
09:14:02  kms.data.method=create    kms.data.type=EPHEMERAL_KEY_COLLECTION
09:14:03  kms.data.method=create    kms.data.type=KEY_COLLECTION
09:14:03  kms.data.method=create    kms.data.type=RESOURCE_COLLECTION
09:14:21  kms.data.method=retrieve  kms.data.type=KEY
```

| Line | Meaning |
| --- | --- |
| `create`, `EPHEMERAL_KEY_COLLECTION` | A client opened a protected channel to your key service |
| `create`, `KEY_COLLECTION` | A new key was requested |
| `create`, `RESOURCE_COLLECTION` | A new space, with its list of authorized people |
| `retrieve`, `KEY` | A client asked for an existing key |

These four lines prove that your nodes work. Are there no lines after you added a pilot user? The client may still use its old channel to the cloud service, for some time. Ask the user to sign out and sign in again.

The log also shows **who** asked for a key:

| Identifier | Requester |
| --- | --- |
| A user alone | The user's own app |
| `o-agent` | A service of the organization, for example the extraction of a compliance officer |
| `c-agent` | A service of the Webex cloud, for example previews |
| `userAgent` | A service in the workflow of a user |

> **Exam trap.** The messages of the pilot user are displayed correctly, so the test is declared successful. It proves nothing: the cloud service may have given the keys. Only the **syslog** shows who answered.

<!-- section: production | objectives: 6.3.1 -->
## From trial to production

The trial ends in one of two ways.

| Decision | Effect |
| --- | --- |
| **Move to production** | All the users of the organization use your nodes. You can't return to a trial |
| **End the trial** without production | Content protected by your keys can't be read any more, by the pilot users or in the spaces that they created |

For one person, there is a softer way during the trial: **remove the user** from it. The client then uses the cloud key service, which can still ask your nodes for the old keys. This works as long as your nodes live.

So choose pilot users who accept this risk, and never start a trial "just to see" with the board of directors.

After the move to production, the users change over when their client renews its channel. As in the trial, signing out and in makes it immediate.

> **Exam trap.** After production starts, a problem appears, and someone proposes to "go back to the trial and correct it". This isn't an ordinary option. Correct the cluster in production: change a setting, add a node, replace the ISO.

<!-- section: maintenance | objectives: 6.3.1 -->
## Maintain without interruption

The cluster updates itself: the cloud upgrades one node at a time, on the schedule of the cluster.

Changes to the **configuration** are your work: database credentials, certificate, syslog. The method never changes:

1. Open the latest ISO in the Setup Tool, change the value, create the new ISO, and back it up.
2. On **one** node: power off, attach the new ISO, power on, and check.
3. Continue with the next node.

If there is only one node, build a second one first.

**The service account passwords.** The nodes use accounts to speak to the cloud, and their passwords expire. Two resets exist:

| Reset | Old passwords | When |
| --- | --- | --- |
| **Soft** | Continue to work for some days | Planned: time to replace the ISO node by node |
| **Hard** | Stop **at once** | Passwords already expired, or exposed |

**The main key** can be rotated too:

1. Back up the database and the current ISO.
2. Import the latest ISO in the Setup Tool and rotate the key.
3. Download the new ISO and back it up at once.
4. Replace the ISO on the active nodes, one at a time.
5. Check in the logs that the rotation is complete.

The earlier ISO files can't be used any more with this deployment.

**Cloud agents.** The setting `cloudAgentUpdateEnabled: 'false'` in the ISO stops the cloud services that ask for keys. The price: no file previews, no transcripts, no recordings after a meeting, no automatic malware scanning.

**Another hypervisor.** The machines aren't converted. Back up first, then replace the nodes one by one: a new machine from the image, the **current** ISO, then the registration. If it takes the address and the name of the old node, power off and deregister the old one before.

**Removing a node.** Power it off, remove its registration in Control Hub, then delete the virtual machine. A forgotten machine that still has the ISO mounted keeps access to your security data.

<!-- section: failures | objectives: 6.3.1 -->
## When something breaks

If all the nodes are unreachable, not everybody sees it. Users with keys in their cache continue to read. These symptoms come first:

- new spaces can't be created;
- new members can't decrypt messages or titles;
- a user on a new computer can't decrypt anything either.

So don't wait for calls: watch the alerts in Control Hub.

| Alert or message | First check |
| --- | --- |
| Local database access failure | The database, the network, then the credentials in the ISO |
| Cloud service access failure | Outgoing access: firewall, proxy, DNS |
| Failed to authenticate to cloud services | Expired service account passwords: hard reset |
| Configured domain doesn't match the server certificate | The CN of the new certificate is different from the first one |
| Directory `/media/configdrive/hds` doesn't exist | The ISO isn't mounted, often after a restart |

**A second data center** covers a disaster. It isn't a half of the cluster. It contains prepared nodes and a synchronized copy of the database, but it doesn't answer requests: its ISO contains `passiveMode: 'true'`. The change is **manual**. You make the copy of the database active, and you give all the standby nodes an ISO without the passive mode (or with `passiveMode: 'false'`). The active nodes and the active database must always be in the **same** data center. When the first site is active again, put the second one back into passive mode.

After every change of the main ISO, make the passive one again from it. The alert **ISO is outdated or incompatible** on the standby nodes asks for this. A standby site with last year's main key can't save you.

<!-- section: key-points -->
## Key points

- HDS puts the keys, the indexing and the compliance services at your site. Messages stay in the cloud.
- No return to the cloud key service. Losing the ISO **or** the database means losing the keys.
- Two nodes at least, one database, one certificate, one ISO for all.
- Outgoing connections only. The CN of the certificate never changes.
- Pilot users of Active Directory: **HdsTrialGroup**, synchronized before the trial.
- The creator of a space decides which keys protect it. The syslog proves it.
- Production has no return to the trial. Ending the trial without it makes content unreadable.
- Change one node at a time. Soft reset: planned. Hard reset: expired or exposed.
- New members and new clients reveal an outage first. The standby site is passive until you activate it.
