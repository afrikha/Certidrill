# A-sncf — architect report (2026-12-22)

Cisco CCNP Security concentration exam, Securing Networks with Cisco Firewalls v1.2 (300-710 SNCF), code `sncf`, English only.

## Files written

- `content/sncf/objectives.yaml`: 4 domains, 23 groups, **43 objectives** (25 lettered sub-topics, 14 topics without sub-topics, 4 from the split of 2.2). Texts compared by script with `factory/sources/cisco/300-710-v1.2.txt`: verbatim, except the 2.2 split (said in the header). The final colon of 3.3 is kept.
- `content/sncf/blueprint.yaml`: compared by diff with `content/sise/blueprint.yaml`: only code, title, version, level titles, `maxPerObjective` and domains differ. `maxPerObjective: 3` (each of the four domains gives 3).
- `content/sncf/course/course.yaml` and `factory/plans/sncf.json`: **26 chapters** (`00-getting-started` + 25), `00` and `11-firewall-modes` free; every objective in exactly one chapter of its own domain (checked by script); `bankTotal: 683`.
- `factory/profiles/sncf.md` (504 words by `wc -w`, list and heading marks included).

## Checks

- `npx tsx factory/check-cert.ts sncf`: `referential OK: sncf v300-710 SNCF v1.2, 4 domains, 43 objectives`; 69 course problems, all expected (26 chapter files missing, 43 objectives covered by no section).
- `npm run -s content:validate -- --cert sncf`: the same 69 problems, nothing on blueprint, objectives, vendor or hosts.

## Access refused: the profile was NOT re-checked on Cisco pages

On 2026-12-22 `www.cisco.com` answered HTTP 403 "Access Denied" (Akamai error page, not our proxy) to all 32 guide chapters and tech notes requested. The requests were made with `curl` and a generic browser User-Agent (`Mozilla/5.0`), in one quick series; I do not know whether the refusal comes from that, from the rate or from the address. I did not retry with another tool or identity. R-cisco-15 could read these pages the same day.

Consequence: the profile's facts come from the task file, R-cisco-15 and the already reviewed SCOR chapters 21, 25 and 26. These trap items come from the task file only and must be verified by the writers before they become a question or a course statement: features centralized in a cluster and cluster control link MTU; what failover does not replicate; packets allowed before application identification; network analysis policy chosen before the access control rule; Cisco-recommended rules in Snort 3; TID elements and actions; QoS and NAT order details. **Writers need `www.cisco.com`: check access before launching the C- and Q- tasks.**

## Decisions and deviations

- **3.5 is not with 1.4.** The task suggests "virtual and cloud management with 3.5", but `lib/content/course.ts` refuses a section whose objective belongs to another domain than the chapter's module. So 16 = 1.4 (where managers and virtual firewalls run) and 35 = 3.5 (comparison of the three tools).
- **NAT, routing and QoS are one chapter (29); VPN and zero trust access are one chapter (210).** The task lists them separately, but each group is a single objective (2.5.2, 2.5.3) and every objective must be in exactly one chapter. These are the two chapters most at risk against the 2,200-word limit; ECMP and route tracking are in 13, VPN basics in SCOR 26. If they overflow, the choice is the orchestrator's: allow an objective in two chapters (the validator accepts it) or split 2.5.2 and 2.5.3 as was done for 2.2.
- **EVE is with network discovery and application detectors (26)**, system settings with objects (21), to stay within 22–26 chapters.
- **Id `210-…`**: tenth chapter of section 2; same pattern as `kcsa` (`210-client-security`).
- File policies are only placed in the packet flow in 22 and taught in 41; ISE remediations are named in 27 and taught in 43.
- `minutes`: 10 for `00-getting-started` (as in the other Cisco courses), 15–25 for the others.

## Doubts

- Question count 55–65 is a Certidrill hypothesis; languages differ between Cisco pages (English, or English and Japanese; never French); the specialist name differs on the Learning Network. All in the blueprint header.
- 4.6 and 4.8: the mapping to ISE ANC remediations and to SnortML/EVE is a reading (R-cisco-15), so the profile forbids testing the names.
- Secure Client (formerly AnyConnect) is not in R-cisco-15: the name comes from the SCOR and SISE profiles (checked 2026-12-15).
- Nothing was refused by `lib/vendors.ts`; `lib/` not edited.
