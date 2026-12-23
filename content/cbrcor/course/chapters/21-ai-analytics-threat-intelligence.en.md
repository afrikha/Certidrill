Three topics share one idea: machines sort large volumes, analysts decide. Topic 2.1 asks for the AI-powered analytic technique that answers a given question. Topic 2.11 covers the Threat Intelligence Platform (TIP) and the automation of intelligence. Topic 2.12 applies AI-driven intelligence with tools. In this exam, AI means analytics and machine learning. Items give a need, the data available and a constraint, then ask what to recommend.

<!-- section: choose-technique | objectives: 2.1.1 -->
## Start from the question, then choose the technique

Two facts decide most items: **what form the answer takes** (a category, a number, a group, an outlier) and **whether you have labeled examples**.

| Need or question | Technique | Labels needed? |
| --- | --- | --- |
| Is this message phishing or legitimate? Thousands of confirmed examples exist | Classification (logistic regression, random forest) | Yes: supervised |
| Which of these 40,000 alerts look alike? | Clustering (K-means, DBSCAN) | No: unsupervised |
| Is this value unusual for this user at this hour? | Anomaly detection on a baseline (density function, local outlier factor) | No |
| How much log volume next month? Is today's traffic above the forecast? | Time series forecasting | No, but a regular history |
| Which number is expected, given several factors? | Regression | Yes: past values |
| What do these free-text reports or command lines have in common? | Text feature extraction (such as TF-IDF), then clustering or classification | Depends on the second step |
| Too many correlated fields to compare | Dimensionality reduction (PCA) before another method | No |

Details that separate two close answers:

- **K-means or DBSCAN?** K-means needs the number of groups in advance. DBSCAN works from local density and finds a variable number of groups, which suits an exploration.
- **Classification or anomaly detection?** A classifier recognizes what resembles its training examples. For an attack nobody has labeled, choose a baseline and look for deviations.
- **A rule is often enough.** "Alert when a disabled account signs in" needs no model. Machine learning is justified when the threshold depends on context, or when the pattern can't be written down.

> **Exam trap.** An anomaly is not a threat. It means "rare compared with the learned period". A yearly backup is an anomaly; a slow theft that was already running during training is not.

<!-- section: evaluate-model | objectives: 2.1.1 -->
## Judge the result before you trust it

**Accuracy misleads when attacks are rare.** Take 1,000,000 events, 100 of them malicious. A model finds 95 of the 100 and wrongly flags 1% of the benign events:

| | Flagged | Not flagged |
| --- | --- | --- |
| Malicious (100) | 95 | 5 |
| Benign (999,900) | 9,999 | 989,901 |

Recall is 95%, accuracy about 99%, and yet precision is 95 / 10,094, below 1%: more than 99 alerts out of 100 are false. The recommendation is to raise the threshold, add context (asset, user, a second signal) or use the score for ranking only. Sending each result to automatic blocking would be wrong.

| Symptom | Probable cause | Action |
| --- | --- | --- |
| Excellent in the lab, poor in production | Training data differs from yours, or test data was seen in training | Evaluate on separate, recent, local data; split training and test by date |
| Results get worse month after month | **Drift**: users, applications or attacks changed | Monitor precision and recall; retrain on recent labeled data when they fall or after a major change, not on a fixed schedule alone |
| Known attack traffic is considered normal | The baseline was learned during a compromise | Clean the training period, then retrain |
| Alerts explode after a merger | New population compared with an old baseline | New baseline, separate groups |
| A slow, regular growth never raises an alert | The profile adapts constantly and learns it as normal | Compare with a fixed, clean profile, regenerated from time to time |

Fewer false positives usually cost more false negatives. The stem gives the preference: a hospital that must not block a care application accepts more manual review. Compare the expected number of alerts with what the team can handle.

<!-- section: read-anomaly | objectives: 2.1.1 -->
## Read the output of a detection model

A Splunk AI Toolkit search learns the usual bytes sent per five minutes, for each hour of the day. The `DensityFunction` algorithm marks outliers with 1; its default threshold of 0.01 treats the least likely 1% as outliers.

```text
index=netfw sourcetype=cisco:asa
| eval src_dest_pair=src."|".dest
| bin _time span=5m
| stats sum(bytes_in) as bytes_in sum(bytes_out) as bytes_out by _time src_dest_pair
| eval HourOfDay=strftime(_time,"%H")
| apply bytes_in_outlier_detection_model
| apply bytes_out_outlier_detection_model

_time              src_dest_pair             bytes_in  bytes_out  HourOfDay  outlier_bytes_in  outlier_bytes_out
2026-12-08 03:15   10.20.4.31|203.0.113.80   18220     734003200  03         0                 1
2026-12-08 03:15   10.20.7.12|198.51.100.9   40960     51200      03         0                 0
```

- **Proves:** the first pair sent about 700 MB in five minutes, which is rare for 03:00 in the learned period.
- **Does not prove:** exfiltration. The model knows bytes and hours, not the owner, the content or the destination's role.
- **Next:** identify the host and its owner, check whether a scheduled transfer or a new backup explains it, look up the destination, then look for a related signal such as an unusual login or an archive created just before.

If this search returns hundreds of rows each night, lower the threshold or group the data by server role. Splunk recommends at least 50 data points for each fitted distribution, so too many small groups give weak models.

<!-- section: tip-role | objectives: 2.11.1 -->
## What a Threat Intelligence Platform does

A TIP is the place where intelligence is collected, cleaned, enriched, scored, stored and distributed. NIST SP 800-150 calls threat intelligence information that has been **aggregated, transformed, analyzed, interpreted or enriched** to give context for decisions. A raw list of addresses is only data.

| Stage | What the platform automates |
| --- | --- |
| Collect | Feeds, advisories, sharing communities, internal incidents and sandbox results |
| Normalize and deduplicate | One format; five sources reporting the same domain become one record with five sources. Feeds that repeat the same original report count as **one** source |
| Enrich | Registration, hosting, related files, actors, techniques, internal sightings |
| Score and prioritize | Source trust, confidence, severity, relevance to your sector and assets |
| Distribute | SIEM watchlists, firewall and DNS policies, endpoint tools, partners |
| Expire and learn | Removal at the end of validity, correction after analyst feedback |

| Tool | Its question |
| --- | --- |
| TIP | What do we know about this indicator, and how much do we trust it? |
| SIEM | Did it appear in our events? |
| SOAR | Which actions follow, in which order, with whose approval? |

SP 800-150 describes good indicators as **timely, relevant, accurate, specific and actionable**. A feed about point-of-sale malware can be accurate and still useless for a company with no shops.

STIX 2.1 describes the content, with objects such as Indicator (a pattern to detect), Sighting (something was seen), Relationship (a link between two objects) and Course of Action (an action to prevent or respond). TAXII 2.1 transports it over HTTPS. In TAXII 2.1, clients request objects from **collections**; channels, for push delivery, are reserved for a later definition.

<!-- section: scoring-expiry | objectives: 2.11.1 -->
## Confidence, expiry and sharing limits

```json
{
  "type": "indicator",
  "spec_version": "2.1",
  "id": "indicator--3f1d8a52-6c0b-4e7f-9a21-5b7c4d2e8f10",
  "created": "2026-12-10T08:00:00.000Z",
  "modified": "2026-12-10T08:00:00.000Z",
  "name": "Command and control domain",
  "indicator_types": ["malicious-activity"],
  "confidence": 45,
  "pattern": "[domain-name:value = 'cdn-update.example.net']",
  "pattern_type": "stix",
  "valid_from": "2026-12-10T08:00:00Z",
  "valid_until": "2027-01-09T08:00:00Z"
}
```

`confidence` (0 to 100) is the confidence of the **creator** in the data, not the severity. If the property is missing, confidence is unspecified, not zero. If `valid_until` is missing, the indicator has no end date, so the platform needs its own expiry rule. `revoked` set to `true` is permanent: the creator no longer considers the object valid, so the platform should also remove it from the tools that received it.

Sources use different scales, so a platform converts them. In Splunk's threat intelligence management, the source's original score is the *passthru* score, the converted one is the *normalized* score, and the aggregate is the *priority* score. Source weights change the influence of each source, and safelists remove items that must never be used.

| Indicator | Lifetime | Reason |
| --- | --- | --- |
| File hash | Long | It always names the same file, but a small change to the file gives a new hash |
| IP address | Short | Cloud and hosting addresses are reassigned |
| Domain | Medium | Can be abandoned, taken down or bought again |
| Behavior (technique) | Long | Harder for an attacker to change |

Sharing follows TLP 2.0: `TLP:RED` for the named recipients only, `TLP:AMBER` for the organization and its clients on a need-to-know basis, `TLP:AMBER+STRICT` for the organization only, `TLP:GREEN` for the community, `TLP:CLEAR` without limit. An automatic export must read the label **before** it sends anything.

> **Exam trap.** Sending a `TLP:AMBER` indicator to a public analysis site or a sector mailing list breaks the marking, even with good intentions. Ask the source first.

<!-- section: automate-actions | objectives: 2.11.1 -->
## Decide which action to automate

| Situation | Recommended automation |
| --- | --- |
| High confidence, several sources, no internal business use | Block automatically, with an expiry date and a log |
| Medium confidence or a single source | Alert and enrich; an analyst decides on blocking |
| Low confidence or old | Keep for hunting and context; no alert |
| Address of a shared hosting or content delivery service | Never block on the address alone; use the domain, URL or behavior |
| On the safelist (own addresses, public resolvers, key suppliers) | Exclude, and report the bad entry to the source |

SP 800-150 links the choice to trust in the source and to tolerance for disruption: some organizations accept an occasional wrong block, others only monitor.

A new indicator also needs a look **backwards**. Matching only future events misses a host that contacted the domain last week, so run a search over retained logs when a high-confidence indicator arrives. A match in your own SIEM shows presence, not malice: it raises the priority of a review, not the confidence.

> **Exam tip.** Many matches and few incidents: do not buy another feed. Measure each source by its confirmed detections and false positives, then lower its weight or remove it.

<!-- section: ai-driven-ti | objectives: 2.12.1 -->
## Apply AI-driven threat intelligence

| Task | What the model does | What the analyst checks |
| --- | --- | --- |
| Read reports | Extracts indicators, actors and techniques from text | Context: the report may list a legitimate site used as an example. The extraction score says that the value was read correctly, not that it is malicious |
| Group activity | Clusters samples, domains or events by common features | A shared host or tool does not prove the same actor |
| Predict new infrastructure | Scores domains by name, age and hosting | New is not malicious: a campaign site is new too |
| Rank | Orders indicators by relevance and internal sightings | Whether critical assets are concerned |
| Match behavior | Compares sequences of events with known techniques | Whether an approved change explains **every** event, destination included; a port number alone doesn't prove a protocol |

Algorithmically generated domains show the value and the limit. Cisco Talos describes the statistical properties used by its models: character distribution, entropy and n-gram frequency. No list could contain names that are created each day, but a model can score them.

```text
DNS queries, host WS-0418, 2026-12-09, analyst worksheet
time      query                        answer      model score  TIP result
10:02:11  xk7qvz2mwp9trd.example.net   NXDOMAIN    0.97         no record
10:02:12  b9wjq4hzt6ymcv.example.net   NXDOMAIN    0.96         no record
10:02:14  r3vkz8xqpn5wtl.example.net   192.0.2.55  0.97         no record
10:05:40  img-7f3a9c.cdn.example.org   192.0.2.9   0.81         clean, 3 sources
```

- **Proves:** the host asks for random-looking names, two do not exist and the third resolves.
- **Does not prove:** an infection. "No record" in the platform means **unknown**, not clean.
- **Next:** find the process that makes the queries, review traffic to `192.0.2.55`, search for the same pattern on other hosts, and isolate the workstation if the process is confirmed as malicious. Then add the confirmed domain to the platform with a confidence and an expiry date.
- The last line is a likely false positive: a content delivery name looks random but has a good reputation. Use it to tune the model.

Talos describes the same division of work for its threat hunting: the AI engine runs hypotheses at scale and surfaces candidates; analysts validate them with other sources and knowledge of the environment.

> **Exam trap.** Attribution or blocking on a model score alone is a weak answer. Prefer the option that combines the score with a second source and an analyst's confirmation, unless the stem gives high confidence and low business impact.

<!-- section: key-points -->
## Key points

- Category with labels: classification. Groups without labels: clustering. Unusual for this entity: baseline and anomaly detection. Future value: forecasting.
- K-means needs the number of groups; DBSCAN finds it. Known fixed condition: write a rule.
- With rare attacks, look at precision and recall, not accuracy. Retrain when results fall. Watch for baselines learned during a compromise.
- TIP: collect, normalize, deduplicate, enrich, score, distribute, expire. SIEM matches, SOAR acts.
- Confidence is not severity; no `valid_until` means no end date. Respect TLP before any export.
- Block automatically only with high confidence, low impact and an expiry; use safelists; search past logs too.
- Unknown is not clean, anomalous is not malicious, and a shared host is not attribution.
