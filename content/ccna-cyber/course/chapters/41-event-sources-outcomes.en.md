Network intrusion analysis starts with two questions about every event: which technology produced it, and is it real. Each source sees a different layer of the traffic and writes its own fields, so recognizing the source tells you what the event can and cannot prove. Each alert then ends up classified as a true or false positive, a benign event, and, for what was missed, a false negative. CCNA Cybersecurity items show an event and ask for its source technology, or describe an alert and what the investigation found and ask for its classification and whether it had an impact.

<!-- section: mapping-events | objectives: 4.1.1, 4.1.2, 4.1.3, 4.1.4, 4.1.5, 4.1.6 -->
## Recognizing the source of an event

Identify the source by its distinctive fields:

| Source | Distinctive fields | Sees payload? | Typical question it answers |
| --- | --- | --- | --- |
| IDS/IPS | Signature ID and revision, message, classification, priority, action (alert, drop) | Yes, inspects content | Does this traffic match a known attack? |
| Firewall | Rule or access list name, permit or deny, connection built or torn down, interfaces, NAT translation | Headers and state | Was this connection allowed? |
| Network application control | Application name and category (not just port), risk, action | Yes, enough to identify the application | Which application is this, and is it allowed? |
| Proxy | User, full URL, HTTP method, status, category, reputation, bytes, user agent | Yes for HTTP; HTTPS only if decrypted | Who requested which web resource, and was it allowed? |
| Antivirus (endpoint) | Host, file path, detection name, file hash, action (quarantined, deleted) | Files on the host | Was a malicious file found, and was it removed? |
| NetFlow (transaction data) | 5-tuple, bytes, packets, start and end times, TCP flags | No | Who talked to whom, when, how much? |

> **Exam tip.** Look for the field only one source has: a signature ID means IDS/IPS; an ACL name and "Built" or "Deny" means firewall; an application name on traffic using a port it does not normally use means application control; a full URL with a user means proxy; a file path and quarantine action means antivirus; byte and packet counts with no content means NetFlow.

<!-- section: ids-ips-firewall | objectives: 4.1.1, 4.1.2 -->
## IDS/IPS and firewall events

An **IDS** (out of band, on a copy of the traffic) alerts; an **IPS** (inline) can also drop. Both compare traffic with signatures (and with anomaly or reputation rules):

```text
12/08-10:15:32.441201 [**] [1:1000231:4] SQL injection attempt in URI [**]
[Classification: Web Application Attack] [Priority: 1] {TCP} 203.0.113.14:51544 -> 10.10.5.20:80
```

`1:1000231:4` is generator, signature ID and revision; the message and classification name the attack; priority 1 is the highest. An IDS/IPS alert says the traffic **matched**, not that the attack succeeded: confirm on the target (web server log, host events).

A **firewall** logs connection decisions. Cisco Secure Firewall ASA syslog messages are recognizable by their `%ASA-severity-ID` prefix:

```text
%ASA-6-302013: Built outbound TCP connection 88412 for outside:198.51.100.23/443 (198.51.100.23/443) to inside:10.20.4.57/52114 (203.0.113.10/52114)
%ASA-4-106023: Deny tcp src outside:203.0.113.50/40122 dst inside:10.10.5.30/3389 by access-group "OUTSIDE_IN" [0x0, 0x0]
```

The first line shows an allowed connection and its NAT translation (inside 10.20.4.57 seen outside as 203.0.113.10); the second, an RDP attempt from the internet denied by an access list. A firewall log shows that a connection existed or was blocked, but nothing about its content.

> **Exam trap.** "Deny by access-group" is a firewall event, even when it shows an attack port. "Attack signature matched" with a signature ID is IDS/IPS. A traditional firewall decides on addresses, ports and state, not on payload content.

<!-- section: app-control-proxy | objectives: 4.1.3, 4.1.4 -->
## Network application control and proxy logs

**Network application control** identifies applications by inspecting traffic (deep packet inspection, application signatures) rather than trusting the port: Cisco Application Visibility and Control uses NBAR2 on routers, and next-generation firewalls such as Cisco Secure Firewall apply application detectors. Its events name the application:

```text
app_ctl  2026-12-08T11:02:44Z  src=10.30.8.14  dst=198.51.100.140:443  app=BitTorrent  category=P2P  risk=high  action=block
```

Port 443 suggests HTTPS, but the application is identified as peer-to-peer: only application control can make that distinction. Identification needs application data: Cisco's Secure Firewall guide notes that it takes about 3 to 5 packets, and the system lets those first packets pass and the connection be established before a rule on the application can apply.

A **proxy** (forward web proxy, secure web gateway) terminates users' web requests and logs them with the user identity and the full URL:

```text
1796727765.123  412 10.20.4.57 TCP_MISS/200 1048576 GET http://cdn-update.example.net/a/upd.bin mlopez DIRECT/198.51.100.23 application/octet-stream
```

Fields: time, duration, client, cache result and HTTP status, bytes, method, URL, user, upstream server, content type. A 1 MB binary downloaded by user mlopez from a suspicious domain is a proxy event. For HTTPS without decryption, the proxy logs the host name of the `CONNECT` request but not the path.

> **Exam tip.** Firewall logs give addresses, proxy logs give **users and URLs**. To answer "which user downloaded the file and from which exact URL", the proxy log is the source.

<!-- section: antivirus-netflow | objectives: 4.1.5, 4.1.6 -->
## Antivirus events and NetFlow transaction data

**Antivirus** and antimalware software runs on the endpoint and reports detections in files or memory:

```text
AV  host=LAPTOP-FIN-112  user=mlopez  file=C:\Users\mlopez\AppData\Roaming\upd\upd.exe
    sha256=e41765dc337a77c1c63dd737dcb8c625ea41dae05f8777d6ee3f49b1bd86277f
    detection=Trojan.GenericDownloader  action=quarantine_failed
```

Read the action: "quarantined" or "deleted" means the threat was handled; "quarantine failed", "detected only" or "allowed" means the file is still active and the host needs a response.

**NetFlow** (and IPFIX) exports **transaction data**: one record per flow, with metadata only.

```text
Start        Proto  Src IP:Port           Dst IP:Port          Packets  Bytes      Flags
11:40:02.120 TCP    10.20.4.57:52190      198.51.100.23:443     41210   512338400  .AP.SF
```

Half a gigabyte sent from a finance laptop to an external address in one flow suggests exfiltration; NetFlow shows the volume, the timing and the peers, but not what was sent. It is also the only source here that covers every flow, including internal east-west traffic, at low storage cost.

> **Exam trap.** NetFlow has no payload: it cannot show a file name, a URL or a signature match. If the question needs content, the answer is a packet capture, a proxy or an IDS/IPS, not NetFlow.

<!-- section: alert-outcomes | objectives: 4.2.1, 4.2.2, 4.2.3, 4.2.4 -->
## True and false positives and negatives

Two facts classify every outcome: did the system alert, and was the activity actually malicious?

| | Malicious activity | Legitimate activity |
| --- | --- | --- |
| Alert raised | **True positive**: correct detection; impact (an attack happened) | **False positive**: alert on activity that is not the attack the rule targets; no impact |
| No alert | **False negative**: attack missed; impact, undetected | **True negative**: nothing to report; no impact |

| Outcome | Impact | Analyst action |
| --- | --- | --- |
| True positive | Yes: a real attack, attempted or successful | Escalate, contain, investigate scope |
| False positive | No security impact; costs analyst time and causes alert fatigue | Document, tune the rule so it stops matching this traffic |
| False negative | Yes, and unseen: the most dangerous outcome | Found later by hunting, another source or the damage; improve detection |
| True negative | No | None; normal traffic correctly ignored |

Tuning is a trade-off: a stricter rule makes fewer false positives but risks more false negatives, and a broad rule catches more attacks but floods the SOC.

> **Exam trap.** On an **inline IPS**, a false positive drops legitimate traffic: no security impact, but an availability impact on the business. And a false negative is not in the alert queue by definition: the clue in a question is an attack discovered later, by another source, that no alert reported.

<!-- section: benign | objectives: 4.2.5 -->
## Benign events

A **benign** event is one where the detection worked, the activity really happened and matches what the rule looks for, but it is **authorized or harmless**, so it has no impact. It is a true positive in the technical sense, without a threat.

| Scenario | Classification |
| --- | --- |
| The SQL injection signature fires during the security team's scheduled vulnerability scan from the scanner's address | Benign: real SQL injection probes, authorized |
| The SQL injection signature fires on a search for "O'Brien OR Smith" typed by a customer | False positive: no injection took place |
| The SQL injection signature fires and the web log shows the database contents returned to an unknown address | True positive with impact |
| An injection succeeded through a URL encoding the signature did not decode, and no alert fired | False negative |

Terminology differs between sources: NIST SP 800-94 defines a false positive as benign activity incorrectly identified as malicious, yet says that alerts which accurately detect harmless activity are "not truly false positives". The exam's topics list benign as its own outcome, so decide from the stem's facts: did the rule detect what it targets? Benign events are documented and, if they recur, handled with a narrow exception (the scanner's source address during its maintenance window) rather than by disabling the rule.

> **Exam trap.** False positive and benign both end with "no impact", but for different reasons: a false positive means the rule fired on the **wrong** activity (fix the rule); benign means the rule fired on the **right** activity, which turned out to be allowed (document it, scope an exception).

<!-- section: key-points -->
## Key points

- IDS/IPS: signature ID, message, priority; matched, not necessarily successful. Firewall: rule or ACL, built, permitted or denied, NAT; no content.
- Application control names the application regardless of port; proxy logs name the user and the full URL; antivirus events give the host, file, hash and action taken.
- NetFlow is transaction metadata (5-tuple, bytes, packets, times, flags) for every flow, without payload.
- True positive and false negative are real attacks (impact); false positive and true negative have no security impact; false negatives are the most dangerous.
- Benign = correct detection of real but authorized or harmless activity: no impact, document it and scope an exception.
- Reducing false positives by tuning raises the risk of false negatives; an inline IPS false positive blocks legitimate traffic.
