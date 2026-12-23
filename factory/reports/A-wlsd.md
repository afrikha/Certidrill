# A-wlsd — architect report (2026-12-23)

Cisco CCNP Wireless concentration exam, Designing Cisco Wireless Networks v1.2 (300-110 WLSD), code `wlsd`, English only.

## Files written

- `content/wlsd/objectives.yaml`: 4 domains, 19 groups, **38 objectives** (12 / 14 / 6 / 6), generated from the saved exam text by script. Group titles and unsplit objectives are verbatim (checked by script). Split: 1.7, 2.1, 3.1, 3.3 (seven of their nine objective texts are assembled from Cisco's words, so they are not verbatim strings).
- `content/wlsd/blueprint.yaml`: 90 min, 55–65 questions (hypothesis, said in the header), pass 80/100; mixes, readiness and progression values from `content/wlsi/blueprint.yaml`; `maxPerObjective: 4`; 10 new level titles (checked by script: none exists in another blueprint).
- `content/wlsd/course/course.yaml`: 5 modules, **31 chapters** (`00-getting-started` + 30: 8 / 10 / 7 / 5), `00` and `11` free, all draft, `references: []`. The header says which chapter owns each shared subject.
- `factory/plans/wlsd.json`: `professional`, `bankTotal: 683`; every objective in one chapter of its own domain, except 3.2.1 (33, 34) and 4.1.3 (43, 44).
- `factory/profiles/wlsd.md`: 497 words (`wc -w`).

## Checks

- `npx tsx factory/check-cert.ts wlsd`: `referential OK: wlsd v300-110 WLSD v1.2, 4 domains, 38 objectives`; 69 course problems, all expected (31 missing chapter files, 38 objectives covered by no section).
- `npm run -s content:validate -- --cert wlsd`: the same 69, nothing on the blueprint or the objectives.
- `isDocsUrl` accepts a sample URL on docs.hamina.com, www.ekahau.com, www.oscium.com, www.law.cornell.edu, documentation.meraki.com and www.cisco.com. Nothing refused.

## Decisions

- **maxPerObjective 4**: ceil(65 × w / n) + 1 = survey 3, infrastructure 3, mobility 4, availability 4.
- **Two chapters for one objective**: allowed by the format (WLCOR does it for 4.1.1, 5.2.1 and 6.3.1). 33 = the address and the path of the traffic, 34 = the length of the roam; 43 = N+1, 44 = anchors. The task generator must share the questions of 3.2.1 and 4.1.3 between the two chapters without repeating a decision.
- **Groupings that differ from the task's examples**, to stay at 31 chapters: client density with security (11); tools with the predictive survey (16); metrics with the post-deployment survey (18); mounting and grounding with cabling (22); all of 4.2 in one chapter (45).
- The survey module follows the order of the work (Layer 1, predictive, on site, validation), not the order of the topics.
- **Densest chapters**: 45 (about 50 questions), 37 (34), 18 (33), 42 (32). If 45 does not fit 2,200 words, move 4.2.3 to a chapter of its own (32 chapters; course.yaml and plan change). 210 is the lightest (9).

## Weights for the task generator

Relative weight per objective, 1.0 = the average of its domain; each domain sums to its number of objectives. Domain shares: 171 / 205 / 171 / 136. "Topic" = sum of its objectives, the form that `TOPIC_WEIGHTS` uses.

| Topic | Topic | Average | Per objective | Questions | Reason |
|---|---|---|---|---|---|
| 1.1 | 4.5 | 0.9 | .1 1.0, .2 0.8, .3 1.1, .4 0.8, .5 0.8 | 64 | .2 and .4 overlap (and 2.4); the antenna choice gives the sharpest options |
| 1.2 | 1.2 | 1.2 | one | 17 | Losses can be computed and interpreted |
| 1.3 | 1.1 | 1.1 | one | 16 | Whole topic, narrow |
| 1.4 | 1.3 | 1.3 | one | 19 | Survey access point, power, passive or active |
| 1.5 | 1.2 | 1.2 | one | 17 | Results to read, flaws to find |
| 1.6 | 1.1 | 1.1 | one | 16 | Input data and limits of a model |
| 1.7 | 1.6 | 0.8 | .1 0.5, .2 1.1 | 23 | Purpose of the tools only; metrics carry the topic |
| 2.1 | 3.0 | 1.0 | .1 1.1, .2 1.0, .3 0.9 | 44 | Power budgets are calculations; mounting is narrower |
| 2.2 | 1.2 | 1.2 | one | 18 | Whole topic, but names move: principles only |
| 2.3 | 3.1 | 1.03 | .1 1.2, .2 1.1, .3 0.8 | 45 | RX-SOP is one setting |
| 2.4 | 2.9 | 0.97 | .1 0.8, .2 1.1, .3 1.0 | 42 | Data has few values of its own; video is thinly documented |
| 2.5 | 1.6 | 1.6 | one | 23 | One objective, many decisions |
| 2.6 | 2.2 | 0.73 | .1 0.9, .2 0.7, .3 0.6 | 32 | Three narrow objectives |
| 3.1 | 1.7 | 0.85 | .1 0.9, .2 0.8 | 48 | Roles are partly WLCOR knowledge |
| 3.2 | 1.7 | 1.7 | one, two chapters | 48 | The richest topic of the exam |
| 3.3 | 1.4 | 0.7 | .1 0.7, .2 0.7 | 40 | Two paths, few facts each |
| 3.4 | 1.2 | 1.2 | one | 34 | Roaming domain and unit of load |
| 4.1 | 3.8 | 1.27 | .1 0.8, .2 1.4, .3 1.6 | 86 | LAG is short; .3 holds N+1 and anchors |
| 4.2 | 2.2 | 0.73 | .1 0.8, .2 1.1, .3 0.3 | 50 | EWC is end of sale on access points |

The mobility and availability load (20 to 48 questions per objective) is the highest: watch for repeated decisions there.

## Read on the documentation today (for the writers)

`www.cisco.com` pages were read with WebFetch, which returns extracts: check the wording before quoting. `BP`, `HD`, `RF`, `SURV`, `N1`, `CG/`, `SD/` as in R-cisco-35.

- **Site tags** (`BP`): seamless roaming with 802.11r and OKC works across site tags in **local mode**; not between FlexConnect site tags. Before 17.6.1 neighbour information was lost across tags, so 802.11k/v suffered; no longer true. Do not write "neighbours in different site tags" as a fault on 17.18: the remaining reasons are the load per process and Cisco's advice (one tag for a roaming domain).
- **Site tags in a large venue** (`HD`): same area, same tag; as many tags as the platform has WNCD processes.
- **Policy profiles** (`BP`): different profiles for one SSID = slow roam; from 17.3, `wireless client vlan-persistent` tolerates certain differences (VLAN, ACL). Different anchor points: no seamless roaming.
- **Mobility** (`CG/m_vewlc_mobility.html`): 24 members, 72 entries; controllers with the same WLAN profile may have different policy profile names and VLANs; NAT: the public address of the peer is entered; data DTLS different on the two sides disables the data path; no seamless roaming between controllers with FlexConnect local switching; set the mobility MAC address on an SSO pair. The extract does not say what is lost when group names differ: WLCOR chapter 55 says that 802.11r needs the same group name. Keep to that.
- **SSO** (`CG/m_vewlc_high_availability.html`, first part): same mode and same image; 80 ms, 60 Mb/s, MTU 1500 on the redundancy link; only clients in RUN; TCP sessions of the controller and statistics are not kept; a double fault can leave two active controllers. "Only Root APs support SSO. MAPs will disconnect and rejoin after SSO." (mesh chapter): a good question.
- **SSO against N+1** (`N1`, text extracted): SSO needs the same hardware and software and a Layer 2 link; N+1 accepts Layer 3 and different models or releases, but a different release makes the access points download an image, so the failover is longer. High-priority access points connect first, "even if they have to push out low priority APs". Missing tags on the backup = default tags.
- **N+1 licences** (`N1`): as many licences as access points in the network; no licence for the failover itself.
- **Fallback** (`N1`, `BP`): to the primary only, enabled by default.
- **Guest anchor** (note 226071): WLAN and policy profile match on both controllers except the VLAN; the client's VLAN and address come from the anchor; central switching on the foreign. The load-sharing section was beyond the part read.
- **RF and radio profile** (`CG/m_config_model.html`): the 17.18 guide has the section. The radio profile holds antenna count, beam selection and direction, and is linked to a slot under the RF tag. This settles the R-cisco-35 doubt on 2.3.b.
- **Mesh** (`CG/m_mesh_ewlc.html`): Ethernet ports of mesh access points off by default; bridging on every parent of the path; transparent mode off to filter VLANs. The loss of about half at each hop is Meraki guidance: name it.
- **WGB** (`CG/m_ewlc_wgb.html`): 20 clients, Aironet IE on the WLAN, no 802.1X for a wired client behind it when a power injector is used. With WPA2 Enterprise, the page asks for an uplink WLAN in FlexConnect local switching or fabric: reread before a question.
- **Surveys** (`SURV`): survey access point = the model to deploy; its power not above what the clients can send; a passive survey misses the uplink, rate changes and retransmissions. The page doesn't say in so many words that the spectrum survey comes first, nor that antenna and power must equal the final ones.
- **Full against empty** (`HD`): the source speaks of a venue and its audience. For stock in a warehouse, find a source or state it in the stem.
- **High density** (`HD`): coverage hole detection off, one mandatory rate, directional antennas, 20 MHz, limited TPC range, RX-SOP set with care. `BP` says that the default coverage hole settings suit most networks: name the kind of site.
- **Location** (Meraki location guide): three access points at −67 dBm and SNR 25, perimeter, 2.5–3.5 m high, many more access points than for voice.
- **Temperature** (Meraki outdoor guide): stay within the operating range of the model. It says nothing on an indoor access point outdoors: put the range of the model in the stem.
- **Tools** (Hamina heatmaps page): signal = loudest access point; secondary and tertiary coverage = second and third loudest; SNR; interference; utilization; downlink and uplink views. The access-point-on-a-stick page calls that survey an alternative to predictive design. Chanalyzer needs Wi-Spy hardware.

## Doubts (no question may depend on them)

- Those of R-cisco-35: values of §3.6, anchor priority numbers, keepalive range, exact failover times, PoE class, EU power values.
- "Same model" for SSO comes from `N1` (17.4) and R-cisco-35; the part of the 17.18 chapter read today only gives mode and image.
- Clients limited to 6 dB below the access point: the `RF` extract gives it without its context (I read it as the 6 GHz rule). Do not state it for every band.
- Wall losses in `RF`: the page doesn't say whether they are one way. "Doubling a wall loss" was left out of the profile.
- WLAN and policy profile names between controllers: the mobility chapter allows different policy profile names for roaming, the anchor note asks for the same ones for guest access. Say which case it is.
- Voice (`PH`), RX-SOP, AP priority, power, licence, AFC and EWC pages were not reread today: facts from R-cisco-35.

## Chapter to complete / correct

None in this course yet. For other courses: nothing found that contradicts WLCOR 55, WLCOR 61 or WLSI 12.

## Access and rules

- **Rule slip, once**: the WebFetch of the site survey guidelines (www.cisco.com) went out in the same message as a local `sed` command. Every other www.cisco.com fetch was alone. No `curl` on that site.
- WebFetch could not open `www.ekahau.com` ("unable to fetch"); not tried with another client. Ekahau facts come from R-cisco-35.
- The N+1 PDF came back unreadable; WebFetch had stored a copy outside the repository, and I extracted its text into the private scratch folder.
- Long pages read in part: SSO chapter (first 100,000 characters), end of the best practices guide, of the large venue guide, of the mesh chapter and of note 226071.
- No instruction addressed to an AI appeared in the extracts. No git command, no sub-agent, no page saved in the repository.
