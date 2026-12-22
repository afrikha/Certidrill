# Q-ssca-4e — QUESTIONS, SSCA (300-740 v2.0), domain access, 2026-12-22

## Result

- 41 questions in `content/ssca/questions/access/`, prefix `ssca-4e-`: 4.6.3 = 14 (`bb-`), 4.6.4 = 27 (`cb-`).
- Types: 30 single, 7 multi, 3 dragdrop, 1 ordering. Difficulty: 10 easy, 21 medium, 10 hard. 16 questions have an exhibit.
- `CERT=ssca npx tsx factory/validate.ts --prefix ssca-4e-` → 0 problem(s); `content:validate` → 0 problem(s), 0 warning(s).
- Singles: right answer a 7, b 8, c 8, d 7; the right answer is the longest option (or tied) in 8 of 30.

## Sources (read 2026-12-22)

- Cisco Secure Access help, `https://securitydocs.cisco.com/docs/csa/olh/<number>.dita`, read as raw text with curl and its own User-Agent: comparison, requirements, browser-based settings, portal, SSH and RDP, enforcement modes, ZTA profiles, DNS steering, trusted networks, network locations, enrollment and unenrollment, timeouts, logs, universal ZTNA, network requirements.
- RFC 9114 (rfc-editor.org), and RFC 9000, 9298, 9484 in the text copies downloaded for C-ssca-7.
- www.cisco.com: one WebFetch, alone in its message (Secure Access data sheet: "Utilizes QUIC and MASQUE protocols").
- No access was refused. No instruction addressed to an AI was seen.

## Doubts and choices

- **HTTP/2 when QUIC is blocked:** still on no accepted page. `cb-quic-firewall-rule` gives the behavior in the stem; its answer rests on the requirements page (TCP and UDP 443 for `*.zpc.sse.cisco.com`, TCP only for `*.ztna.sse.cisco.com`). These domain names can change: reread before publication.
- **`cb-nested-recovery`** and **`cb-stream-loss`** test the RFCs, not a statement about the product.
- **`cb-cached-verdict`:** the cache exists from Secure Client 5.1.17 (desktop); the stem says "a recent version". The one-minute value is on Cisco's page.
- **`cb-uztna-enforcement`:** the page describes the first option as enforcement "only for on-premises users", and in the next words as resources that a user "should be able to access only from an on-premises location". The stem speaks of enforcement only and says nothing of remote access to MES.
- **`cb-ad-site`:** the answer (connector addresses in the right AD site) is Cisco's sentence. The page also says that a tunnel shows a CGNAT address.
- **`cb-idle-session`, `cb-udp-timeout-changed`:** the timeouts are documented values; in the second question the exhibit gives them, and the deciding fact is IPS or file malware scanning.
- **Not tested, pages unclear or in conflict:** wildcards that "represent only one token" and also cover "all subdomains"; internet steering for "all" destinations on mobile devices (two pages disagree); the 30-minute limit of browser-based sessions (another page says that browsers manage the timeouts); the single trusted network rule on macOS; flow event names.
- **Close to other batches, with other decisions:** `cb-mode-multi-app` (multi-app mode) and `ssca-3b-most-specific-resource` (default mode) have opposite results on purpose, and each stem names the mode; `bb-two-locations` (browser-based: one resource per location) and `ssca-4c-one-name-two-sites` (client-based: one resource) also; `cb-unenroll-effects` (effects of the console action) and `ssca-2a-zta-permanent-removal` (full procedure). Three drafts were replaced because batch 3b already tests the same decision (default mode, authentication interval, dependent application).

## Chapter to complete / correct

`49-zero-trust-access`: no wrong sentence found. Facts tested here and absent from the chapter (`N` = page number in the address above):

- "**Validate Application Certificate** | Checks the server's certificate | Enabled by default": add that **Decrypt Traffic** on the resource disables it. Add **Disable range header** to the same table. Source: 120594.
- "Then:" list of the browser-based section: add a public CA certificate for unmanaged devices (119979), and one private resource per location when the application runs in several sites (120582).
- "**Application Portal.** One page lists the resources": add that the portal must be set to **Online** (119991).
- "The session needs WebSocket on port 443 [...] RDP in the browser has no file upload.": complete with the text clipboard (119988).
- "**Steering** decides which traffic the client **intercepts**": add the enforcement modes that select the resource before the rules: most specific match by default, multi-app match on request (120500, 122247, 122250).
- "An exclusion is useful with a wildcard": add exceptions inside an exclusion for internet steering (118721), and the implicit subdomain wildcard of iOS (121577).
- "**Traffic steering** and **DNS steering**": add that the destination is created outside the profile and attached to it, and that a connector group doesn't resolve names with an underscore, so SRV names need a DNS server (160147).
- "The right of the user to **pause** ZTA.": separate settings for private and internet access (118732).
- "The behavior on a **trusted network**": one valid trusted server is enough, name in DNS and TLS certificate (168411). Add network location objects (170963), captive portal detection (147559) and universal ZTNA with Threat Defense (172366, 130543).
- "| Client-based ZTA | **UDP 443** (QUIC) and TCP 443 |": add the domains (118990).
- "## Troubleshooting": add the cached blocked verdicts (172798), the idle timeouts and their automatic reconnection (120002, 120008, 120009), the logs for internet destinations (140159), the reading of browser-based flow records (122370) and the Active Directory site behind connectors (140157).
- "**Enrollment** ties a device and a user": add the effects of **Unenroll ZTNA** (130071), and access to a SaaS application through a private resource and a connector group (120829).
