Google Cloud Armor filters traffic in front of load-balanced applications and, for passthrough endpoints, at the edge of Google's network. The exam asks which policy type fits a load balancer or a backend bucket, how to write WAF rules with the right rule set and sensitivity, when Adaptive Protection and advanced network DDoS protection apply, how throttle differs from rate-based ban, how reCAPTCHA-based bot management works, and which features need Cloud Armor Enterprise. This chapter covers each decision with the gcloud commands the exam shows.

<!-- section: policy-types | objectives: 6.1.1 -->
## Security policy types and attachment

| Type (`--type`) | Attached to | Evaluated | Rule features |
| --- | --- | --- | --- |
| **Backend security policy** (`CLOUD_ARMOR`, default) | Backend services of global external and classic Application Load Balancers, regional external and internal Application Load Balancers, global external and classic proxy Network Load Balancers | After Cloud CDN, before the backends; also for cache misses | Allow, deny, redirect (global ALB), throttle, rate-based ban, WAF, custom expressions |
| **Edge security policy** (`CLOUD_ARMOR_EDGE`) | Backend services and **backend buckets** of global external and classic Application Load Balancers | Before the Cloud CDN cache | Allow and deny on IP, ASN, region code, headers, method, path, query, scheme |
| **Network edge security policy** (`CLOUD_ARMOR_NETWORK`) | Regional external passthrough Network Load Balancers, protocol forwarding, VMs with external IPs | At Google's network edge, no VM resources used | Allow and deny, byte offset filtering; needs advanced network DDoS protection in the region |
| **Regional backend policy** | Backends of regional external and internal Application Load Balancers | In the region | Allow, deny, throttle, rate-based ban, JA3 fingerprint |

```bash
gcloud compute security-policies create web-pol --type=CLOUD_ARMOR \
  --description="WAF for shop"
gcloud compute backend-services update shop-bes --global --security-policy=web-pol
gcloud compute security-policies create cdn-edge-pol --type=CLOUD_ARMOR_EDGE
gcloud compute backend-buckets update static-bb --edge-security-policy=cdn-edge-pol
gcloud compute backend-services update shop-bes --global \
  --edge-security-policy=cdn-edge-pol
```

Rules:

- Priority 0 to 2147483646, unique, lowest value first; first match decides. Leave gaps.
- Every policy has a **default rule** at priority 2147483647 that can't be deleted; set its action deliberately (deny for an allowlist, allow for a denylist).
- Deny returns 403, 404 or 502; throttle and ban exceed actions return 429 (or redirect).
- **Preview mode** (`--preview`) logs what the rule would do without enforcing it, and evaluation continues to the next rule.
- A backend service can carry one backend policy and one edge policy at the same time. A policy attached to a backend service can't be deleted.

| Requirement | Choice |
| --- | --- |
| Block countries before serving cached content from Cloud CDN | Edge security policy |
| Protect a Cloud Storage backend bucket | Edge security policy (backend policies don't attach to backend buckets) |
| SQL injection protection for an ALB | Backend security policy with WAF rules |
| Filter UDP game traffic to a passthrough NLB by payload bytes | Network edge security policy (byte offset) |
| Allow only partner IPs | Allow rules for partner ranges, default rule deny |

> **Exam trap.** Cloud Armor doesn't attach to internal passthrough Network Load Balancers. Internal Application Load Balancers use regional backend policies; for VM-to-VM filtering inside the VPC, use Cloud NGFW.

> **Exam trap.** Edge policies have no WAF, rate limiting or redirect. A cache hit never reaches the backend policy, so only an edge policy protects cached content.

<!-- section: waf-rules | objectives: 6.1.2 -->
## WAF rules

Preconfigured WAF rules are based on the OWASP ModSecurity Core Rule Set (CRS). **CRS 4.22** is recommended (`-v422-` names); CRS 3.3 (`-v33-`) and CRS 3.0 (no infix, avoid) remain.

| Attack | Rule name (CRS 4.22) |
| --- | --- |
| SQL injection | `sqli-v422-stable` |
| Cross-site scripting | `xss-v422-stable` |
| Local file inclusion | `lfi-v422-stable` |
| Remote file inclusion | `rfi-v422-stable` |
| Remote code execution | `rce-v422-stable` |
| Scanner detection, protocol attack, PHP, Java, session fixation, method enforcement | `scannerdetection-`, `protocolattack-`, `php-`, `java-`, `sessionfixation-`, `methodenforcement-v422-stable` |
| Log4j and similar CVEs | `cve-canary` |

Each rule set also has a `-canary` variant with the newest signatures.

**Sensitivity** ranges from 0 to 4; the default is 4 (every signature of the set). Levels 1 to 4 match CRS paranoia levels: lower levels keep only high-confidence signatures and fewer false positives. Level 0 enables no signature by itself: it is the opt-in mode, where you list the individual signatures to evaluate. Not every set has every level.

```bash
gcloud compute security-policies rules create 1000 --security-policy=web-pol \
  --expression="evaluatePreconfiguredWaf('sqli-v422-stable', {'sensitivity': 1})" \
  --action=deny-403
gcloud compute security-policies rules create 1010 --security-policy=web-pol \
  --expression="evaluatePreconfiguredWaf('xss-v422-stable', {'sensitivity': 1})" \
  --action=deny-403 --preview
```

Tuning workflow:

1. Deploy at sensitivity 1 in **preview mode**.
2. Read the request logs (`previewSecurityPolicy` and the matched signature IDs).
3. Exclude the signatures that cause false positives (opt out of individual signature IDs, or exclude specific request fields) instead of disabling the whole rule.
4. Remove preview; raise sensitivity if the application tolerates it.

Preconfigured WAF rules inspect up to **64 KB** of the request body by default; a payload beyond the inspected size isn't checked.

| Requirement | Choice |
| --- | --- |
| Block SQLi with minimal false positives | `sqli-v422-stable` at sensitivity 1 |
| Test a WAF rule without affecting users | Preview mode, then logs |
| Legitimate requests blocked by one signature | Opt out of that signature ID, keep the rule |
| Inspect larger request bodies | Raise the request body inspection size |

> **Exam trap.** Disabling a whole WAF rule because of one false positive removes all its protection. The expected answer excludes the signature or the field and keeps the rule.

<!-- section: ddos-adaptive | objectives: 6.1.3 -->
## DDoS protection and Adaptive Protection

| Layer | Protection | Tier |
| --- | --- | --- |
| L3/L4 for global external ALB and proxy NLB | Always-on infrastructure DDoS protection (absorbed at Google's edge) | Standard |
| L3/L4 for passthrough endpoints (regional external passthrough NLB, protocol forwarding, VMs with public IPs) | **Advanced network DDoS protection**: targeted detection and mitigation, per region | Enterprise |
| L7 (HTTP floods) | **Adaptive Protection**: ML baseline, alerts, attack signature, suggested rule | Full alerts and suggested rules with Enterprise; basic alerts otherwise |

**Adaptive Protection**:

- Enabled per security policy; applies to every backend service using the policy.
- Needs at least one hour of traffic to build a baseline; creating a new policy restarts training, so don't create policies during an attack.
- Alerts go to the Adaptive Protection dashboard, Cloud Logging and Security Command Center, with a confidence score and the impacted baseline rate (how much legitimate traffic the suggested rule would hit).
- Suggested rules are CEL expressions: apply them, ideally in preview first. **Auto deploy** uses a placeholder rule with `evaluateAdaptiveProtectionAutoDeploy()` and thresholds (confidence, load, absolute or relative QPS).
- Granular models per host or path reduce false positives. Behind a third-party CDN, set `userIpRequestHeaders` so the CDN isn't flagged as the attacker.

```bash
gcloud compute security-policies update web-pol --enable-layer7-ddos-defense
```

**Advanced network DDoS protection** (per region):

```bash
gcloud compute security-policies create ddos-euw1 --type=CLOUD_ARMOR_NETWORK \
  --region=europe-west1
gcloud compute security-policies update ddos-euw1 --region=europe-west1 \
  --network-ddos-protection=ADVANCED
gcloud compute network-edge-security-services create edge-svc-euw1 \
  --region=europe-west1 --security-policy=ddos-euw1
```

It needs a 24-hour training period for history-based mitigation; mitigation events appear in Cloud Logging and Security Command Center. Custom rules for passthrough endpoints go in a separate network edge security policy.

| Requirement | Choice |
| --- | --- |
| Detect HTTP floods and get a ready-to-deploy blocking rule | Adaptive Protection with Cloud Armor Enterprise |
| Protect a UDP service behind a regional external passthrough NLB | Advanced network DDoS protection in that region |
| Protect a global external ALB from SYN floods | Nothing to configure: always-on infrastructure protection |
| DDoS response team support and bill protection | Cloud Armor Enterprise Annual |

> **Exam trap.** Adaptive Protection is for L7 on Application Load Balancer backends. A passthrough Network Load Balancer is protected by advanced network DDoS protection, not by Adaptive Protection.

<!-- section: rate-limiting | objectives: 6.1.4 -->
## Rate limiting

| | Throttle | Rate-based ban |
| --- | --- | --- |
| Behavior | Requests above the threshold get the exceed action for the rest of the interval; conforming requests pass | Clients above the threshold get the exceed action for the interval **and** for `ban-duration-sec` |
| Threshold count | 1 to 1,000,000 per key | 1 to 10,000 per key |
| Interval (`interval-sec`) | 10, 30, 60, 120, 180, 240, 300, 600, 900, 1200, 1800, 2700, 3600 | Same |
| Exceed action | `deny(403/404/429/502)` (429 recommended) or redirect (`GOOGLE_RECAPTCHA`, `EXTERNAL_302`) | Same, plus optional `ban-threshold` and ban duration 60 to 3600 s |

**Keys** (`--enforce-on-key`): `ALL`, `IP`, `XFF_IP`, `HTTP_HEADER`, `HTTP_COOKIE`, `HTTP_PATH`, `SNI`, `REGION_CODE`, `TLS_JA3_FINGERPRINT`, `TLS_JA4_FINGERPRINT`, `USER_IP`, `ASN`. Up to three keys can be combined.

```bash
gcloud compute security-policies rules create 2000 --security-policy=web-pol \
  --expression="request.path.matches('/api/login')" --action=throttle \
  --rate-limit-threshold-count=100 --rate-limit-threshold-interval-sec=60 \
  --conform-action=allow --exceed-action=deny-429 --enforce-on-key=IP
gcloud compute security-policies rules create 2100 --security-policy=web-pol \
  --src-ip-ranges="*" --action=rate-based-ban \
  --rate-limit-threshold-count=1000 --rate-limit-threshold-interval-sec=60 \
  --ban-duration-sec=600 --conform-action=allow --exceed-action=deny-429 \
  --enforce-on-key=IP
```

| Requirement | Choice |
| --- | --- |
| Cap each client at 100 requests per minute, allow the rest | Throttle, key `IP` |
| Block abusive clients for 10 minutes after they exceed the limit | Rate-based ban, `ban-duration-sec=600` |
| Clients behind a CDN or proxy | Key `XFF_IP` or `USER_IP` with configured headers |
| Limit per API key sent in a header | Key `HTTP_HEADER` with the header name |
| Limit per user and per path | Combined keys (up to three) |

> **Exam trap.** Limits are enforced separately in each region where backends run and are approximate: rate limiting is for abuse mitigation, not exact quotas or licensing. A rate-based ban rule can't be changed back to throttle.

<!-- section: bot-management | objectives: 6.1.5 -->
## Bot management

Cloud Armor bot management integrates with **reCAPTCHA** on the global external Application Load Balancer:

| Mechanism | How it works | Use |
| --- | --- | --- |
| **Manual challenge** | Rule action `redirect` with type `GOOGLE_RECAPTCHA`; users who pass get an exemption cookie `recaptcha-ca-e` | Challenge suspicious traffic on `/login` |
| **Action tokens** | Application calls reCAPTCHA on a user action; Cloud Armor evaluates the token score (valid 30 minutes) | Websites, iOS, Android |
| **Session tokens** | reCAPTCHA sets a session cookie; Cloud Armor evaluates its score | Websites only |
| **Redirect 302** | Rule action `redirect` with type `EXTERNAL_302` to your URL | Send bots to an alternative page |
| **Request decoration** | Insert a custom header on an `allow` rule | Tag suspicious traffic for the backend |

```bash
gcloud compute security-policies update web-pol \
  --recaptcha-redirect-site-key=WAF_CHALLENGE_SITE_KEY
gcloud compute security-policies rules create 3000 --security-policy=web-pol \
  --expression="request.path.matches('/login')" \
  --action=redirect --redirect-type=google-recaptcha
gcloud compute security-policies rules create 3100 --security-policy=web-pol \
  --expression="token.recaptcha_session.score < 0.2" --action=deny-403
```

Use your own WAF challenge site key (otherwise a Google-managed key is used and you can't see its metrics). Token keys must be associated with the rule: a token issued with an unknown key is invalid. Mobile apps support action tokens only. Rate limiting can key on the exemption cookie (`recaptcha-ca-e`), the action token header (`X-Recaptcha-Token`) or the session cookie (`recaptcha-ca-t`).

| Requirement | Choice |
| --- | --- |
| Native mobile app must block bots without a visual challenge | Action tokens with score evaluation |
| Website login page under credential stuffing | Session or action tokens, deny low scores; challenge medium scores |
| Backend wants to decide itself | Allow with header insertion |

> **Exam trap.** Manual challenges and session tokens don't work in native mobile apps: only action tokens do.

<!-- section: threat-intelligence | objectives: 6.1.6 -->
## Google Threat Intelligence and Cloud Armor Enterprise

**Google Threat Intelligence** feeds are curated IP lists, used with `evaluateThreatIntelligence()`. They need **Cloud Armor Enterprise**. Actions: allow, deny, throttle.

| Feed | Content |
| --- | --- |
| `iplist-known-malicious-ips` | IPs known to attack web applications |
| `iplist-tor-exit-nodes` | Tor exit nodes |
| `iplist-anon-proxies`, `iplist-vpn-providers` | Open anonymous proxies, low-reputation VPN providers |
| `iplist-crypto-miners` | Crypto-mining sites |
| `iplist-search-engines-crawlers` | Search engine crawlers (often allowed) |
| `iplist-public-clouds`, `-aws`, `-azure`, `-gcp` | Public cloud ranges |
| `iplist-cloudflare`, `iplist-fastly`, `iplist-imperva` | Third-party proxy and CDN ranges |

```bash
gcloud compute security-policies rules create 500 --security-policy=web-pol \
  --expression="evaluateThreatIntelligence('iplist-known-malicious-ips')" \
  --action=deny-403
gcloud compute security-policies rules create 510 --security-policy=web-pol \
  --expression="evaluateThreatIntelligence('iplist-tor-exit-nodes', origin.user_ip)" \
  --action=deny-403
```

The optional second argument checks another IP (for example `origin.user_ip` behind a proxy), the third excludes addresses. **Named IP address lists** (`sourceiplist-*`) are deprecated in favor of these feeds.

**Cloud Armor tiers**:

| | Standard | Enterprise Paygo | Enterprise Annual |
| --- | --- | --- | --- |
| Billing | Per policy, rule and request | Per project per month, plus protected resources beyond two | Per billing account per month (12-month commitment), plus resources beyond 100 |
| WAF usage | Charged | Included | Included |
| Threat Intelligence, Adaptive Protection full alerts, advanced network DDoS, DDoS attack visibility | No | Yes | Yes |
| DDoS response team, DDoS bill protection | No | No | Yes |

Enroll a project in Paygo directly; for Annual, a billing administrator subscribes the billing account, then enrolls projects. Activation can take up to an hour.

> **Exam trap.** A rule using `evaluateThreatIntelligence()` fails without an Enterprise subscription on the project. "Block Tor exit nodes with minimal maintenance" is a Threat Intelligence feed, not a hand-maintained list of IP ranges.

<!-- section: key-points -->
## Key points

- Backend policies: ALB and proxy NLB backend services, WAF, rate limiting, bots. Edge policies: before the CDN cache, also backend buckets, basic attributes only. Network edge: passthrough endpoints, byte offset.
- Default rule at the lowest priority; preview mode logs without enforcing.
- WAF: CRS 4.22 rule sets, sensitivity 0 (opt-in) to 4 (default 4), tune by excluding signatures or request fields.
- Adaptive Protection: L7 ML detection, one-hour baseline, suggested rules with Enterprise. Advanced network DDoS: passthrough endpoints, per region, Enterprise.
- Throttle limits excess requests; rate-based ban blocks the client for a duration; keys include IP, XFF_IP, headers, cookies, JA3/JA4.
- Bots: reCAPTCHA challenge, action tokens (mobile), session tokens (web), 302, header insertion.
- Threat Intelligence feeds need Cloud Armor Enterprise.
