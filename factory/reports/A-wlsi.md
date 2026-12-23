# A-wlsi — architect report (2026-12-23)

Cisco CCNP Wireless concentration exam, Implementing Cisco Wireless Advanced Solutions v1.2 (300-120 WLSI), code `wlsi`, English only.

## Files written

- `content/wlsi/objectives.yaml`: 8 domains, 29 groups, **48 objectives** (6 / 3 / 5 / 7 / 9 / 7 / 8 / 3): 25 lettered sub-topics and 21 topics without sub-topics verbatim, generated from the saved exam text by script, plus the split of 4.1 (CMX, Cisco Spaces).
- `content/wlsi/blueprint.yaml`: 90 min, 55–65 questions (hypothesis, said in the header), pass 80/100; mixes, readiness and progression values from `content/dcit/blueprint.yaml`; `maxPerObjective: 4`; 10 new level titles, different from every Cisco blueprint present today, `wlcor` included.
- `content/wlsi/course/course.yaml`: 9 modules, **31 chapters** (`00-getting-started` + 30), `00` and `11` free, all draft, `references: []`. The header says which chapter owns each shared subject.
- `factory/plans/wlsi.json`: `professional`, `bankTotal: 683`; every objective in exactly one chapter of its own domain (checked by script).
- `factory/profiles/wlsi.md`: 481 words.

## Checks

- `npx tsx factory/check-cert.ts wlsi`: `referential OK: wlsi v300-120 WLSI v1.2, 8 domains, 48 objectives`; 79 course problems, all expected (31 missing chapter files, 48 objectives covered by no section).
- `npm run -s content:validate -- --cert wlsi`: the same 79, nothing on the blueprint or the objectives. `lib/vendors.ts` refuses nothing.

## Decisions

- **maxPerObjective 4**: ceil(65 × w / n) + 1 = flexconnect 3, qos 4, multicast 3, location 2, advlocation 2, clientsec 3, monitoring 3, hardening 4.
- **Groupings** made to stay at 31 chapters: site tag + efficient image upgrade (12); fault tolerance + split tunneling + OfficeExtend (13); all of 4.2 (42); Detect and Locate + Analytics + accuracy (51); presence + portals + guest access (52); connector + both kinds of high availability (53); LWA + controller certificates (63); ISE + Catalyst Center troubleshooting (75).
- **Densest chapters**: 13, 42, 51, 53, 65. If 13 does not fit 2,200 words, move 1.3.1 to its own chapter (course.yaml and plan change). 54 and 71 are the lightest.

## Weights for the task generator

Relative weight per objective, 1.0 = the average of its domain; each domain sums to its number of objectives. Average questions per objective at 683: flexconnect 17.1, qos 22.8, multicast 13.7, location 9.8, advlocation 7.6, clientsec 19.5, monitoring 12.8, hardening 22.8.

| Topic | Average | Per objective | Reason |
|---|---|---|---|
| 1.1 | 1.2 | one objective | A whole topic: two switching modes, two authentication modes, two AP states |
| 1.2 | 0.93 | 1.2.1 1.0; 1.2.2 1.1; 1.2.3 1.0; 1.2.4 0.6 | The image upgrade has few decisions; split tunneling and fault tolerance are two subjects |
| 1.3 | 1.1 | one objective | A whole topic, narrow |
| 2.1 | 1.2 | one objective | Mapping, trust, metal profiles and Auto QoS |
| 2.2 | 1.0 | one objective | Client policies, rate limits, AAA override |
| 2.3 | 0.8 | one objective | Narrower: one feature |
| 3.1 | 1.0 | one objective | Delivery modes, group, snooping, MGID |
| 3.2 | 0.7 | one objective | The only "Describe" topic |
| 3.3 | 1.0 | one objective | WLAN and VLAN settings |
| 3.4 | 1.2 | one objective | Many settings: modes, lists, filters, FlexConnect profile |
| 3.5 | 1.1 | one objective | Several places to configure, each one a possible cause |
| 4.1 | 1.55 | 4.1.1 1.5; 4.1.2 1.6 | Half of a numbered topic each, with real deployment steps |
| 4.2 | 0.78 | 4.2.1 0.8; 4.2.2 0.7; 4.2.3 0.8; 4.2.4 0.8; 4.2.5 0.8 | 4.2.a and 4.2.e overlap; tags are narrow |
| 5.1 | 0.74 | 5.1.1 0.8; 5.1.2 0.6; 5.1.3 0.5; 5.1.4 0.8; 5.1.5 1.0 | Presence has the thinnest documentation; the connector the richest |
| 5.2 | 1.2 | one objective | A whole topic, but close to 5.1.d |
| 5.3 | 1.3 | one objective | A whole troubleshooting topic |
| 5.4 | 1.3 | one objective | Two products, well documented |
| 5.5 | 1.5 | one objective | A whole topic, alone in its chapter |
| 6.1 | 1.1 | one objective | Two platforms |
| 6.2 | 0.83 | 6.2.1 1.1; 6.2.2 0.8; 6.2.3 0.8; 6.2.4 0.6 | CWA has the most separate causes; certificates are narrow |
| 6.3 | 1.3 | one objective | Three architectures in one objective |
| 6.4 | 1.3 | one objective | VLANs, QoS and ACLs across the architectures |
| 7.1 | 1.1 | one objective | A whole topic, but few decisions |
| 7.2 | 0.95 | 7.2.1 1.0; 7.2.2 0.9 | Two consoles, similar content |
| 7.3 | 0.75 | 7.3.1 0.9; 7.3.2 0.6 | The Catalyst Center side is only partly documented |
| 7.4 | 1.17 | 7.4.1 1.5; 7.4.2 1.0; 7.4.3 1.0 | The controller gives the richest evidence |
| 8.1 | 1.2 | one objective | RADIUS, TACACS+, GUI, CLI, fallback |
| 8.2 | 1.0 | one objective | Supplicant, EAP methods, switch port |
| 8.3 | 0.8 | one objective | Principles only: no 9800 chapter |

With these weights the biggest chapters are 13 and 42 (about 38 questions), 41 (30), 32 (29); the smallest are 54 (11) and 71 (14).

## Points for the writers (read on the documentation today)

All www.cisco.com pages were read with WebFetch, which returns extracts chosen by a tool: check a quote, a table or a command on the page before copying it. `CG/`, `SD/` and `CA/` as in R-cisco-29.

- **FlexConnect** (`CG/m-sniffer-cg.html`): in the split tunnel ACL, `permit` = switched locally, `deny` = switched centrally. In standalone mode, centrally switched clients are disassociated and locally switched ones stay; open and PSK WLANs still accept new clients; 802.1X needs a backup or local RADIUS server.
- **VLAN-based central switching** (FlexConnect branch guide): connected mode, VLAN returned by AAA: on the AP → local; missing on the AP, on the controller → central; missing on both → client excluded. Standalone and missing on the AP → VLAN of the policy profile. An ACL that is missing on the AP also excludes the client.
- **Fault tolerance** (same guide): local switching only; same WLAN, policy, join and flex profiles, RF and site tags on both controllers; same mobility domain.
- **Efficient image upgrade** (`CG/m_eff_image_upgrade_ewlc.html`): does not run with the default site tag; one primary AP per model and site tag; the others copy from it by TFTP, up to three at a time. The separate out-of-band download uses HTTPS on port 8443, and an `ip http access-class` list must permit the AP subnets or the AP falls back to CAPWAP: a good link between 12 and 83.
- **QoS** (`CG/m_wireless_qos_cg_vewlc1_from_17_3_1_onwards.html`): the extract gives the default ranges by eight (Table 4) and exceptions (Table 5): AF11–13 → UP 2, AF21–23 → 3, AF31 → 4, AF41 → 5, EF → 6, CS6 and CS7 → 7. RFC 8325 differs: AF1x → 0, AF4x → 4, CS5 → 5. **Reread both tables on their page before any mapping question** and show the table in the exhibit. The rate-limit support in FlexConnect local switching depends on the target: per SSID no, per client only with the default class alone (or through AAA override).
- **AVC** (`CG/m_avc_ewlc.html`): NBAR runs on the controller in local mode, on the AP in FlexConnect and fabric. No IPv6 classification in FlexConnect or fabric; multicast is not supported.
- **mDNS** (`CG/m_mdns_gateway.html`): bridging is the default; the gateway needs the global and the WLAN setting. Without an IN list nothing is learned, without an OUT list nothing is answered. An mDNS AP works in local and monitor modes only.
- **Media Stream** (`CG/m_ewlc_videostream.html`): global command, group with first and last address, band setting (network disabled first), WLAN setting (WLAN shut first). In FlexConnect the conversion is on the AP and there is no admission control (branch guide).
- **NMSP** (`CG/m_ewlc_nmsp.html`): TCP 16113, TLS; the controller is the server. Only active RFID tags.
- **CMX high availability** (CMX 11.1.1, `managing_cisco_cmx_system_settings.html`): same version, size and type; same subnet, or Layer 3 with less than 250 ms; VRRP; the virtual address is optional; manual failover only notifies. HA administration on port 4242.
- **Connector** (VIP page of R-cisco-29): the VIP pair needs one VLAN, IP protocol 112 and TCP 443 between the two; active-active needs the services provisioned again, and has no failover for Hyperlocation.
- **CWA** (note 213920): on the controller, permit = redirect, deny = no redirection (not a drop). In FlexConnect local switching the ACL goes in the flex profile with the central web authentication box, which **inverts** it on the AP. Name identical on ISE and on the controller. The note advises no VLAN change in the final accept. The BYOD note 222841 uses "permit" loosely for DNS and ISE: follow 213920.
- **Certificates** (note 213917): the virtual host name must match the name in the certificate; the HTTP service must be restarted; web administration and web authentication each choose a trustpoint.
- **Identity** (`CG/m_native_profile_ewlc.html`, `CG/m_dACL.html`): AAA wins over native profiling, which wins over the policy profile; native profiling is not supported with local authentication and local switching; dACLs only with local mode access points.
- **Rogues** (Catalyst Center rogue guide 3.3.x, overview topic): rogue on wire (needs switches managed by Catalyst Center), honeypot (your SSID), interferer (above −75 dBm), neighbor (−75 dBm or below). This "interferer" is a rogue access point, not an RF interferer of 7.3.
- **CleanAir** (`CG/m-clean-air.html`): air quality 100 is good, 0 is poor; a local or FlexConnect AP measures its own channel only; event-driven RRM is off by default.
- **Device access** (note 214490): `group <name> local` uses local accounts only if the server does not answer, a rejection is final; privilege 1–14 sees only the Monitor tab. A privilege 15 user with a restricted command set can still change the configuration in the GUI.
- **AP supplicant** (note 217848): EAP-FAST needs no certificate, PEAP and EAP-TLS need the LSC workflow; an AP that never joined gets its credentials on its console.

## Doubts (no question may depend on them)

- Multicast over unicast: the 17.18 chapter lists the 9800-L as supported in a table and "only" the smallest 9800-CL in its restrictions. The CW9800 models do not support it.
- NMSP: the same chapter says "disabled by default" and "enabled" by default.
- **Data rate of multicast frames**: Cisco pages do not agree (lowest mandatory rate, or one of the mandatory rates, set in the RF profile: note 222000). Teach "a mandatory rate, set in the RF profile, never acknowledged"; no question on lowest or highest.
- Multicast on a VLAN returned by AAA: supported from 17.12.2 and 17.14 (multicast chapter); the older FlexConnect guide says no.
- FlexConnect scale: 100 or 300 access points; always with the mode, or left out.
- Active-active connector: the page gives three to four minutes for FastLocate to recover; leave the figure out of questions.
- Location accuracy: the Spaces page on the accuracy test gives no figure in metres and no number of access points. Placement on the perimeter and in the corners was only seen in search results on older Cisco guides (not opened), so it is not in the profile traps: chapter 51 must open a page first.
- Interferers on a Catalyst Center map (7.3.b): seen only in a search result for the 2.3.7 guide; open a 3.3.x page before writing chapter 73.
- 8.3: the pages read give no 9800-specific CoPP command. `ip http access-class` and `access-class` on the VTY lines are the usable commands; check them in the 9800 command reference.
- "Containment and the law": the best practices guide says "There are legal implications for containing rogue APs."; keep to that, name no law.
- The exam page still contradicts the other sources on duration and price (R-cisco-29); not reread. Question count is a hypothesis.
- TACACS+ against RADIUS authorization and the ISE side of guest, BYOD and profiling rest on SISE and R-cisco-29; not reread.

## Access and rules

- **Rule slips, twice**: one www.cisco.com fetch (FlexConnect branch guide, first part) went in the same message as a local shell command, and two www.cisco.com fetches (last part of the best practices guide, and the multicast chapter) went in one message. Every other www.cisco.com fetch was alone. No `curl` on that site.
- No page refused access, and none addressed an instruction to an AI in the extracts read. No page was saved. No git command, no sub-agent.
