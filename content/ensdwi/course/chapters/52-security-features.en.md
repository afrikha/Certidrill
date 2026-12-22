A branch that uses Direct Internet Access needs internet-edge security on the router itself. Cisco Catalyst SD-WAN provides it on IOS XE routers: an **application-aware enterprise firewall** in IOS XE, and the **Unified Threat Defense** (UTD) features, intrusion prevention (IPS), URL filtering and Advanced Malware Protection (AMP), which run in a Snort-based container. A **TLS proxy** decrypts traffic so that these features can see inside it, and **Cisco TrustSec** classifies traffic by security group instead of IP address. This chapter covers objectives 5.2.1 to 5.2.6: what each feature does, what it needs and the traps.

Policies are built in SD-WAN Manager (formerly vManage) and pushed to routers such as Edge1.

<!-- section: security-architecture | objectives: 5.2.1, 5.2.2, 5.2.3, 5.2.4 -->
## Security features and where they run

| Feature | Engine | Purpose |
| --- | --- | --- |
| Enterprise firewall | IOS XE zone-based firewall with NBAR2 (more than 1400 applications) | Stateful filtering between zones, by application |
| IPS and IDS | Snort, Cisco Talos signatures | Detect or block exploits and known attacks |
| URL filtering | Snort, cloud database with 82 categories and reputation | Allow or block web destinations |
| AMP | Snort, cloud file reputation and sandbox | Detect and block malicious files |
| TLS proxy | IOS XE, in front of UTD | Decrypt TLS so the other features can inspect it |
| TrustSec | IOS XE | Classify by Security Group Tag (SGT), enforce with SGACLs |

IPS, URL filtering and AMP need the **security virtual image** (UTD container): it is uploaded to the SD-WAN Manager software repository, and it must be upgraded after a router software upgrade so that both versions match. The Security App Hosting profile sets the resources: the Low, Medium and High resource profiles run 1, 2 and 3 Snort instances; NAT is enabled by default for the container. ISR platforms need at least 8 GB of flash and 8 GB of DRAM for UTD.

In the **unified security policy** (Release 17.6.1a, SD-WAN Manager 20.6.1), the firewall rule decides: an **Inspect** rule can carry an **advanced inspection profile** that bundles IPS, URL filtering, AMP and TLS decryption, so only the traffic that the firewall inspects is sent to UTD. A profile attached to a rule is preferred over the one attached at device level. The IPS, URL filtering, AMP and TLS decryption policies of a profile must be created with **Policy Mode** enabled; this is set only at creation, and older policies of these types cannot be migrated as they are. A single target VPN applies the policy to traffic both to and from that VPN. Security policies are built from scenarios such as Compliance, Direct Cloud Access, Direct Internet Access and Custom.

<!-- section: enterprise-firewall | objectives: 5.2.1 -->
## Application-aware enterprise firewall

The firewall is a zone-based firewall (ZBFW). A **zone** groups one or more VPNs (a VPN belongs to only one zone); a **zone pair** names a source zone, a destination zone and the firewall policy applied from source to destination.

| Action | Behavior |
| --- | --- |
| Inspect | Stateful: a session is created and return traffic is allowed automatically |
| Pass | Stateless: forwarded without a session; return traffic needs its own rule in the opposite zone pair |
| Drop | Discarded |

Rules to know:

- Traffic between zones with no zone pair is **denied**; within a zone pair, flows that match no rule are dropped.
- The **self zone** (the router itself, Release 16.12.1b) is easy to break: a drop policy between self and VPN 0 can cut control connections (DTLS or TLS to the controllers), BFD and IPsec. Self cannot be both source and destination of a zone pair.
- The **default zone** (Release 17.7.1a, unified policy only) catches interfaces and VPNs with no zone. Traffic between default and self passes without inspection by default; traffic between default and another zone is dropped unless a zone pair allows it.
- Interface-based zones take precedence over VPN-based zones.
- An application list match needs at least one other match condition in the rule.
- FQDN rules depend on DNS: the DNS traffic must be allowed for the router to learn the addresses.

The command reference shows VPN-based zones and a zone pair in this layout:

```text
!
zone security LAN
vpn 2
!
zone security WAN
vpn 0
!
zone-pair security ZP_LAN_WAN_test-policy source LAN destination WAN
 service-policy type inspect test-policy
!
```

VPN-based zones need `vpn zone security` under `parameter-map type inspect-global`. `show sdwan zbfw zonepair-statistics` shows each zone pair with its class action (for example Inspect), packet and byte counters and connection counts.

> **Exam trap.** Pass is not "allow both ways". A Pass rule from LAN to WAN without a matching rule from WAN to LAN drops the replies; Inspect is the stateful choice.

<!-- section: ips-ids | objectives: 5.2.2 -->
## Intrusion prevention and detection

IPS inspects packets against Talos signatures that describe known attacks (exploits, malware command-and-control, scanning). Since Release 17.12.1a the engine is **Snort 3**.

| Setting | Options |
| --- | --- |
| Inspection mode | **Detection** (IDS: alert only) or **Protection** (IPS: drop and alert) |
| Signature set | Connectivity, Balanced, Security |
| Signature allow list | Signatures to ignore, in `GID:SID` format (false positives) |
| Alert log level | 0 to 7 |
| External syslog | Syslog server and the VPN to reach it |
| Failure mode | Open (traffic passes if the engine fails) or Close (traffic is dropped) |

| Signature set | Blocks |
| --- | --- |
| Connectivity | CVSS 10, CVEs from the last two years; fewest rules, best performance |
| Balanced | CVSS 9 or higher, last two years, plus the Malware CNC, Exploit Kits, SQL Injection and blocked list categories |
| Security | CVSS 8 or higher, last three years, plus App Detect rules; most protection, highest load |

Signature updates are configured globally in SD-WAN Manager under **Administration > Settings** (UTD Snort Subscriber Signature).

> **Exam trap.** Detection mode only alerts. If an attack reaches the server while IPS is "enabled", check the inspection mode first: Detection is IDS, not IPS.

<!-- section: url-filtering | objectives: 5.2.3 -->
## URL filtering

URL filtering allows or blocks web traffic by category (82 categories, up to five per URL; one blocked category is enough to block the request), by **web reputation**, and by allowed and blocked lists.

Reputation scores fall into five bands of 20 points: high risk (0 to 20), suspicious (21 to 40), moderate risk (41 to 60), low risk (61 to 80) and trustworthy (81 to 100). The configured threshold blocks URLs at or below it: Moderate Risk blocks every URL with a score of 60 or less.

- The **allowed list** bypasses category and reputation checks; a URL in both lists is **allowed**. Lists use regular expression patterns (avoid `www` in patterns).
- Lookups go to the cloud and need a **NAT DIA route**. A URL unknown to the cloud is uncategorized with a score of 40; a private IP address gets 100.
- An optional local database (Download URL Database on Device, about 440 MB) is not downloaded by default; it is updated every 15 minutes and becomes invalid after 24 hours without cloud access.
- A **block page** is displayed for HTTP. For HTTPS, a block page can be displayed only when the TLS proxy decrypts the traffic.

<!-- section: amp | objectives: 5.2.4 -->
## Advanced Malware Protection

AMP protects against malicious files downloaded through the branch:

1. **File reputation**: the router computes the SHA-256 hash of the file and asks the AMP cloud; the verdict is Clean, Unknown or Malicious, and malicious files are blocked.
2. **File analysis** (optional): an unknown file (10 MB maximum) is submitted to the Threat Grid cloud and detonated in a sandbox, which scores its behavior and can change the verdict to Clean or Malicious; this needs a separate Threat Grid account, an API key and a region.
3. **Retrospective** verdicts: the AMP cloud keeps information about files after they are downloaded, and a file reclassified as malicious later generates an automatic retrospective notification.

AMP needs a NAT DIA route for its cloud queries; alerts use the levels Critical, Warning and Info. AMP sees only the files it can read: encrypted downloads need the TLS proxy.

<!-- section: tls-proxy | objectives: 5.2.5 -->
## SSL and TLS proxy

Most web traffic is encrypted, so IPS, URL filtering and AMP see little without decryption. The TLS proxy is a transparent proxy that splits the session: it terminates the client's TLS session with a certificate that it signs itself, and opens a separate session to the server. Clients must therefore **trust the proxy's signing CA**.

| CA option | Notes |
| --- | --- |
| Enterprise CA | The enterprise CA issues a subordinate CA certificate (CA:TRUE) to the router |
| Enterprise CA with SCEP | Same, enrolled automatically |
| SD-WAN Manager as CA | Its root certificate must be pushed to the client trust stores |
| SD-WAN Manager as intermediate CA | SD-WAN Manager is subordinate to the enterprise CA |

Decryption policy actions: **Decrypt**, **No Decrypt** and **Pass Through**, chosen per rule. Decrypt only the traffic that needs inspection: decryption is resource-intensive. Rules based on the URL category or reputation need a **NAT DIA route**.

Requirements and limits from the security guide: at least 8 GB of DRAM (16 GB on Catalyst 8200 and 8300) and 8 vCPUs; flow symmetry for branches with two routers; synchronized time (NTP) on routers, CA and clients. Only RSA cipher suites are supported; no IPv6, no session resumption, renegotiation or client certificate authentication; CRL checking is not supported (OCSP is an option) and OCSP stapling is not supported.

Advanced settings decide what happens with expired or untrusted server certificates, unknown OCSP status, unsupported protocol versions or cipher suites, the minimum TLS version and the failure mode. `show sslproxy status` shows them:

```text
Configuration
-------------
CA Cert Bundle                 : /bootflash/vmanage-admin/sslProxyDefaultCAbundle.pem
CA TP Label                    : PROXY-SIGNING-CA
Cert Lifetime                  : 730
EC Key type                    : P256
RSA Key Modulus                : 2048
Cert Revocation                : NONE
Expired Cert                   : drop
Untrusted Cert                 : drop
Unknown Status                 : drop
Unsupported Protocol Ver       : drop
Unsupported Cipher Suites      : drop
Failure Mode Action            : close
Min TLS Ver                    : TLS Version 1.1

Status
------
SSL Proxy Operational State    : RUNNING
TCP Proxy Operational State    : RUNNING
Clear Mode                     : FALSE
```

`Clear Mode : FALSE` means TLS proxy is configured and enabled.

> **Exam trap.** If users get certificate warnings on every HTTPS site after TLS proxy is enabled, the clients do not trust the signing CA (typical with SD-WAN Manager as CA): the fix is to distribute the CA certificate, not to disable inspection.

<!-- section: trustsec | objectives: 5.2.6 -->
## Cisco TrustSec

TrustSec replaces IP-based rules with **Security Group Tags** (SGT), assigned by identity (usually by Cisco ISE). It has three functions: **classification** (assign an SGT), **propagation** (carry it across the network) and **enforcement** (apply SGACLs between source and destination groups).

| Propagation | Detail |
| --- | --- |
| Inline tagging (Release 17.3.1a) | The SGT travels in a Cisco Metadata (CMD) field, 8 bytes, in each packet; across the overlay it is carried in the IPsec or GRE data plane; on layer 3 WAN ports only |
| SXP (Release 17.5.1a) | IP-to-SGT bindings exchanged with ISE (2.6 or later) or an SXP reflector, when hardware cannot tag inline |
| OMP prefixes (Release 17.12.1a) | Not a propagation method: overlay prefixes are added to the forwarding table (FIB), so that IP-SGT bindings also apply to them |

In the feature template or configuration group, the interface takes an SGT (2 to 65519), a **Trusted** flag (accept the SGT received from the neighbor; when it is off, the configured SGT replaces the one received from the LAN) and **Enforcement**. The security guide shows inline tagging on a subinterface in this layout:

```text
interface GigabitEthernet0/0/2.2
 encapsulation dot1Q 2
 vrf forwarding 1
 ip address 10.27.9.2 255.255.255.0
 ip mtu 1500
 cts manual
  policy static sgt 2 trusted
```

The `trusted` keyword is optional. With subinterfaces, TrustSec must be enabled on the physical interface and on all its subinterfaces. `cts manual` briefly flaps the interface (configure the router before the switch), and it is not supported on port-channel subinterfaces. Static IP-to-SGT mappings (`cts role-based sgt-map vrf 1 10.2.2.2 sgt 600`) are added with a CLI add-on. `cts role-based enforcement` enables SGACLs, which are applied on **egress**. Verify with `show cts sxp connections`, `show cts role-based sgt-map`, `show cts role-based permissions` and `show cts role-based counters`.

> **Exam trap.** The enforcement point is the egress router, where both source SGT and destination group are known.

<!-- section: key-points -->
## Key points

- Firewall = ZBFW with NBAR2; IPS, URL filtering and AMP run in the UTD container, attached to Inspect rules as an advanced inspection profile.
- Inspect is stateful, Pass needs a rule for the return traffic, unmatched traffic is dropped; never drop self-to-VPN 0 control traffic.
- IPS: Detection = IDS, Protection = IPS; signature sets Connectivity (CVSS 10), Balanced (CVSS 9 or higher), Security (CVSS 8 or higher); allow list in `GID:SID`; failure mode open or close.
- URL filtering: categories and reputation; allowed list wins; cloud lookups need NAT DIA; HTTPS block page needs TLS proxy.
- AMP: SHA-256 file reputation, Threat Grid file analysis, retrospective alerts; needs NAT DIA.
- TLS proxy: clients must trust its signing CA; Decrypt, No Decrypt, Pass Through; RSA only, no IPv6.
- TrustSec: classify, propagate (inline CMD tag, SXP), enforce SGACLs on egress; `cts manual` with `policy static sgt`, optionally `trusted`.
