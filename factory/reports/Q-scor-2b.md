# Q-scor-2b — questions report (2026-12-15)

56 standalone questions in `content/scor/questions/network/`, prefix `scor-2b-`, English only, all `status: draft`.

| Objective | Count | single | multi | dragdrop | ordering | easy / medium / hard |
| --- | --- | --- | --- | --- | --- | --- |
| 2.3.1 | 28 | 20 | 5 (one "Choose three") | 2 | 1 | 7 / 14 / 7 |
| 2.4.1 | 28 | 21 | 4 | 2 | 1 | 7 / 14 / 7 |

18 questions carry an exhibit (IOS XE configurations, `show ip dhcp snooping`, `show cts role-based permissions ... details`, a topology, an inventory, a change request, a site survey, a policy excerpt). Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-2b-` → 56 files, 0 problem(s); `npm run -s content:validate -- --cert scor --prefix scor-2b-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-15)

- Catalyst 9300 IOS XE 17.15: Security guide (Port Security; Configuring Dynamic ARP Inspection; Configuring IP Source Guard; Port-Based Traffic Control), Layer 2 guide (Configuring Optional Spanning-Tree Features; Configuring IEEE 802.1Q Tunneling), VLAN guide (Configuring VLAN Trunks), TrustSec guide (Cisco TrustSec Overview; Configuring Security Group ACL Policies), Interface and Hardware guide (Configuring Ethernet Management Port).
- Tech notes: 217055 (Operate and Troubleshoot DHCP Snooping on Catalyst 9000 Switches: `show ip dhcp snooping` and binding layouts), 10588-74 (Enhance STP with Root Guard), 222145 (Configure Manager Access on FTD from Management to Data Interface).
- Secure Firewall: Security Cloud Control cdFMC overview (cdfmc-overview.html), FMC Administration Guide 7.2 overview, FMC Administration Guide 7.6 High availability, FMC Device Configuration Guide 7.1 Device Management, FDM 7.6 Getting Started and System Settings, Security Cloud Control on-premises FMC integration preface, Security Cloud Control product page.

## Doubts and choices

- **Product name**: the Cisco product page now reads "Security in Cisco Cloud Control" / "Cisco Cloud Control"; the documentation and the exam topic 2.4 still say Cisco Security Cloud Control. Questions use "Cisco Security Cloud Control". Worth checking in `factory/profiles/scor.md` (last bullet) if Cisco completes the rename.
- **FMC overview and device management pages**: no 7.6 version of the admin "overview" page could be fetched (404); the 7.2 overview (FMC "owns the configuration", analytics-only on-prem FMC with cdFMC, domains) and the 7.1 Device Management page (dedicated Management interface, data-interface limits) are cited. The FDM 7.6 System Settings title follows the guide's naming pattern (page fetched, chapter "System Settings").
- **cdFMC**: weekly window (Thursday 09:00-12:00 UTC), versions (7.0.3+ 7.0.x, 7.2+, not 7.1), migration prerequisites (FMC 7.2+, devices 7.2.x+), licensing per device and SAL SaaS/On-Premises come from the cdFMC overview page as read on 2026-12-15; these move with releases. The "same FMC API" question avoids any claim about authentication differences.
- **FMC HA**: the 7.6 page says the standby must be promoted when the primary fails; no question claims automatic failover.
- **Root guard recovery** ("automatic, no human intervention") comes from the older tech note 10588-74; the 17.15 guide does not describe recovery.
- **Exhibits**: `show ip dhcp snooping` is trimmed from the tech-note layout (gleaning, option 82 and giaddr lines removed); `show cts role-based permissions ... details` follows the 17.15 TrustSec page layout without the "(monitored)" suffix, with an invented SGACL name in the page's `name-NN` style. Other exhibits are configurations or prose tables, not command outputs.
- **SSH on FTD data interfaces disabled by default** for an FMC-managed device: stated in the FDM 7.6 getting started page and a FMC 7.x getting started text seen in search; the procedure (Platform Settings > SSH Access) is from TAC 222145.
- **Option 82**: the insertion default is not confirmed (cisco4 FIX note); the question that uses it states the insertion command explicitly in its exhibit. `ip dhcp snooping information option allow-untrusted` is from tech note 217055.
- **No answer depends on** the logged contradictory facts: DHCP snooping rate-limit action, RADIUS default ports, SGT value range, `no switchport trunk native vlan tag`, DLP/Investigate values, Trust Monitor, or a loop guard interface command (not documented on the 17.15 page).
- **Dropped idea**: multicast storm control blocking OSPF updates (fact only seen in a WebFetch summary), not used.
- **Overlap**: `scor-1a-arp-poisoning-dai` already tests enabling DAI per VLAN; the DAI questions here test ARP ACLs for static hosts, interswitch trust, `validate` override and defaults instead.
