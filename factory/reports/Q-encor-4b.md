# Q-encor-4b — questions ENCOR, domain assurance (4.4.1, 4.5.1, 4.6.1), English only

Files: 54 questions, all `status: draft`, in `content/encor/questions/assurance/encor-4b-*.yaml` (English only, no `fr` key).

Checks:
- `CERT=encor npx tsx factory/validate.ts --prefix encor-4b-` → 54 files, 0 problem(s).
- `npm run content:validate -- --cert encor --prefix encor-4b-` → 0 problem(s), 0 warning(s).

| Objective | Questions | single / multi / dragdrop / ordering | Difficulty 1 / 2 / 3 | With exhibit |
| --- | --- | --- | --- | --- |
| 4.4.1 IP SLA (and tracking) | 18 | 13 / 3 / 1 / 1 | 5 / 9 / 4 | 6 |
| 4.5.1 Catalyst Center | 18 | 13 / 3 / 2 / 0 | 4 / 9 / 5 | 3 |
| 4.6.1 NETCONF / RESTCONF | 18 | 13 / 3 / 1 / 1 | 5 / 9 / 4 | 8 |
| Total | 54 | 39 / 9 / 4 / 2 | 14 / 27 / 13 | 17 |

## Sources fetched (2026-12-08)

- Catalyst 9300, IOS XE 26.x Network Management guide: "Configuring Cisco IOS IP Service Level Agreements".
- Catalyst 9300, IOS XE 26.x IP Addressing Services guide: "Configuring Enhanced Object Tracking".
- IOS XE 17.15 Programmability Configuration Guide: the NETCONF Protocol chapter and the RESTCONF Protocol chapter.
- RFC 6241, RFC 6242 and RFC 8040 (rfc-editor.org).
- Catalyst Center User Guide 3.3.x, these chapters:
  - Plug and Play
  - Discover Your Network
  - Manage Software Images
  - Templates
  - Compliance Audit
  - Design the Network Hierarchy
  - Configure Network Settings
  - Network Reasoner
  - AI Endpoint Analytics
- Catalyst Assurance User Guide 3.3.x, these pages:
  - Network health score and KPI metrics
  - About issues
  - Manage global issue settings
  - Machine Reasoning Engines
  - Automatic issue resolution
- Catalyst Assurance 3.1.x: "Cisco AI Network Analytics Overview". The 3.3.x version of this page holds only a summary.
- The article "Cisco Catalyst Center AI Assistant".
- The Cisco Akamai front end blocks curl with "Access Denied", so every page was read through WebFetch.

## Exhibits

Every `show` output follows a layout I saw on a fetched page; only the values were changed:

| Output | Source of the layout | Change made |
| --- | --- | --- |
| `show ip sla configuration` (echo and udp-jitter) | 9300 IP SLA guide samples | Shortened to 15 lines: Owner, Tag, Request size, ToS, Verify data, Vrf and the distribution/history blocks were removed |
| `show platform software yang-management process` | NETCONF/RESTCONF guide | None |
| `show netconf-yang datastores` | NETCONF guide | Only the two lines I saw ("Datastore Name", "Globally Locked By Session") |

Other exhibits:
- The configurations, NETCONF RPCs and hello, and the curl request are ordinary input, written from the fetched syntax.
- The Catalyst Center KPI values and the device counts are technician's notes, not GUI output.
- `show ip sla statistics`, `show track` and `show netconf-yang sessions` with a lock were not shown, because I saw no layout for them.

## Doubts and points to review

1. **IP SLA "Timeout" return code** (`encor-4b-dd-track-return-codes`). The EOT page names only OK and OverThreshold; "Timeout" as the name of a return code comes from general IOS knowledge. The ordering question (`order-sla-failover`) avoids the name.
2. **Threshold and timeout defaults (5000 ms)**. The 26.x IP SLA page gives no default for either value; they appear only in its sample output. No question asks for these defaults. The 5000 values appear only inside exhibits that copy the sample.
3. **Inter-device link availability KPI** (`encor-4b-cc-device-health-kpi`). The switch scoring table also lists "inter-device link availability" as a data plane KPI, but I found no score for it. The question assumes that one down uplink gives the documented link status score of 8 and that the lowest KPI is 8.
4. **AI Network Analytics overview**: from the 3.1.x guide. The 3.3.x page is a summary, but it confirms the Advantage license.
5. **Commands whose exact argument I did not see:**
   - `clear netconf-yang session`: the guide states its effect but does not show a session-id argument. The option says "Clear NETCONF session 42 with the `clear netconf-yang session` command" and shows no argument.
   - The plain `ip sla responder` command is not on the 9300 page, whose syntax line has keywords. The responder questions say "enable the IP SLA responder" and show no command.
6. **Statements taken from RFC 6241 or 8040, not the IOS XE guide:**
   - An unlock must come from the session that holds the lock.
   - continue-on-error still returns an rpc-error.
   - The `/restconf/operations` resource is for RPCs.
   - On IOS XE: PUT on the `logging` container replaces all of its children (`rc-put-replaced-container`).
   - The JSON body of that PUT: the top-level `Cisco-IOS-XE-native:logging` key is built from the guide's GET path and RFC 8040. I did not see that exact payload on a page.
7. **HSRP commands** (`standby 1 priority`, `standby 1 preempt`) are taken from course chapter 38. The EOT page verifies the default decrement of 10. The question sets priority 125 against 110 to avoid the tie case.
8. **`show ip route track table`**: the EOT page lists the command but shows no output. The verification multi describes it as the state of static routes tied to track objects.
9. **Questions that combine two pages.** No question tests "Catalyst Center is not in the forwarding path", because no fetched page states it. B11 (menu areas) uses "Tools" as the distractor because the main "Platform" menu was not verified.
