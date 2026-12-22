Topic 4.3 is Secure Firewall Threat Intelligence Director (TID), the Management Center feature that turns third-party threat intelligence into detections and blocks on Threat Defense devices. You need its vocabulary (source, indicator, observable, element, incident), the difference between Monitor and Block, the policies it depends on, and what happens when TID and Security Intelligence disagree. Exam items describe a feed and a result ("the indicator was downloaded but nothing is blocked") and ask for the missing setting.

<!-- section: tid-model | objectives: 4.3.1 -->
## What TID does and its vocabulary

Security Intelligence already accepts lists and feeds of addresses, URLs and domains. TID adds what a flat feed lacks: the structure of the intelligence, SHA-256 hashes, and incidents that link several sightings to one threat.

| Term | Meaning |
| --- | --- |
| **Source** | Where the intelligence comes from: a TAXII server, a URL or an uploaded file |
| **Indicator** | A description of a threat, made of one or more observables |
| **Observable** | One value to look for: **SHA-256**, **domain**, **URL**, **IPv4** or **IPv6** |
| **Element** | A managed device that receives observables and reports what it sees |
| **Observation** | An element saw an observable in traffic |
| **Incident** | The record TID creates when observations match an indicator |

A **simple indicator** has one observable. A **complex indicator** has two or more, combined by a pattern (for example a domain AND a file hash).

The flow is: the source is ingested, its indicators and observables are stored on the Management Center, observables are **published** to the elements, the elements detect them in traffic and report observations, and TID creates or updates incidents.

> **Exam trap.** The elements are the firewalls, not items of the feed. And the match is made on the observable by the device; the indicator and the incident exist only on the Management Center.

<!-- section: sources | objectives: 4.3.1 -->
## Sources: delivery, format and limits

| | TAXII | URL | Upload |
| --- | --- | --- | --- |
| Content | STIX | STIX or flat file | STIX or flat file |
| Updates | Scheduled | Scheduled | Manual |
| Use | Sharing community or commercial provider | File published on a web server | One-time list, for example from a partner |

- **STIX** (Structured Threat Information Expression) describes the threat and can contain complex indicators. The guide lists versions 1.0, 1.1, 1.1.1 and 1.2. A file fetched by URL or uploaded is limited to 40 MB; use TAXII for more.
- **TAXII** (Trusted Automated Exchange of Intelligence Information) is the protocol that transports STIX; it is not a format.
- A **flat file** is ASCII text with **one observable per line and one observable type per file**, up to 500 MB. It gives simple indicators only. No CIDR blocks and no IPv6 prefix lengths: list single addresses. To block a whole network, use a Security Intelligence list.
- For URLs, the protocol, port and authentication data are removed by normalization, and only the first 1,000 characters are matched.

Settings of a source:

- **Action**: Monitor or Block, the starting value for its indicators. For TAXII and STIX sources, **Block is not available at source level**, because the source can contain complex indicators.
- **Update Every**: how often the source is fetched. **Pause Updates** stops the fetches only: what is already ingested stays published.
- **TTL** (days): indicators that no longer appear in later updates, and observables that nothing references, are removed after this time.
- **Publish**: sends the data to the elements as soon as it is ingested.

If a TAXII or URL source reports an error, check the server certificate first (expired or replaced). If a flat file fails, check that its content matches the type selected for the source.

> **Exam trap.** A flat file with addresses, domains and hashes mixed together is wrong: create one source per observable type, or ask the provider for STIX.

<!-- section: actions-inheritance | objectives: 4.3.1 -->
## Actions, inheritance and publishing

**Monitor** records the observation and lets other policies decide. **Block** drops the traffic (or the file). Both create incidents.

| Object | Monitor | Block |
| --- | --- | --- |
| Flat-file source | Yes | Yes |
| TAXII or STIX source | Yes | No |
| Simple indicator | Yes | Yes |
| Complex indicator | Yes | No |
| Any single observable | Yes | Yes |

So a complex indicator can never be blocked as a whole, but you can set **Block on one of its observables**: the device then blocks that observable each time it sees it, without waiting for the rest of the pattern.

Rules of inheritance, for both Action and Publish:

1. Indicators inherit from their source, observables from their indicators.
2. If an observable belongs to several indicators, it takes the **more secure** value: Block over Monitor, publish on over publish off.
3. Changing a parent changes its children. Changing a child **breaks the inheritance** for that setting: later changes of the parent no longer reach it, until you choose to inherit again.

Ways to stop acting on an observable are different, and the exam likes the difference:

| Need | Use |
| --- | --- |
| Stop TID on all devices for now | Pause TID in its settings: publishing stops and observables are purged from the elements; the data stays on the Management Center |
| Stop using one source, indicator or observable | Turn off its **Publish** setting: it is removed from the elements |
| Never act on a trusted value (your own web site in a bad feed) | Add the observable to the TID **Do-Not-Block List** |
| Stop downloading new data | **Pause Updates** on the source |

The Do-Not-Block List overrides every inherited or manual action. In a complex indicator, a listed observable is **ignored** and the others are still evaluated: for "domain A AND hash B", with A on the list, seeing B alone fully realizes the indicator. If you only stop publishing A, the pattern can never be completed and the incident stays partially realized.

Uploaded sources have no publish switch on the source itself: pause their indicators.

<!-- section: tid-requirements | objectives: 4.3.1 -->
## What must be configured for TID to work

**Platform.** The Management Center (physical or virtual) needs at least **15 GB of memory** and **REST API access** enabled. If TID appears disabled, check these two points first.

**Licences.** IPS for addresses, URLs and domains; Malware Defense for SHA-256.

**Policies**, for each device that must act as an element:

1. In the access control policy, the **Enable Threat Intelligence Director** setting is on (default).
2. The policy has at least one access control rule that inspects traffic: an **Allow** rule, not a Trust rule. Trusted and fastpathed traffic is not inspected, so its observables are not seen.
3. If the traffic is encrypted, associate a **decryption policy**, otherwise URLs and files inside TLS sessions are not visible.
4. For SHA-256, attach a **file policy** with a **Malware Cloud Lookup** or **Block Malware** rule: only these actions calculate the hash. To block, it must be **Block Malware**.
5. Logging, to get the events that match the observations. For addresses, URLs and domains: connection logging and Security Intelligence logging, including DNS policy logging (on by default, check that nobody turned it off). For hashes: log at end of connection with file events in the rule that uses the file policy.
6. Deploy.

**Time.** Observables are published to the elements through an internal feed, every 5 minutes by default, and large changes can take up to 15 minutes. "I set Block one minute ago and nothing happens" is a normal delay. Once the policies are deployed, changing sources, indicators and observables does not need another deployment.

**High availability.** TID configuration and data are **not synchronized** to the standby Management Center: back them up on the active peer.

| Symptom | Likely cause |
| --- | --- |
| No observation for hashes | No file policy with a malware action, or traffic not decrypted |
| Hash with Block, incident says Monitored | The file rule is Malware Cloud Lookup, which cannot block |
| No Security Intelligence event for domains | Security Intelligence logging turned off for the DNS policy |
| One threat, several incidents | The same indicator comes from several sources: stop publishing the duplicates |
| Nothing from one device | TID turned off in its access control policy, or changes not deployed |

> **Exam tip.** Two switches must agree for hashes: the observable action in TID and the action of the file rule. Block on the observable with Malware Cloud Lookup in the file policy only monitors.

<!-- section: priority-security-intelligence | objectives: 4.3.1 -->
## TID and the other policies: who wins

For addresses, URLs and domains, TID works at the Security Intelligence stage, before the access control rules. When both have an opinion, the order is:

1. Security Intelligence **Do Not Block**
2. TID **Block**
3. Security Intelligence **Block**
4. TID **Monitor**
5. Security Intelligence **Monitor**

| Security Intelligence says | TID says | Result |
| --- | --- | --- |
| Do Not Block | Block or Monitor | Not blocked at this stage; no TID incident |
| Block | Block | Blocked; the event shows a TID category |
| Block | Monitor | Blocked by Security Intelligence; for an IPv4 or IPv6 address, no TID incident |
| Monitor | Block | Blocked by TID, incident Blocked |
| Monitor | Monitor | TID incident Monitored; the access control rules decide the traffic |

Two consequences:

- An address on the global Do Not Block list of Security Intelligence is never blocked by TID **and creates no incident**. If an expected incident is missing, look there.
- TID Monitor is not a permission. The traffic continues to the access control rules, which can still block it.

For files, the match with TID happens before a file is sent for dynamic analysis. With a Block Malware rule, a TID Block on a hash that the cloud calls Clean or Unknown **blocks the file** (action TID Block); a TID Monitor on a hash that the cloud calls Malware does not save it, the file is still blocked. A hash on the custom detection list is reported as Custom Detection Block.

> **Exam trap.** The TID Do-Not-Block List and the Security Intelligence Do Not Block list are two different lists. The first only makes TID ignore the observable; the second comes first in the order above and prevents both TID and Security Intelligence from blocking.

<!-- section: incidents | objectives: 4.3.1 -->
## Reading incidents

TID opens an incident when the **first** observable of an indicator is seen.

- **Fully realized**: the pattern is complete. A simple indicator is fully realized by one observation. Later observations open a new incident.
- **Partially realized**: only some observables of a complex indicator have been seen. The observations can come from different connections at different times.

**Action taken** shows **Monitored**, **Blocked** or **Partially Blocked**. Partially Blocked means that the incident contains both monitored and blocked observations, as when only one observable of a complex indicator is set to Block. The incident status (New, Open, Rejected, Closed) is set by the analyst to follow the work; it does not change what the devices do.

To investigate, open the incident, read its indicator (why the value is considered bad, according to the source), then move to the matching connection, Security Intelligence, file or malware events for the hosts concerned. TID incidents are also sent to other tools through these events: for Cisco XDR, promotion of TID events needs an explicit rule (see the chapter on XDR and logging).

> **Exam tip.** Start a new feed with Monitor, watch the incidents for false positives, then move the source, indicator or observable to Block. For a STIX feed, the change is made on simple indicators or on observables, not on the source.

<!-- section: key-points -->
## Key points

- Source, indicator, observable: inheritance goes in this order. Elements are the managed devices.
- Observables: SHA-256, domain, URL, IPv4, IPv6. Flat file: one type per file, one value per line, no CIDR.
- TAXII transports STIX. TAXII and STIX sources and complex indicators cannot be set to Block; single observables can.
- Shared observables take the more secure setting. A manual change on a child breaks inheritance.
- TID needs 15 GB of memory, REST API access, the access control policy setting (on by default), an Allow rule, logging, and for hashes a file policy with a malware action.
- Order: Security Intelligence Do Not Block, TID Block, Security Intelligence Block, TID Monitor, Security Intelligence Monitor.
- Do-Not-Block List: the observable is ignored in patterns. Publish off: the observable is no longer detected, so patterns stay partial.
- Partially realized means the pattern is incomplete; Partially Blocked means mixed actions.
- TID data is not synchronized between Management Centers in high availability.
