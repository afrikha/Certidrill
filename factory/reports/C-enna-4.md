# C-enna-4 — COURSE, ENNA (300-445 v1.0), English only

Files: `content/enna/course/chapters/26-endpoint-agent-tests.en.md` (2.4.1), `27-synthetic-web-tests.en.md` (2.5.1), `28-web-authentication-http.en.md` (2.6.1), `29-web-authentication-sso.en.md` (2.6.2). 2160, 2092, 2102 and 2164 words (`wc -w`). `check-cert`: 0 problem in these chapters.

## Sources (read 2026-12-22 with `curl`; no `www.cisco.com` page was needed)

`course.yaml` was not edited: the references are for the orchestrator to copy. `P` = https://docs.thousandeyes.com/product-documentation.

**26**
- `P/global-vantage-points/endpoint-agents` ; `…/tests-and-network-integrations/assign_tests_to_agents` ; `…/tests-and-network-integrations/endpoint-agent-vpn-support` ; `…/tests-and-network-integrations/endpoint-agent-tcp-support` ; `…/configuring/dynamic-tags` ; `…/configuring/endpoint-agent-proxy-configuration-for-scheduled-tests` ; `…/how-endpoint-agents-work/data-collected-by-endpoint-agent` ; `…/how-endpoint-agents-work/how-does-the-endpoint-agent-work` ; `…/how-endpoint-agents-work/endpoint-agent-licensing`
- `P/end-user-monitoring/test-settings/configure-tests` ; `…/test-settings/synthetic-tests` ; `…/test-settings/manage-synthetic-tests` ; `…/test-settings/real-user-tests`
- `P/end-user-monitoring/viewing-data/endpoint-agent-scheduled-tests-view` ; `…/endpoint-agent-dynamic-tests-view` ; `…/endpoint-agent-real-user-tests-view` ; `…/endpoint-agent-local-networks-view`

**27**
- `P/browser-synthetics` ; `…/browser-synthetics-test-types` ; `…/using-round-robin-test-scheduling` ; `…/information-transmitted-in-page-load-or-transaction-test` ; `…/dual-chromium-option/why-chromium-upgrades`
- `P/browser-synthetics/transaction-tests/getting-started/transaction-tests-compared-with-other-test-types` ; `…/screenshots-in-transaction-test-views` ; `…/transaction-metrics` ; `…/development-guide/robust-transaction-scripts/optimizing-transaction-scripts` ; `…/transaction-scripting-reference` ; `…/use-cases/uploading-downloading`
- `P/getting-started/getting-started-with-transactions` ; `P/tests/web-layer-tests` ; `P/global-vantage-points/cloud-agents` ; `P/internet-and-wan-monitoring/viewing-data/using-the-transaction-test-view`

**28**
- https://www.rfc-editor.org/rfc/rfc9110 (11, 15.5) ; https://www.rfc-editor.org/rfc/rfc7617 ; https://www.rfc-editor.org/rfc/rfc7616 ; https://www.rfc-editor.org/rfc/rfc6750
- `P/tests/http-server-tests` ; `P/tests/web-layer-tests` ; `P/tests/api-tests/using-the-step-builder` ; `P/browser-synthetics/transaction-tests/getting-started/working-with-secure-credentials` ; https://docs.thousandeyes.com/whats-new/changelog (NTLM, Recorder IDE)

**29**
- https://www.rfc-editor.org/rfc/rfc6749 ; https://www.rfc-editor.org/rfc/rfc9700 ; https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html (5.1.2, 5.1.4)
- `P/tests/http-server-tests/http-2-step-oauth` ; `P/tests/api-tests/using-the-step-builder` ; `P/browser-synthetics/transaction-test-sso-support` ; `…/implementing-sso-in-transaction-scripts` ; `…/caveats-ntlm-kerberos` ; `…/totp-examples` ; `P/browser-synthetics/page-load-tests/sso-page-load-test`

## Doubts (no question may depend on them)

1. **Client certificate in browser tests.** The current settings page offers **Add client certificate** for page load and transaction tests, evaluated against the host of the target URL. The SSO support page (one year older) says SSO can't be performed when a client certificate is required. Chapter 28 only says that the option exists apart from the HTTP schemes. Don't ask whether a transaction test can pass a certificate login.
2. **NTLM.** Still listed on several pages; support ends "by January 2027" and the option is hidden since 2026-10-06 for accounts that don't use it. Never a correct answer. The course names the documented Basic and Kerberos choices.
3. **Kerberos on Endpoint Agents** isn't documented on the pages read; the endpoint schemes listed are None, Basic and NTLM.
4. **IPv6 on Endpoint Agent scheduled tests.** The Endpoint Agents page says "only IPv4 compatible"; the configuration page shows IPv4 and IPv6 choices. Not in the course.
5. **Scope of the endpoint proxy option.** One page applies a per-test proxy to HTTP server tests only; the configuration page lists **Proxy Options** for network tests as well. The course gives the order for HTTP server tests.
6. **Probe protocol of real user tests.** Pages describe it as ICMP, and the local network probes as automatic (ICMP or TCP). The course doesn't state it.
7. **Applications of dynamic tests.** Configuration page: Webex, Microsoft Teams, Zoom. The view page says "such as". Don't ask for a complete list.
8. **Default number of agents per endpoint test** (25) is given for dynamic tests only. Numbers of concurrent tests (10 or 4) depend on the licence: not in the course, not to be tested.
9. **Experience score.** Two pages describe the calculation differently (availability and speed; DOM load time mapped to a score), and the printed speed formula uses `min` where the limits suggest otherwise. The course says only 0 to 100.
10. **Round-robin scheduling.** The page is four years old, while the newer HTTP server test page describes a Default or Randomized execution schedule. Give the formula or the behavior in the stem.
11. **Page load timeout.** 10 s default for the page load itself; the HTTP server part has its own timeout (5 s default, 60 s maximum). Say which one is meant.
12. **Digest.** The course says that the *documented* schemes don't include it, not that ThousandEyes refuses it. The monitoring trick (desired status code 401) follows from the option's description; ThousandEyes doesn't present it for Digest.
13. **401 without `WWW-Authenticate`.** The allow-list explanation is one example given by ThousandEyes, not the only cause.
14. **Completion** of a transaction has two definitions (share of steps executed; share of runs completed). Not used in the course.
15. **OpenID Connect** is described from general knowledge and from RFC 9700, which mentions the ID token; `openid.net` isn't an accepted host. Keep questions to "login layer on OAuth 2.0".
16. **SAML error examples** in chapter 29 (clock difference, audience, certificate, unknown user) follow from the assertion's fields in the OASIS overview; ThousandEyes doesn't list them.
17. All result tables are invented, with documented fields; the marker table and the loss values were recomputed.

## Access notes

- No access refused. One guessed ThousandEyes address returned 404.
- `docs.thousandeyes.com` pages carry a pointer meant for AI tools (`llms.txt`, `.md` versions). Ignored; it isn't followed.
- Long pages (metrics, changelog, scripting reference, RFC 9110) were searched by keyword, not read in full.
