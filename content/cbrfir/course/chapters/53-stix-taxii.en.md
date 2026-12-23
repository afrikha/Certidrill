Topic 5.5 asks you to interpret threat intelligence data in **STIX** and **TAXII** form, to determine known and unknown indicators of compromise and TTPs. The two standards do different jobs: STIX describes the intelligence, TAXII carries it. Items show a few lines of JSON or an HTTP request, then ask what the object says, whether it can still be used, or why the exchange fails. Versions here are STIX 2.1 and TAXII 2.1, both OASIS standards since June 2021.

<!-- section: object-families | objectives: 5.5.1 -->
## STIX: which object says what

| Family | Content | Examples |
| --- | --- | --- |
| Domain objects (SDO), 18 types | Intelligence created or used by analysts | `indicator`, `malware`, `attack-pattern`, `threat-actor`, `intrusion-set`, `campaign`, `infrastructure`, `tool`, `vulnerability`, `course-of-action`, `observed-data`, `report` |
| Cyber-observable objects (SCO) | Facts about a file, host or network, without who, when or why | `file`, `ipv4-addr`, `domain-name`, `url`, `process`, `windows-registry-key`, `network-traffic` |
| Relationship objects (SRO) | Links | `relationship`, `sighting` |
| Meta objects | Handling and extensions | `marking-definition`, `extension-definition`, `language-content` |

A `bundle` is only a container for transport. The objects in it are not related because they travel together: only relationships and references link them.

Where to look for the topic's words:

- **Known IOC**: an `indicator` that holds a detection pattern.
- **TTP**: `attack-pattern` for the technique, often with an external reference to MITRE ATT&CK, plus `malware`, `tool` and `infrastructure`.
- **Unknown**: observables seen in your environment that no indicator explains yet.

<!-- section: common-properties | objectives: 5.5.1 -->
## Properties to read first

| Property | Read it as |
| --- | --- |
| `type`, `id` | Kind of object; the id is `type--UUID` |
| `created`, `modified` | The same `id` with a later `modified` is a **new version**: use the latest |
| `created_by_ref` | The identity that made the claim; only this creator may publish new versions |
| `revoked` | `true`: withdrawn for good, stop using it |
| `confidence` | 0–100, the creator's confidence in the object. Absent means **not specified**, not zero |
| `object_marking_refs` | Sharing rules, such as TLP, for the whole object. `granular_markings` mark only the properties named in `selectors` |
| `external_references` | Report, CVE, ATT&CK technique |

If you disagree with somebody else's object, you don't modify it: you create your own object and can link it with `derived-from`, or publish an `opinion` or a `note`.

**TLP** is a set of sharing rules, not a severity level. FIRST TLP 2.0 defines RED (named recipients only), AMBER (your organization and its clients, on a need-to-know basis), AMBER+STRICT (your organization only), GREEN (your community, not public channels) and CLEAR (no limit). STIX 2.1 was published before TLP 2.0 and predefines four markings: white, green, amber and red. TLP:WHITE is the older name of TLP:CLEAR.

> **Exam trap.** "TLP:AMBER" doesn't mean "medium risk". It tells you who may receive the data, so it decides whether you can post the indicator to an ISAC or put it in a public ticket.

<!-- section: indicator | objectives: 5.5.1 -->
## Read an indicator in context

```json
{
  "type": "bundle",
  "id": "bundle--061b6a9b-a1d7-4667-a545-b31e86be804d",
  "objects": [
    {
      "type": "indicator",
      "spec_version": "2.1",
      "id": "indicator--13a6c774-1a7b-4e97-8db1-3c9dfbb98c56",
      "created_by_ref": "identity--5e48d999-e54e-4c03-ac2a-d851d17e3955",
      "created": "2026-12-01T09:00:00.000Z",
      "modified": "2026-12-10T14:30:00.000Z",
      "name": "TaskHelper command and control",
      "indicator_types": ["malicious-activity"],
      "pattern": "[domain-name:value = 'sync.example.net'] OR [ipv4-addr:value = '203.0.113.44']",
      "pattern_type": "stix",
      "valid_from": "2026-12-01T00:00:00Z",
      "valid_until": "2027-01-15T00:00:00Z",
      "confidence": 85,
      "object_marking_refs": ["marking-definition--f88d31f6-486f-44da-b317-01333bde0b82"]
    },
    {
      "type": "malware",
      "spec_version": "2.1",
      "id": "malware--42b8b364-6bdb-47f5-bff6-8f2165f37c77",
      "created": "2026-12-01T09:00:00.000Z",
      "modified": "2026-12-01T09:00:00.000Z",
      "name": "TaskHelper",
      "malware_types": ["remote-access-trojan"],
      "is_family": true
    },
    {
      "type": "relationship",
      "spec_version": "2.1",
      "id": "relationship--734c369d-2bae-44ce-a34a-f89a37b04c9a",
      "created": "2026-12-01T09:00:00.000Z",
      "modified": "2026-12-01T09:00:00.000Z",
      "relationship_type": "indicates",
      "source_ref": "indicator--13a6c774-1a7b-4e97-8db1-3c9dfbb98c56",
      "target_ref": "malware--42b8b364-6bdb-47f5-bff6-8f2165f37c77"
    }
  ]
}
```

Read it in this order:

1. **May I use it?** Not revoked, valid until 15 January 2027 (no `valid_until` would mean no fixed end), TLP:AMBER marking.
2. **What does it detect?** The `pattern`. `pattern_type` can also be `snort`, `yara` or another language: check that your tool reads it.
3. **What does a match mean?** The relationship: this indicator `indicates` the malware TaskHelper. Without it, you only have a value to search.
4. **How sure is the author?** 85 is in the High range (70–100) of the STIX None/Low/Med/High scale. It is the author's confidence, not a measure of your risk.

What a match does **not** prove: that the host is infected. The query may come from a security tool or from a user who followed a link and was blocked. Next: find the process that made the connection.

<!-- section: indicator-observed-sighting | objectives: 5.5.1 -->
## Indicator, Observed Data, Sighting

This is the most useful distinction of the topic:

| Object | Statement | Key properties |
| --- | --- | --- |
| `indicator` | "If you see this **pattern**, suspect that" | `pattern`, `pattern_type`, `valid_from` |
| `observed-data` | "This was **seen**", raw information with no judgment | `first_observed`, `last_observed`, `number_observed`, `object_refs` |
| `sighting` | "This indicator, malware or actor **was seen** here" | `sighting_of_ref`, `count`, `where_sighted_refs`, `observed_data_refs` |

```json
{
  "type": "sighting",
  "spec_version": "2.1",
  "id": "sighting--9b57f207-ab82-4d6c-82dd-706ec35f06bd",
  "created": "2026-12-15T16:00:00.000Z",
  "modified": "2026-12-15T16:00:00.000Z",
  "first_seen": "2026-12-14T08:52:31Z",
  "last_seen": "2026-12-15T13:21:02Z",
  "count": 3,
  "sighting_of_ref": "indicator--13a6c774-1a7b-4e97-8db1-3c9dfbb98c56",
  "observed_data_refs": ["observed-data--e15aad95-cf39-493a-a0e2-1c40f849c617"],
  "where_sighted_refs": ["identity--c0dd9a1c-f94d-4d7d-8da8-6415b001425e"]
}
```

The reporting organization saw the indicator three times. The raw connections are in the `observed-data` object, and `where_sighted_refs` names who saw it: remove or mark that reference if you must not reveal the victim. A `count` of **0** is valid and useful: "we looked and did not see it". Don't mix `count` with `number_observed`: one sighting can rest on thousands of observations.

> **Exam trap.** A list of IP addresses in an `observed-data` object is not a block list. It can contain a public DNS resolver or an update server. Only an `indicator`, or your own analysis, gives the reason to act.

<!-- section: relationships-ttp | objectives: 5.5.1 -->
## Relationships lead from IOC to TTP

A `relationship` has a direction: `source_ref`, then `relationship_type`, then `target_ref`.

| Source | Type | Target |
| --- | --- | --- |
| `indicator` | `indicates` | `malware`, `attack-pattern`, `campaign`, `intrusion-set`, `threat-actor`, `tool`, `infrastructure` |
| `indicator` | `based-on` | `observed-data` |
| `malware` | `communicates-with` | `ipv4-addr`, `ipv6-addr`, `domain-name`, `url` |
| `malware` | `drops`, `downloads` | `file`, `malware`, `tool` |
| `intrusion-set`, `campaign`, `malware` | `uses` | `attack-pattern`, `malware`, `tool` |
| `course-of-action` | `mitigates` | `attack-pattern`, `indicator`, `malware`, `vulnerability` and others |

From known to unknown: your log matches the domain; the `indicates` relationship gives the malware; its `uses` relationships, if the feed has them, give attack patterns such as Registry Run Keys / Startup Folder and Scheduled Task; you search your endpoints for those **behaviors**. A startup value with another name and another hash on a second host is an indicator that no feed contained. Record it as `observed-data`, then create your own `indicator`.

<!-- section: patterns | objectives: 5.5.1 -->
## Read a STIX pattern

| Element | Rule |
| --- | --- |
| `[ ... ]` | One observation expression |
| `AND`, `OR` **inside** the brackets | Conditions on the same observation |
| `AND`, `OR`, `FOLLOWEDBY` **between** brackets | Different observations; `FOLLOWEDBY` adds the order |
| `WITHIN 300 SECONDS`, `REPEATS 5 TIMES`, `START ... STOP ...` | Qualifiers: they apply to the expression just before, so use parentheses for a whole group |
| `=`, `!=`, `IN`, `LIKE`, `MATCHES` | Equal, different, in a list, `%` and `_` wildcards, regular expression |
| `ISSUBSET` | Address or range inside a CIDR block |

```text
[network-traffic:dst_ref.type = 'domain-name' AND
 network-traffic:dst_ref.value = 'sync.example.net'] REPEATS 5 TIMES WITHIN 1800 SECONDS

([file:hashes.'SHA-256' = '51c8...0be2'] FOLLOWEDBY
 [windows-registry-key:key LIKE '%CurrentVersion\\Run']) WITHIN 300 SECONDS

[ipv4-addr:value ISSUBSET '203.0.113.0/24']
```

(The hash is shortened for reading.) The first pattern describes **beaconing**: one connection does not match, five in 30 minutes do. The second needs the file first, then the registry key (or both at the same time), less than 300 seconds apart: exactly 300 is too late. The same events in the reverse order don't match. The third covers a whole /24, with a high risk of false positives: monitor before you block. In the second, `'SHA-256'` is in quotes because the name contains a hyphen.

> **Exam trap.** `[A] AND [B]` needs two **different** observations; `[A AND B]` needs both conditions in one. Moving a bracket changes the detection.

<!-- section: taxii | objectives: 5.5.1 -->
## TAXII 2.1: how the data travels

TAXII is an application protocol over **HTTPS**. It was designed for STIX but can carry other content. The path is always the same: discovery, API root, collection, objects.

| Request | Returns |
| --- | --- |
| `GET /taxii2/` | Server title and list of **API roots** |
| `GET {api-root}/collections/` | **Collections**, each with `can_read` and `can_write` |
| `GET {api-root}/collections/{id}/manifest/` | Metadata of the objects, without their content |
| `GET {api-root}/collections/{id}/objects/` | The STIX objects |
| `POST {api-root}/collections/{id}/objects/` | Adds objects: `202 Accepted` and a **status** resource |
| `GET {api-root}/status/{id}/` | Progress of an earlier POST: pending or complete, successes, failures |

```text
GET /api1/collections/91a7b528-80eb-42ed-a74d-c6fbd5a26116/objects/?added_after=2026-12-14T00:00:00Z&match[type]=indicator HTTP/1.1
Host: example.com
Accept: application/taxii+json;version=2.1

HTTP/1.1 200 OK
Content-Type: application/taxii+json;version=2.1
X-TAXII-Date-Added-First: 2026-12-14T02:10:00.000000Z
X-TAXII-Date-Added-Last: 2026-12-14T06:45:00.000000Z

{ "more": true, "next": "123456789", "objects": [ ... ] }
```

- `more: true` means the answer is **incomplete**: repeat the same request with `next=123456789`, or, if there is no `next`, with `added_after` set to the `X-TAXII-Date-Added-Last` value.
- `added_after` is the date when the **server** received the object. It has no link with `created`, `modified` or `valid_from`.
- By default the server returns only the latest version of each object. `match[version]=all` returns the others.
- The answer is a TAXII **envelope** (`more`, `next`, `objects`), not a STIX bundle.

A collection is request and response: the client asks. A **channel** is publish and subscribe, but TAXII 2.1 only reserves the word and does not specify it.

| Code | Meaning | Check |
| --- | --- | --- |
| 401 | Not authenticated (a collection may answer 404 instead) | Account, token |
| 403 | No access to this resource | Rights, `can_read`, `can_write` |
| 404 | Not found, **or** hidden because you have no access | Id, API root, then rights |
| 406 | `Accept` header not valid | Media type and version: often a STIX media type instead of `application/taxii+json;version=2.1` |
| 415 | `Content-Type` of a POST not supported | Same |
| 422 | The server can't process the objects | STIX version and content |

> **Exam trap.** `202 Accepted` doesn't mean the objects were stored. Read the status resource: `failure_count` can be above zero.

<!-- section: use-feed | objectives: 5.5.1 -->
## From feed to decision

| Data | Recommendation |
| --- | --- |
| Valid indicator, high confidence, linked to malware, match in your logs | Investigate the host now, block, send a sighting if the TLP allows it |
| Valid indicator, no match | Search the history from before the indicator was published, then monitor |
| `valid_until` in the past | Don't block; still useful to search logs from the valid period |
| `revoked: true` | Remove it from the blocking lists, review the alerts it raised |
| No relationship, no confidence, unknown creator | Monitor and enrich before any block |
| Attack pattern without IOC | Write or tune a behavior detection |
| Local observation without any match | Treat as unknown: analyze, then create an indicator |

Check what your platform accepts before you connect a feed. The threat intelligence director of Cisco Secure Firewall takes STIX **1.x** files (1.0, 1.1, 1.1.1, 1.2), an XML format, so a STIX 2.1 JSON file can't simply be uploaded to it.

<!-- section: key-points -->
## Key points

- STIX is the language, TAXII the transport over HTTPS; TAXII can carry other content.
- An `indicator` holds a pattern and a validity period; `observed-data` is raw fact; a `sighting` says that something known was seen.
- `indicates` links an indicator to malware, an attack pattern or an actor: it gives the match its meaning.
- Latest `modified` wins, `revoked` is final, no `confidence` means not specified, TLP limits sharing and not severity.
- Inside brackets: one observation. Between brackets: several. `FOLLOWEDBY` adds order, qualifiers add time and repetition.
- TAXII 2.1: discovery, API root, collection, objects. Channels are reserved, not specified.
- `more: true` means continue; `added_after` is server time; 202 means accepted, then check the status; 404 can hide a lack of rights.
- Use TTPs to hunt for what the feed doesn't list, then share your own indicator.
