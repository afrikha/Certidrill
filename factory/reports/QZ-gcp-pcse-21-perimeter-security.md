# QZ-gcp-pcse-21-perimeter-security

Quiz: `content/gcp-pcse/quizzes/21-perimeter-security.yaml` — 10 questions (8 single, 2 multi at positions 7 and 10), objectives 2.1.1–2.1.7 all tested. `npx tsx factory/check-quiz.ts gcp-pcse 21-perimeter-security` → 0 problem(s), 0 warning(s).

Facts checked on docs.cloud.google.com / cloud.google.com on 2026-12-01: NGFW tiers (pricing page: geolocation and FQDN objects are Standard), Public NAT precedence of external IPs, Cloud DNS best practices (Shared VPC zones in host project), Cloud Armor Enterprise Paygo vs Annual, API key application restrictions, IAP signed headers, TLS inspection limitations, Cloud Armor rule evaluation, SWP PSC service attachment mode, firewall endpoints, IPS overview.

## Chapter issues (chapter not edited)

- **Cloud NAT exam trap** ("A VM with an external IP never uses Cloud NAT"): the Public NAT page says the external IP takes precedence only for the interface's primary internal address; alias IP ranges on that interface can still use Public NAT. Suggest "the primary address of a VM with an external IP never uses Cloud NAT".
- **Cloud Armor evaluation order**: the chapter says rules are evaluated from the lowest number up. The security policy overview adds an exception: for requests with a body, header-based rules are evaluated first, so a lower-priority allow rule on the header can let the header through while a WAF rule blocks the body. Worth an Exam tip.
- **Secure Web Proxy PSC mode**: not detailed in the chapter. The doc says PSC service attachment mode needs explicit routing mode (next hop isn't supported), a PSC endpoint in each consumer network, and rules can't match on source IP addresses.
- **Layer 7 inspection**: the IPS overview names hierarchical and global network firewall policies for Layer 7 rules and doesn't mention regional network firewall policies; the chapter says "firewall policies" generally. Consider stating global network or hierarchical.
- **API keys**: the console and gcloud now require at least one API restriction to create a key (Manage API keys page); the chapter could mention it.

## Doubts / not verified

- Q10: I didn't find a documented limit on the number of VPC networks associated with one firewall endpoint (the doc only says an endpoint can be attached to "one or more" networks). The 40-network design assumes no lower limit.
- Q7: the claim that HTTP/1.1 TLS traffic to another region is inspected relies on the rule and endpoint being in the source VMs' zone (inferred from the endpoint/association model, not stated in one sentence).
- Q4: DDoS response support eligibility also requires a DDoS posture review for subscriptions after 2024-09-03; the question states Premium Customer Care only, which the explanation mentions.
