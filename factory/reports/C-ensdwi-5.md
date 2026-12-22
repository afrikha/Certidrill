# C-ensdwi-5 report (COURSE, ENSDWI chapters 44, 45, 51, 52)

## Files written

- `content/ensdwi/course/chapters/44-application-aware-routing.en.md` (4.4.1)
- `content/ensdwi/course/chapters/45-direct-internet-access.en.md` (4.5.1)
- `content/ensdwi/course/chapters/51-service-insertion-cloud-security.en.md` (5.1.1, 5.3.1, 5.3.2)
- `content/ensdwi/course/chapters/52-security-features.en.md` (5.2.1 to 5.2.6)

Word counts (whole file / prose without code blocks): 44 = 2195 / 2070, 45 = about 1910 / 1725, 51 = 2158 / 2050, 52 = 2198 / 2063.

## Checks

- `npx tsx factory/check-cert.ts ensdwi 44-application-aware-routing 45-direct-internet-access 51-service-insertion-cloud-security 52-security-features`: referential OK, course problems (your chapters): 0.
- `npm run content:validate -- --cert ensdwi --course --chapters ...`: 0 problem(s) in the four chapters. The 12 problems reported for all chapters belong to other agents' chapters.

## Sources (www.cisco.com, fetched 2026-12-15)

- Cisco Catalyst SD-WAN Policies Configuration Guide, Release 26.x and Later: AAR chapters (SLA classes, AAR actions, BFD monitoring, enhanced AAR, EAAR verification), centralized policies (NAT fallback, redirect DNS), service insertion and service chaining chapters.
- Cisco Catalyst SD-WAN NAT Configuration Guide, Release 26.x and Later: NAT fundamentals and DIA, NAT DIA tracker, ICMP tracker, advertising NAT routes through OMP.
- Cisco Catalyst SD-WAN Security Configuration Guide, Release 26.x and Later: security overview, enterprise firewall, IPS, URL filtering, AMP, TLS proxy, TrustSec, Umbrella integration, SIG, security virtual image.
- Cisco Catalyst SD-WAN Qualified Command Reference: BFD, NAT, tracker, policy, zone-based firewall and TrustSec commands.
- Release notes 26.1.x; Catalyst SD-WAN Analytics guide (PPR); 17.x centralized policy page (PPR, NAT fallback); 17.x Secure Access integration page.

## Exhibits and the layout they follow

| Chapter | Exhibit | Source layout |
| --- | --- | --- |
| 44 | `Controller1# show running-config policy` with sla-class, app-route-policy, lists, apply-policy | AAR multicast and remote-color examples, Policies guide 26.x (names and values changed, indentation kept) |
| 44 | `show sdwan policy from-vsmart` | AAR verification example, Policies guide 26.x (verbatim) |
| 45 | NAT DIA route configuration | "Configuration example for NAT DIA route", NAT guide 26.x (verbatim, prompt Edge1) |
| 45 | `data-policy MULTIPLE-NAT-DIA-TRAFFIC` | NAT guide 26.x multiple NAT DIA example (verbatim) |
| 45 | endpoint-tracker configuration, `show endpoint-tracker interface`, `show endpoint-tracker tracker-group` | NAT DIA tracker pages, NAT guide 26.x (verbatim except prompt; guide's interface names kept and labelled as such) |
| 45 | OMP advertisement of the NAT route | Advertising NAT routes through OMP, NAT guide 26.x |
| 51 | `sdwan / service firewall vrf 10`, control-policy firewall-service | Service chaining configuration example, Policies guide 26.x (verbatim) |
| 51 | `ip sdwan route vrf 1 0.0.0.0/0 service sig` | SIG chapter, Security guide 26.x |
| 51 | `show sdwan secure-internet-gateway tunnels` | SIG chapter, Security guide 26.x (verbatim, Zscaler provider; no answer depends on the provider name) |
| 52 | zone security LAN / WAN, zone-pair | Zone-based firewall commands, command reference (verbatim) |
| 52 | `show sslproxy status` output | TLS proxy verification, Security guide 26.x (verbatim) |
| 52 | TrustSec subinterface with `cts manual` and `policy static sgt 2 trusted` | TrustSec chapter, Security guide 26.x (address changed from 77.27.9.2 to 10.27.9.2) |

## Doubts for the reviewer

1. **BFD hello interval range.** The AAR guide table says 1 to 65535 seconds. The command reference `hello-interval` says 100 to 310000 ms, default 1000 ms. The chapter gives only the default (1 second, 1000 ms).
2. **AAR poll-interval range.** It is garbled in the guide ("1 through 4,294,967 (232 – 1) milliseconds"). The chapter gives only the default (600,000 ms).
3. **`pfr-poll-interval` default.** "10 milliseconds" in the command reference versus 10 seconds in the guide. The chapter uses the guide's mode table (10 s for aggressive).
4. **SLA class loss range.** It is 0 to 100 in the GUI description and 1 to 100 in a table, so no range is given for loss.
5. **NAT fallback, two descriptions.**
   - 17.x feature history: "routing-based mechanism for all traffic sent to the DIA route to use an alternative route".
   - 26.x procedure: "fall back to DIA when tunnel connectivity is unavailable".
   - The chapter follows the 17.x feature description and avoids an exam trap on it.
6. **Service ID 3 (IDP).** The service-routes page reads IDP as "Identity Providers" in one place and as "intrusion detection and prevention" in another. The chapter keeps only "IDP".
7. **Service chaining page error.** It says "The Cisco SD-WAN Validator applies the policy in the outbound direction" where the context means the SD-WAN Controller. The chapter says Controller.
8. **Scale limits raised to 256 in the 26.1 notes.** The release notes raise the DNS local domain bypass list and the FQDN firewall patterns to 256, while the guides still say 64. Neither number is used in the chapters.
9. **Threat Grid name.** It is now marketed as Secure Malware Analytics; the 26.x security guide still says Threat Grid, so the chapter uses Threat Grid. Not re-verified on a product page.
10. **TLS proxy requirements.** The "8 vCPUs" requirement is stated as written in the guide, though it seems high for branch platforms.
11. **"DNS Security with Cisco Secure Access" (26.1.1).** It is known only from the release notes, with no configuration chapter read. The chapter mentions it in one sentence. Per the pipeline decision, Umbrella and Secure Access are both named and no statement depends on the choice.
12. **PPR.** "Up to six applications or application lists per fabric" is the embedded-license limit, from the Analytics guide.
13. **Word counts and the 2,200 limit.** Chapters 44 and 52 are close to 2,200 words when code blocks are counted.

## Not done

- No `.fr.md` files (EN-only brief).
- No question files.
- No change to course.yaml, objectives.yaml or blueprint.yaml.
