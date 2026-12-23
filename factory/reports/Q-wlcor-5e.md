# Q-wlcor-5e — QUESTIONS, WLCOR (350-101 v1.0), domain `clients` (2026-12-23)

44 questions in `content/wlcor/questions/clients/`, prefix `wlcor-5e-`, all on 5.5.1 (guest networking).
Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-5e-` → 44 files, 0 problem(s). `content:validate`: 0 problem, 0 warning.

| Item | Result |
|---|---|
| Types | single 32, multi 7, dragdrop 3, ordering 2 |
| Difficulty | easy 11, medium 23, hard 10 |
| Exhibits | 17 questions |
| Right answers of the singles | a 8, b 8, c 9, d 7 |
| Correct option strictly the longest | 9 of 32 singles |

Subjects on the Catalyst 9800: central web authentication 12, foreign and anchor controllers 14, lobby ambassador 2. On the Meraki dashboard: splash pages, sponsors, walled garden and central web authentication with ISE, 16.

## Sources read (2026-12-23)

- www.cisco.com with WebFetch, which returns extracts. 17.18 configuration guide: central web authentication, wireless guest access (first 100,000 of 102,825 characters), guest user accounts, lobby ambassador account. Best practices guide (characters 100,000 to 200,000). Notes 213920 (CWA), 220852 (troubleshoot CWA), 216500 (CWA with anchor), 226071 (foreign-anchor traffic flow), 213912 (anchor), 222243 (wired guest, only for the layout of the client summary).
- documentation.meraki.com with curl: splash page overview, traffic flow and troubleshooting, details, frequency (two pages), RADIUS with a sign-on page, custom-hosted page, click-through, self-registration, sponsored guest, CWA with ISE, access control, CoA on access points, user accounts, SSID modes, NAT mode, tunneling, client isolation, Deny Local LAN (the last seven are background only).
- RFC 8110 with curl (no authentication: abstract and security considerations).

## Doubts and choices

1. **CoA with an anchor** (doubt in C-wlcor-7): note 226071 says that the foreign controller receives it. No question depends on this.
2. **Anchor priority**: the numbers aren't tested. `anchor-share-load` uses the words Primary and Secondary of note 226071, which also says that anchors with the same priority share the clients in turn.
3. **CoA client missing** (`coa-from-second-node`): the guide says to add the ISE address as a dynamic authorization client. No page read says in words that the controller ignores a request from another address, so the stem states it.
4. **CWA client in `Associating`** (`anchor-client-associating`): note 216500 describes this case. The exhibit is shortened, and the line "(no entry for this client)" isn't device output.
5. **Anchor and foreign states** (`anchor-run-on-foreign`): the exhibit joins two controllers in one table. The states and roles were read in notes 226071 (wireless) and 222243 (wired guest).
6. **TCP segment size** (`anchor-some-sites-fail`): from note 226071. The figure of 1,385 bytes isn't in the question.
7. **ACL on the access point** (`inverted-acl-on-ap`): the inversion is documented. The extract of the access point is my own, derived from the ACL of the controller.
8. **Controller disconnection behavior** (`cloud-unreachable-two-ssids`): the two Meraki pages agree on the defaults for click-through and sign-on. They word "Restricted" differently (clients that already passed the page, or clients already associated), so the visitor is new.
9. **DNS lines in the redirect ACL**: the exhibit contains them. No question on a missing DNS line, or on port 443.
10. **Lobby ambassador**: not in chapter 56. The two questions rest on the 17.18 guide.

## Overlap

- Batch 5b: OWE, local web authentication and `webauth-http-enable` are tested there. `syn-without-answer` diagnoses the same missing service from a capture, in central web authentication. `dd-web-methods` compares the methods only.
- Batch 5a: `coa-behind-balancer` (dashboard, 802.1X) is close to `coa-from-second-node` (controller, second ISE node). To compare in the correction pass.
- Batch 5d: a draft on the tunnel to an MX concentrator was replaced, because `central-exit-for-ssid` tests the same decision.
- SISE: web redirection is tested from the ISE side. The scenarios here are different, and `portal-returns-second-accept` starts from the messages seen by the controller.

## Access

One 404 on www.cisco.com (a guessed address of note 216500, then found by search) and one on developer.cisco.com. No refusal, no instruction addressed to an AI. Each WebFetch of www.cisco.com was alone in its message, no curl on that site. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

`56-guest-networking`: no sentence to correct. It could add these points, which the batch tests:

- Section "who-does-what", after the case: before the login, the foreign controller already shows `Run` while the anchor shows `Webauth Pending`; a client in `Associating` on the foreign isn't exported yet. Sources: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html and https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216500-catalyst-9800-central-web-authenticati.html
- Section "anchor", sentence "Several anchors can be listed with a priority.": anchors with the same priority share the guests in turn (note 226071). A black hole VLAN on the foreign controller prevents a local exit (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html).
- Section "cwa-9800": the only certificate that the browser sees is the one of ISE (https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213920-central-web-authentication-cwa-on-cata.html).
- Lobby ambassador accounts (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_lobby_admin.html).
- Section "meraki-splash": controller disconnection behavior, Session-Timeout before the splash frequency, authorization of self-registered accounts, RADIUS requests sent by the cloud for a sign-on page, firewall rules ignored before sign-on with "allow non-HTTP traffic", access to ISE after the login. Sources: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Configuration_Guides/Splash_Page_Configuration/Splash_Page_Overview , https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/MR_Splash_Page/Splash_Page_Traffic_Flow_and_Troubleshooting and https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/CWA_-_Central_Web_Authentication_with_Cisco_ISE
