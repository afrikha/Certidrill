Secure Internet Access (SIA) is the part of Cisco Secure Access that protects users, roaming devices and branches when they reach the internet and SaaS applications: DNS-layer security, a secure web gateway (SWG), cloud firewall rules with IPS, file inspection and decryption, all driven by internet access rules in the same Access policy as private access. Topic 4.2 asks you to configure it; topic 4.5 asks you to interpret the scores and indicators of Cisco Secure Access Investigate, the threat intelligence console built on the DNS traffic that Secure Access resolves. Expect stems about which traffic forwarding method fits a site, why a rule does not match HTTPS traffic, which action shows a warning page, and what a risk score, a negative SecureRank2 or a cluster of co-occurring domains means.

<!-- section: sia-traffic-forwarding | objectives: 4.2.1 -->
## Sending internet traffic to Secure Access

A policy applies only to traffic that reaches Secure Access. The forwarding methods differ in what they inspect:

| Method | How traffic arrives | Typical use |
| --- | --- | --- |
| DNS from a registered network | The network's DNS forwarders point to the Secure Access resolvers (208.67.222.222 and 208.67.220.220); the public egress IP is registered | DNS-layer protection for a whole site, no agent |
| Cisco Secure Client, Umbrella roaming security module | DNS and web traffic from the device, on or off network | Laptops that roam (roaming devices) |
| PAC file | Browsers use the Secure Access (or a custom) PAC file and proxy web traffic to the SWG | Browser traffic when no agent can be installed |
| Network tunnel group | IPsec IKEv2 tunnels from the branch firewall or router carry all internet-bound traffic | Branches: full firewall, IPS and SWG coverage |
| Remote access VPN (VPNaaS) or ZTA client | Remote users' traffic enters through the VPN or the ZTA client's Trusted Internet Access | Remote users who already use Secure Client for private access |

Registered networks are identified by their public IP address, so users there can use the resolvers and SWG directly without the agent. DNS-only coverage sees domains, not full URLs or files; URL, file and application controls need the SWG path (agent, PAC or tunnel). IPS in Secure Access does not inspect traffic from the Secure Client roaming module.

> **Exam trap.** Pointing DNS to Secure Access protects every device on a site at the DNS layer but cannot block a single URL path or scan a download. A requirement such as "block uploads to a file-sharing site" needs web proxy traffic (agent, PAC file or tunnel) with decryption.

<!-- section: internet-access-rules | objectives: 4.2.1 -->
## Internet access rules

| Behavior | Internet access rules |
| --- | --- |
| Without any rule | Internet traffic is **allowed** |
| Evaluation | Top down, first match; the default internet access rule is at the bottom |
| Default internet rule | Allows; action fixed, logging and security controls editable; posture not applicable |
| Actions | Allow, Block (block page), Warn (user clicks through a warning page), Isolate (remote browser isolation, if licensed) |
| Sources | Users, AD groups, roaming devices, registered networks, sites, network tunnel groups, network objects, AD devices, SGTs, Catalyst SD-WAN service VPN IDs |
| Destinations | Destination lists (domains, URLs, IPs, CIDRs), application lists, application protocols, content category lists, network and service objects |
| Options | App risk profiles, advanced application controls (block uploads or posting while allowing the app), schedules, geolocation sources |

Choose the **action first**: changing it resets the sources and destinations already set. **Allow** traffic can still be blocked by the rule's security controls. **Warn** and **Isolate** need decryption. With Isolate, the destination can also be threat categories (Malware, Command and Control, Phishing Attacks, Potentially Harmful Domains). Destination lists with FQDNs are enforced only when the DNS lookups for those names go through Secure Access. Rule defaults (Secure > Access Policy > Global Settings and Rule Defaults) set the IPS profile, the security profile and the tenant controls profile of new rules; changing them affects every rule that uses the default.

**IPS profiles.** IPS profiles apply to internet and private access rules and use signature lists where each signature is Block, Log Only or Ignore; the more a list is focused on security, the more signatures it sets to Block. Cisco provides four lists: Connectivity Over Security (emphasis on connectivity and throughput), Balanced Security and Connectivity, Security Over Connectivity (deeper inspection, more false positives and latency) and Maximum Detection (all emphasis on security, alerts to validate manually). Cisco's description of the Balanced list is not consistent with the others, so do not rely on a strict ranking of the two middle lists. The profiles you create get your own names: an example name such as "Maximum Security" on a Cisco page is not one of the four Cisco lists.

**Tenant controls** limit users to your organization's tenant of shared-domain SaaS applications (Microsoft 365, Google Workspace, Slack, Dropbox, YouTube, ChatGPT, GitHub); they apply only to internet access rules and need decryption.

<!-- section: security-profile | objectives: 4.2.1 -->
## Security profiles for internet access

A security profile bundles the security and acceptable use controls that a rule applies; Secure Access ships a partially configured default profile.

| Setting | What it does |
| --- | --- |
| Decryption | Decrypts all traffic except the do-not-decrypt list; needed by most other settings |
| SSO authentication | SAML or OIDC user authentication for networks and tunnels (SAML on networks needs decryption) |
| Threat categories | Blocks destinations by threat category; the default list enables Malware, Command Control Callbacks and Phishing |
| File inspection | Blocks known malicious files; optional file analysis by Cisco Secure Malware Analytics (sandbox) |
| File type blocking | Blocks files by extension, such as executables |
| SafeSearch | Forces family-friendly results in common search engines |
| AI supply chain blocking | Blocks AI model files from prohibited suppliers, under copyleft licenses or able to execute code |
| AI semantic inspection | Inspects MCP (Model Context Protocol) traffic |
| End-user notifications | Block and warning pages |

Other threat categories can be added to a list, for example Potentially Harmful Domains, Newly Seen Domains, Dynamic DNS, DNS Tunneling VPN and Cryptomining; Cisco notes that blocking Newly Seen Domains or Dynamic DNS may block legitimate sites. A threat category match that is not blocked is still reported as an allowed visit. **Content categories** (Adult, Gambling...) are acceptable use controls and are chosen as destinations in rules, not in the security profile.

<!-- section: decryption | objectives: 4.2.1 -->
## Decryption and rule matching

Endpoints must trust the decryption certificate: either the Secure Access self-signed root certificate is distributed to them, or the Secure Access certificate is signed by your corporate CA (easy to revoke without touching every device). Cisco's pages contradict each other on block and warning pages: the certificate pages say that a corporate-CA-signed certificate cannot be used to display notifications, so only the distributed self-signed certificate works for them, while the root certificate and isolation pages say either certificate works. Decryption is required for IPS on HTTPS, security profile features, file inspection and file type controls, RBI, block and warning pages, tenant controls, advanced application controls and DLP. Enforcement based on threat categories never requires decryption.

Cisco advises a security profile **without decryption** only for rules whose destinations must never be decrypted (health or finance sites where regulations require it), whose sources cannot install or respond to the certificate (unmanaged contractor devices, IoT devices, printers, kiosks), or that allow applications that break when decrypted (Microsoft 365, certificate-pinned applications), for example a rule for the sites IoT devices use to update their software. Inside a decrypting profile, a **Do Not Decrypt list** excludes destinations:

| Do Not Decrypt list | IPS | Security profile features |
| --- | --- | --- |
| Which list | Always the single system-provided list (Secure > Settings > Do Not Decrypt Lists) | Any list; the system-provided list by default |
| Destination types | Domains and content categories, not applications | Domains, content categories and applications (custom lists only) |

Excluding by content category can decrypt sites that should not be decrypted and skip sites that should be, because categorization is never complete. An Isolate rule's profile must not exclude the destinations that need isolation. Two **global settings** concern only the firewall-based IPS, not the SWG or the inspection of web message bodies: **Decryption** (a troubleshooting switch for internet and private destinations; for private destinations it also governs file inspection and file type blocking) and **Disable Decryption for Specific Sources** (IP addresses or CIDR blocks on internet access rules). Another Cisco page presents the second one as a general way to stop decrypting traffic from IoT devices, so prefer the profile without decryption for those sources.

A rule cannot both decrypt and inspect the same transaction:

| Rule order | Result for `https://www.example.com/reports` |
| --- | --- |
| 1: destination = that URL, decryption on. 2: any destination, decryption off | Rule 2 applies: the URL is visible only after decryption, and the only rule that decrypts can never match |
| 1: destination = that URL. 2: any destination, decryption on | Rule 1 applies: rule 2 triggers decryption, the rules are re-evaluated with the URL, and rule 1 matches |

> **Exam trap.** A URL-path or Warn rule that never matches HTTPS traffic usually means that no broader rule below it enables decryption, or that the endpoint does not trust the Secure Access certificate. Turning off the global Decryption setting does not switch features off: it stops the firewall-based IPS from decrypting, so IPS (and, for private destinations, file inspection and file type blocking) becomes less effective on encrypted traffic, while the SWG and its security profile decryption are not affected.

<!-- section: investigate-overview | objectives: 4.5.1 -->
## Secure Access Investigate

Investigate (in the Secure Access dashboard, also as the Investigate API) scores and predicts threats from the DNS requests processed by the Secure Access resolvers. **Smart Search** accepts a domain (no protocol or URL path), a single IP address (no ranges in the dashboard), an ASN (`36692`, not `AS36692`), an email address (registrant) or a file hash. **Pattern Search** finds domains matching a regular expression, first seen in the last 30 days (default and maximum), up to 500 results in the dashboard.

| View | What it shows |
| --- | --- |
| Domain summary | Risk score and sub-scores, security categories, content categories |
| Passive DNS timeline | Query volume (30 days), security events, DNS record changes kept up to four years |
| DNS resolution | IP addresses, name servers and other records with TTL ranges, first and last seen |
| Subdomains, related domains | Subdomains with their category; domains frequently requested within 60 seconds before or after this one |
| Geographic distribution | Countries hosting the domain; mean distance between hosts (alert above 3,000 km) and requester countries |
| WHOIS | Registrar, created, updated and expiry dates, registrant emails and name servers with associated domains (first 500) |
| IP address and ASN views | Domains on the IP, AS prefix and owner, regional registry |
| Samples | Files from Cisco Secure Malware Analytics: threat score, SHA-256, AV result, behavioral indicators |

<!-- section: investigate-scores | objectives: 4.5.1 -->
## Interpreting Investigate scores

The **Investigate Domain Risk Score** (0 to 100) combines lexical features of the name and its DNS query behavior: **High risk 90 to 100, Medium 40 to 90, Low 0 to 40**. A domain blocked by Secure Access receives 100. Its components:

| Indicator | What it measures |
| --- | --- |
| Keyword score | Name contains words of legitimate brands or services, a phishing sign |
| Lexical score | Name looks generated by a domain generation algorithm (DGA), typical of command and control |
| TLD rank score | Abuse level currently observed for the top-level domain |
| Geo popularity score | Requests from countries that do not usually query the domain, or a sudden change |
| Popularity (1, 7, 30, 90 days) | How widely the domain is queried |

The API returns each indicator with a `normalized_score` (0 to 100) and the raw `score`:

```bash
curl -s -u "$API_KEY:$API_SECRET" -d "grant_type=client_credentials" \
  https://api.sse.cisco.com/auth/v2/token
curl -s -H "Authorization: Bearer $TOKEN" \
  https://api.sse.cisco.com/investigate/v2/domains/risk-score/account-verify.example.net
```

```json
{
  "indicators": [
    {"indicator": "Geo Popularity Score", "normalized_score": 61, "score": 2.4},
    {"indicator": "Keyword Score", "normalized_score": 88, "score": 0.91},
    {"indicator": "Lexical", "normalized_score": 35, "score": 0.35},
    {"indicator": "Popularity 1 Day", "normalized_score": 0, "score": 0},
    {"indicator": "Popularity 30 Day", "normalized_score": 0, "score": 0},
    {"indicator": "Popularity 7 Day", "normalized_score": 0, "score": 0},
    {"indicator": "Popularity 90 Day", "normalized_score": 0, "score": 0},
    {"indicator": "TLD Rank Score", "normalized_score": 12, "score": 0.12},
    {"indicator": "Block Status", "normalized_score": 0, "score": 0}
  ],
  "risk_score": 92
}
```

The first call obtains an OAuth 2.0 client credentials token (HTTP Basic with the API key and secret; the response carries `access_token` and `expires_in`); the key needs the `investigate.investigate:read` scope.

The security information endpoint (`/security/name/{domain}`) returns older-style features. Cisco warns that no single feature is conclusive:

| Field | Range and reading |
| --- | --- |
| `securerank2` | -100 (suspicious) to 100 (benign): domain requested by known infected clients but not by clean ones |
| `dga_score` | -100 (suspicious) to 0 (benign): likelihood the name was generated by an algorithm |
| `perplexity`, `entropy` | Second DGA measure (0 to 100) and bits needed to encode the name, read with `dga_score` |
| `asn_score`, `prefix_score`, `rip_score` | -100 (very suspicious) to 0: reputation of the AS, of the IP prefixes (first three octets) and of the IP addresses hosting the domain |
| `popularity`, `geodiversity`, `geoscore`, `ks_test` | Unique client IPs, spread of querying countries, distance between hosting locations, deviation from the TLD's usual traffic |
| `attack`, `threat_type` | Name and type (for example botnet) of a known associated threat, empty if none |

The categorization endpoint gives the **status**: `-1` malicious, `0` undetermined, `1` benign, with security and content category IDs (labels with `showLabels`).

> **Exam trap.** Read the sign and the range before the number. A risk score of 92 is high risk, but a SecureRank2 of -60 is suspicious and a SecureRank2 of 60 is benign; ASN, prefix and RIP scores never go above 0, so 0 is the best value.

<!-- section: investigate-indicators | objectives: 4.5.1 -->
## Reading the other indicators

- **Passive DNS**: past record values (a domain's previous A records) reveal infrastructure reused by an attacker, and searching history, unlike querying live records, does not alert the attacker.
- **Related domains**: names requested around the same time as a malicious domain (within 60 seconds) are leads to the rest of the campaign; the score counts the client IPs that looked them up.
- **WHOIS**: missing or forged registrant data, a very recent creation date, or a registrant email tied to many malicious domains are red flags; WHOIS data is self-declared, so it supports a conclusion but does not prove one.
- **Associated samples**: a high Secure Malware Analytics threat score or malicious behavioral indicators (severity and confidence, 0 to 100) linked to the domain; Cisco notes that the threat score is an overall indicator, not an authoritative classification of good or bad software, and that samples are kept for a limited time.
- **CDN addresses**: an IP of a content delivery network can show zero malicious domains even when it served one, because content moves between edge servers.

<!-- section: key-points -->
## Key points

- Forwarding: DNS (registered network, resolvers 208.67.222.222 and 208.67.220.220), Secure Client roaming module, PAC file, IPsec tunnels, VPNaaS or ZTA client. DNS alone sees domains, not URLs or files.
- Internet traffic is allowed by default; first match wins; actions Allow, Block, Warn, Isolate; set the action first.
- Security profile: decryption, SSO, threat categories (default Malware, Command Control Callbacks, Phishing), file inspection and Secure Malware Analytics, file type blocking, SafeSearch, AI supply chain blocking, AI semantic inspection.
- Decryption is needed for IPS on HTTPS, Warn, Isolate, file controls, tenant controls and DLP; a URL rule needs a decrypting rule below it. For IoT devices and printers, use a security profile without decryption; the global Decryption settings act on the IPS only and reduce its effectiveness rather than disabling features.
- Do Not Decrypt: IPS always uses the system-provided list (no applications); security profiles can use any list.
- IPS signature lists: Connectivity Over Security, Balanced Security and Connectivity, Security Over Connectivity, Maximum Detection (the more security focus, the more signatures set to Block).
- Investigate risk score 0 to 100: high 90 to 100, medium 40 to 90, low 0 to 40; blocked domains score 100.
- SecureRank2 -100 to 100, DGA -100 to 0, ASN/prefix/RIP -100 to 0: negative means suspicious.
- Categorization status: -1 malicious, 0 undetermined, 1 benign.
