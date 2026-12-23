# Q-wlcor-5a — 44 questions, domain `clients` (350-101 WLCOR v1.0), English only

Date: 2026-12-23. Files: `content/wlcor/questions/clients/wlcor-5a-*.yaml`, all on objective 5.1.1.

- Types: single 32, multi 7, dragdrop 3, ordering 2. Difficulty: 11 easy, 22 medium, 11 hard. 19 questions have an exhibit (15 lines at most).
- Correct positions of the `single` questions: 8 each for a, b, c and d. The correct answer is the longest option in 8 of 32.
- Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-5a-` → 44 files, 0 problem(s).

## Sources read (2026-12-23)

`www.cisco.com`, with WebFetch (extracts and paraphrases: check the wording before quoting):

- 17.18 configuration guide: `m_secure_ldap`, `m_aaa_dead_server_detection`, `m_radius_server_load_balancing`, `m_radius_realm`, `m_nas-id`, `m_authc_and_authz_between_multiple_radius_servers`, `m_wireless-aaa-authentication-survivability-cache`, `m_interim-accounting`, `m_acct_ewlc`, `m_radius-call-station-identifier`, table of contents
- `c9800-best-practices.html` (characters 100,000 to 300,000), `wpa3-dg.html`
- Notes 213919 (802.1X), 222721 (EAP-TLS), 216744 (LDAP), 222537 (RADIUS DTLS), 222920 (RADIUS MTU), 213970 (client problems), 213921 (FlexConnect authentication)

`documentation.meraki.com`: RADIUS with WPA2-Enterprise, EAP-TLS, RADIUS proxy, RadSec, change of authorization, 802.1X failure alert, RADIUS troubleshooting (two pages), RADIUS 2.0, failover and retry, access control, WPA3, local authentication, connection loss, client configuration.

RFC 2865, 3579, 3748, 4851, 5216, 5281, 9930 (first 100,000 characters of the long ones).

## Doubts

1. **Wrong shared secret: pages in disagreement.** RFC 3579 says that a packet with a wrong Message-Authenticator is silently discarded. The Meraki page "Troubleshooting MR RADIUS" lists a wrong secret among the causes of an **Access-Reject**. `discarded-by-integrity-check` shows the server log in the exhibit, so it doesn't depend on this. No question asks which of the two symptoms a wrong secret gives.
2. **Default fragmentation of RADIUS.** Note 222920 gives 1396 bytes, and 1376 in one example. `fragments-dropped-by-firewall` uses a request of 1440 bytes, above both values, and shows the two fragments.
3. **Realm.** The guide doesn't say in one sentence how a realm is linked to a method list: its examples give the list the name of the realm. `realm-without-match` only uses the three documented results (match, no match, no realm).
4. **FlexConnect and change of authorization.** Note 213921 says that it isn't supported with local authentication; the note was tested on 17.3.4. No 17.18 page was found that says otherwise. Used in `flex-local-authentication`: to check again in the correction pass.
5. **Survivability cache.** New in 17.18.1. The page doesn't explain the order of the method lists: no question on it.
6. **Meraki RADIUS timers.** The "RADIUS 2.0" page shows defaults only in pictures, and the failover page concerns splash pages (2 seconds, three tries): no question on these values.
7. **Default RADIUS ports in the cache chapter** (1814 for authentication in the extract): probably an error of the page, not used.

Close to other batches, to compare in the correction pass: `repeaters-on-radius-server` with `wlcor-3b-radius-clients-to-declare`; `timeout-new-tablets` with the 5c questions on server trust; `ldap-lists-for-dot1x` and `directory-without-clear-password` with batch 5b (local EAP), which had no file yet.

## Access

- Every `www.cisco.com` page was fetched alone in its message, never with `curl`. Two addresses that I guessed answered 404; the table of contents gave the right one.
- No page refused access, and none that I read addressed an instruction to an AI.
- No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

`51-external-authentication`:

- Section `server-failure`, "A wrong secret therefore looks like a dead server, not like an Access-Reject", and the key point "A wrong shared secret gives silence, not an Access-Reject." Right according to RFC 3579 (https://www.rfc-editor.org/rfc/rfc3579.html, section 3.2), but the Meraki page lists the wrong secret under Access-Reject (https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/MR_RADIUS_Troubleshooting). Limit the sentence to a server that follows the RFC, and mention the difference.
- Same section, dead criteria: add that **both** values must be reached and that only retransmissions count (`m_aaa_dead_server_detection`), and that a server that answers while its directory is down stays "alive" (best practices).
- Section `wlc-radius`: to add, because questions use them: `ip radius source-interface` in the server group and its effect on fragmentation (note 222920); `load-balance method least-outstanding`, disabled by default, not for central web authentication (`m_radius_server_load_balancing`); a separate authorization list, both servers must accept (`m_authc_and_authz_between_multiple_radius_servers`); NAS-ID and realm in the wireless AAA policy (`m_nas-id`, `m_radius_realm`); `no accounting-interim` (`m_interim-accounting`); the survivability cache (`m_wireless-aaa-authentication-survivability-cache`); FlexConnect local authentication: the access points are the RADIUS clients (note 213921).
- Section `ldap`: the search must return exactly one entry (`m_secure_ldap`).
- Section `dashboard`: "RADIUS over DTLS" needs the shared secret `radius/dtls` (note 222537); the identity `meraki_8021x_test` in the server log is a normal test (page of the 802.1X failure alert); a change of authorization is accepted only from a configured server (page on CoA).

`64-connection-failures`: "`EPM Vlan PLUG-IN Status: Conflict`" for a VLAN missing on the controller. My reading of note 213970 gives "Activate Failure" for the VLAN too, like C-wlsi-8 (https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213970-catalyst-9800-wireless-controllers-commo.html).
