# C-sncf-2 — course report (2026-12-22)

| Chapter | Objectives | Words (wc) |
| --- | --- | --- |
| `14-failover.en.md` | 1.3.2 | 2,196 |
| `15-clustering.en.md` | 1.3.5 | 2,200 |
| `16-virtual-cloud-management.en.md` | 1.4.1 | 1,872 |
| `21-system-settings-objects.en.md` | 2.1.1, 2.4.1 | 2,049 |

Checks: `check-cert.ts` 0 problems for these chapters; `content:validate --course --chapters` 0 problem(s).

## Access

Pages read with WebFetch / WebSearch only, one page at a time with pauses (a few searches and one search + page were sent together). **No 403.** WebFetch answers with a summary made by a small model, not the raw page: values come from those summaries, and the key ones were asked again as exact quotes. Long pages are cut, see "Not read".

## Sources (all 10.x unless said otherwise)

- Device guide: `ha-scale-high-availability`, `ha-scale-cluster`, `objects-object-mgmt`, `interfaces-settings-ifcs-overview`, `access-security-intelligence`, `network-policies-nat`.
- Admin guide: `system-config`, `system-users`, `system-compliance`, `system-ha`, `system-updates`, `health-health`.
- `…/management-center/cluster/ftdv-cluster-public.html` (updated 2025-12-03) and `ftdv-cluster-private.html` (updated 2025-03-05).
- Tech notes: 212699 (configure HA), 221065 (failover messages, source of the `show failover state` exhibit), 217763, 216745 (cluster, connection flags).
- Threat Defense Virtual data sheet (2026-04-20); Management Center Virtual getting started, introduction.
- Cloud-delivered Management Center: `cdfmc-overview`, `onboard-ftd-to-cdfmc`, `security-analytics-and-logging`; `docs.manage.security.cisco.com/cdfmc/t-enable-cdfmc-in-security-cloud-control.html`.
- Seen only as search summaries, page not opened: Management Center compatibility guide (FMCv300 in AWS, Azure, OCI; FMCv high availability not on GCP or Alibaba), Firepower 4100/9300 cluster guide (forwarding of misplaced packets).

## Profile traps checked

| Trap | Result |
| --- | --- |
| Failover vs state link, same model and version, monitored interfaces | Confirmed |
| What is not replicated | Confirmed: decrypted TLS sessions, DHCP leases, multicast routing, plain-text tunnels other than GREv0 and IPv4-in-IP. HTTP connections **are** replicated |
| Cluster control link MTU | Confirmed: 100 bytes above the data MTU (154 on virtual devices); avoid 2561–8362 |
| Spanned EtherChannel vs individual interfaces | Confirmed |
| Centralized features | Confirmed. Remote access VPN is **unsupported**, not centralized |
| Object overrides | Confirmed |
| Health policy vs platform settings | Confirmed; the guide says both "apply" and "deploy" for a health policy |

Nothing in the profile was contradicted for these objectives.

## Doubts: do not test

- **Cluster, packet arriving at a non-owner node**: Cisco's guides disagree. The 3100/4200/6100 and virtual guides describe the forwarder role and a forwarding example, but their "new connection ownership" paragraph says such packets are dropped; the 4100/9300 guide says forwarded. Chapter 15 says so.
- **Management Center Virtual high availability**: the getting started guide, the compatibility guide and `system-ha` do not list the same hypervisors (Hyper-V, Nutanix). Chapter 16 names only FMCv2 as excluded and AWS, Azure, OCI as public clouds.
- **SLA monitor overrides**: the guide's table and its overrides section disagree. Not stated in chapter 21.
- **Cloud-delivered manager, oldest device version**: 7.2 on the onboarding page; the overview also accepts 7.0.3 and later 7.0.x. Chapter 16 says 7.2 or later, never 7.1.
- **Interface groups**: one page says access control supports them, another names NAT, prefilter and QoS. Chapter 21 says "only some policies, such as NAT, prefilter and QoS".

## Written from general knowledge, not seen on a fetched page

- 14: a wrong access VLAN as a cause of a permanent **Waiting** state.
- 15: small dynamic PAT pools running out on one node (deduced from the port blocks).
- 16: firewalls keep their last deployed policy when the manager fails; a hardware manager can manage virtual firewalls and the reverse.
- 21: an interface without a zone does not match a rule with a zone condition; devices take NTP, SSH, syslog, SNMP and banner from platform settings (`interfaces-settings-platform` not opened here, belongs to chapter 28).

## Not read

- `system-config`: end of the page (user configuration, vulnerability mapping, web analytics). The user configuration defaults come from `system-users`.
- `objects-object-mgmt`: end of the page (port, Security Intelligence, sinkhole, SLA monitor, time range, variable set, VLAN tag). These objects are only named, without limits.
