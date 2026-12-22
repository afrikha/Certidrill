# A-enauto — architect report (2026-12-22)

Cisco CCNP Automation / CCNP Enterprise concentration exam, Automating and Programming Cisco Enterprise Solutions v2.0 (300-435 ENAUTO), code `enauto`, English only.

## Files written

- `content/enauto/objectives.yaml`: 5 domains (`foundation`, `device`, `controller`, `operations`, `ai`), 28 groups, **28 objectives** (codes `x.y.1`), text extracted by script from `factory/sources/cisco/300-435-v2.0.txt` (line breaks joined, page footers dropped).
- `content/enauto/blueprint.yaml`: generated from ENSDWI's; only the header, certification, version, `maxPerObjective`, level titles and domains differ (checked with `diff`). 90 min, 55–65 questions (hypothesis, said in the header), pass 80/100, weights 0.10 / 0.25 / 0.30 / 0.20 / 0.15, titles verbatim.
- `content/enauto/course/course.yaml`: 6 modules, **24 chapters** (`00-getting-started` + 23), `00` and `11-yang-models-netconf-restconf` free, all draft, `references: []`.
- `factory/plans/enauto.json`: professional, `bankTotal: 683`; each objective in exactly one chapter of its own domain (asserted by the script).
- `factory/profiles/enauto.md`: 448 words.

## Checks

- `npx tsx factory/check-cert.ts enauto`: `referential OK: enauto v300-435 ENAUTO v2.0, 5 domains, 28 objectives`; 52 course problems, all expected (24 missing chapter files + 28 objectives covered by no section).
- `npm run -s content:validate -- --cert enauto`: the same 52 expected problems only (exit code 1 because of them); nothing on blueprint, objectives, code or vendor. Hosts are not exercised yet, since no chapter or question has references.

## Decisions

- **maxPerObjective 5**: foundation 3, device 4, controller 5, operations 4, ai 4; the largest is kept.
- **Merged topics**: 1.1 + 1.2 + 1.5 (11), 1.3 + 1.4 (12), 4.1 + 4.2 (41), 5.1 + 5.2 (51). Every other topic has its own chapter. If 41 does not fit 2,200 words (four platforms plus CML), split it into 4.1 / 4.2: 25 entries.
- **Platform coverage**: `course.yaml` has no summary field (the summary is the chapter's lead paragraph), so the platforms are named in the chapter titles, which the generated tasks quote, and in a chapter-to-platform list in the `course.yaml` header. Catalyst Center: 31–36, 41–43, 45, 51; SD-WAN Manager: 31, 32, 34, 36, 41–43, 45, 51; Meraki: 31, 32, 34–36, 41–43, 45, 51; ISE: 34, 35, 36; ThousandEyes: 36, 41, 43, 45. This allocation is mine: the topics of domains 3 and 4 name no controller.
- **ISE and ThousandEyes scope**: ISE through its APIs only, ThousandEyes by querying and interpreting tests, not creating them (Cisco's blog, R-cisco-13 §1).
- **3.2 (chapter 32) is the tightest chapter**: three controllers, authentication and SDKs. The generic token, pagination and retry code belongs to AUTOCOR chapter 16.
- **5.4 = AUTOCOR 4.3, 5.3 close to AUTOCOR 4.2, 5.2 close to 4.1**: chapters 51–53 must bring enterprise-platform content (tools that query IOS XE and the controllers), not repeat AUTOCOR 41–43.
- **`00-getting-started` minutes = 10**, as ENSDWI; topic chapters are 20 or 25 before writing (`factory/minutes.py` recomputes them).
- **XML and Jinja code fences**: the course validator accepts neither `xml` nor `jinja`; the header tells writers to use `text`.

## Verified for the profile

IOS XE 17.18.x Programmability Configuration Guide, read today: candidate datastore, locks and confirmed commit; ZTP options 67 and 150 (143 or 136 for Secure ZTP); periodic and on-change subscriptions, dial-in and dial-out, kvGPB as the only encoding over gRPC. RFC 8340 was only checked to be reachable. The other traps are the task's list, not verified one by one: writers check them.

## Doubts

- **Question count 55–65**: hypothesis, Cisco publishes none.
- **Periodic vs on-change**: v2.0 dropped the v1.1 topic on telemetry models (3.6), but a 4.5 subscription cannot be configured without choosing one, so it stays a trap of 4.5.
- **Release numbers of controllers**: the task fixes only IOS XE (17.18.x), Meraki API v1 and ThousandEyes API v7. No Catalyst Center or SD-WAN Manager release is written in the files; R-cisco-13 saw API documentation 3.1.6 for Catalyst Center (product at 3.2.3 / 3.3.2) and Release 26.2 for SD-WAN Manager.
- **Reachability from here** (plain `curl`): `developer.cisco.com/docs/sdwan/authentication/` returned the DevNet home page title (HTTP 200). `github.com/cisco-en-programmability/catalystcenter-ansible` and `github.com/ktbyers/netmiko` returned HTTP 403 from this session's proxy ("GitHub access to this repository is not enabled for this session"). The `cisco.catalystcenter`, `cisco.ise`, `cisco.catalystwan` and `cisco.sdwan` collections are documented on GitHub only, so chapter 34 (and pyang in 12) is at risk. One request to `raw.githubusercontent.com` (the README of `catalystcenter-ansible`) did answer 200; I did not rely on it. The orchestrator should decide how writers get these pages (repository access for the session, or the raw files) before launching 12, 21 and 34.

## `lib/vendors.ts`

Nothing refused. All hosts named in the task are present; `lib/` not edited.
