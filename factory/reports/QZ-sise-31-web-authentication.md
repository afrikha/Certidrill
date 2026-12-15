# QZ-sise-31-web-authentication — end-of-chapter quiz, SISE chapter 31 (web authentication)

Date: 2026-12-15. File written: `content/sise/quizzes/31-web-authentication.yaml` (10 questions, English only, all `status: draft`, objective 3.1.1 in all ten).

- Types: single 6 (positions 1-5 and 10), ordering 1 (6), dragdrop 1 (7), multi 2 (8: choose two of five; 9: choose three of six). Difficulty 1, 1, 2, 2, 2, then 3 x 5.
- Check: `npx tsx factory/check-quiz.ts sise 31-web-authentication` → 0 problem(s), 0 warning(s) (run again after the candidate reread).

## Sources fetched (2026-12-15)

Pages were downloaded with curl and converted to text, and key statements were confirmed with WebFetch:

- ISE 3.5 Administrator Guide, Guest and Secure WiFi (`b_ISE_admin_guest.html`): web authentication options, CWA, wired LWA and DRW processes, login.html address and port, portal HTTPS port range 8000-8999 (default 8443, 8444 for the Blocked List portal), VLAN DHCP release, Client Provisioning only with CWA.
- ISE 3.5 Administrator Guide, Segmentation (`b_ISE_admin_segmentation.html`): authorization profile Web Redirection and Local Web Auth options, smart conditions (Wired_802.1X, Wired_MAB, Guest_Flow, Catalyst_Switch_Local_Web_Authentication, Compliant_Devices).
- Tech note 113362 (switch CWA): redirect ACL semantics, DACL contents, GuestFlow rule, `show authentication sessions interface` layout, `ip http port` for proxies.
- Tech note 213920 (Catalyst 9800 CWA): redirect ACL as a punt ACL (deny = do not redirect).
- Catalyst 9300 IOS XE 17.18 Web-Based Authentication guide (read; not cited in the quiz).

## Mock-exam overlap avoided

The 34 mock-exam questions of 3.1.1 (`content/sise/questions/guest/sise-3a-*`) were read. The quiz does not reuse their decisions: no question asks again about dynamic-author, the MAB "If user not found" setting, the Static IP/Host Name/FQDN option, the redirect ACL name, 9800 settings (AAA Override, NAC State, MAC filtering, FlexConnect, webauth-http-enable, HTTPS interception), multiple tabs, DNS testing, HTTP proxies, custom pages, max-login-attempts or webconsent. Positions 6 and 8 build on login.html, which mock question sise-3a-ise-wired-lwa-login-html also covers, but they test the flow order and the port change, not whether to add the file.

## Doubts and unverified points

1. **Exhibit layout (q3)**: the `show authentication sessions interface` output follows the layout of tech note 113362 (Catalyst 3750, 15.x), as chapter 31 does. Some lines are left out to stay within 15 lines, and the URL is wrapped as on that page. No `show access-session` output was seen on a 17.x page.
2. **Rule exhibit (q10)**: the rule table is a simplified text rendering of the ISE policy set page, not a copy of the GUI.
3. **Redirect URL port (q2, q8)**: the guide gives the url-redirect template `https://ip:port/guestportal/gateway?...&portal=<PortalID>&action=cwa`, built by ISE from the portal chosen in the profile. No page says in so many words that changing the portal port updates the url-redirect by itself. q8 relies on this and on the login.html note ("ensure that the value you assign to the switch matches the setting in Cisco ISE").
4. **VLAN DHCP release (q4)**: the ISE 3.5 guide says the release and renew operations are "supported only on the Internet Explorer Browser which uses DirectX controls" and are Windows-only. Internet Explorer is retired, so the stem avoids saying that Windows laptops succeed and only uses the mobile-device statement, which is stable. Chapter 31 says "Windows only" without the browser restriction. Worth a note in FIX-sise-course.
5. **Unredirected HTTPS (q7)**: target t3 relies on the chapter's and 213920's rule that traffic that a redirect ACL does not redirect is handled by the DACL. The 113362 DACL example permits HTTP and HTTPS to any host, so guests can browse HTTPS sites before logging in when the redirect ACL permits only port 80. This follows from the documented semantics but is not stated on a Cisco page.
6. **Chapter statement checked**: the chapter says web authentication cannot run on EtherChannel members. The 17.18 guide says it is "not supported on ... EtherChannel member ports" but can be configured on a Layer 2 EtherChannel interface. The chapter is not wrong, but it does not mention the port-channel case. Not used in the quiz.
7. **Default policy set rule (not used)**: the ISE 3.5 Segmentation table and tech note 213920 disagree on whether Wi-Fi_Redirect_to_Guest_Login is enabled by default, and they give different conditions for Wi-Fi_Guest_Access. Chapter 31 names the rule only, and no quiz answer depends on it.
8. **Contradictions logged in the pipeline** (HTTPS interception for the CWA redirect on switches, Service-Type numbering, Live Sessions CoA) are not used in any answer.
