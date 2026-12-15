# FIX-sise-course (part 2): chapters 26, 27, 31, 32, 33, 41, 42 and 43 and their quizzes

Date: 2026-12-15. Scope: `content/sise/course/chapters/{26-trustsec,27-policy-sets-authorization,31-web-authentication,32-guest-access,33-sponsor-guest-portals,41-profiler-services,42-profiler-probes,43-coa-endpoint-identity}.en.md` and the quizzes with the same ids. No file was created or deleted. Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged.

Checks:
- `npm run -s content:validate -- --cert sise`: 681 files, 0 problems, 0 warnings. Course: 23 chapters, 0 problems. Quizzes: 22 files, 0 problems, 0 warnings.
- `npx tsx factory/check-cert.ts sise`: referential OK, course problems 0.
- `npx tsx factory/check-quiz.ts sise <chapter>` for each of the 8 quizzes: 0 problems, 0 warnings.

Sources: WebFetch on www.cisco.com. curl returns 403 on www.cisco.com. The ISE 3.5 Asset Visibility and Maintain and Monitor chapters are truncated in HTML, so their chapter PDFs were fetched with WebFetch and read with pdftotext.

## Changed files

- `26-trustsec.en.md`:
  - **`cts authorization list`.** Two Cisco pages disagree. The 17.18 command reference gives the syntax `cts authorization list server_list` with the example `cts authorization list MLIST`. The 17.18 TrustSec configuration guide writes `cts authorization list network cts-mlist`. The exhibit keeps the form from the command reference, and the command table now names both forms. No answer depends on which one is right.
  - The command reference says the authorization list applies only to the seed device; non-seed devices get the server list from their peer. This is now in the text, the troubleshooting table and the key points.
  - The `cts refresh policy` row now reads `cts refresh policy peer` / `cts refresh policy sgt`, as in the configuration guide's syntax.
  - PAC-less: the device ID is what downloads the environment data; no IPv6; at most two ISE servers.
  - New matrix row: SGACLs are stateless ("SGACL provides stateless access control"), so replies are checked against the reverse cell. QZ-26 asked for this.
  - Sources: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/command_reference/b_1718_9300_cr/cisco_trustsec_commands.html, https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/cts/b_1718_cts_9300_cg/cisco_trustsec_overview.html, https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/cts/b_1718_cts_9300_cg/configuring_security_group_acl_policies.html
- `quizzes/26-trustsec.yaml`:
  - Q4: the stem now says SW1 is the seed device.
  - Q4 option a: the old text ("replace pac key with key", PAC-less) was replaced. The 17.18 PAC-less restrictions say the credentials command is "the only parameter needed" to download environment data, so option a could have been read as correct. The new option is "re-enter cts credentials in global configuration mode", which is clearly wrong.
  - Q4 option c: `cts refresh policy sgt`.
  - Q4 reference: the PAC-less tech note was replaced by the 17.18 TrustSec command reference.
  - Sources: same as above.
- `27-policy-sets-authorization.en.md`:
  - **Filter-ID.** The 17.18 guide says Filter-Id supports only numbered IP ACLs in the ranges 1-199 and 1300-2699: `.in` is ingress, `.out` egress, and a value without a suffix is applied outbound. A switch marks the user unauthorized when the ACL is not configured. The ISE `.in` note is kept. The exam tip and key points now speak of a number.
  - **First-match authorization.** It is still taught, but anchored to the guide's flow. The rules are "checked and matched" in table order. Global exceptions are evaluated only "if no match is found" in the local ones, and standard rules only if no global exception matches.
  - **Continue.** It now follows the guide's explicit list: possible for PAP/ASCII and MAB, not possible for PEAP, LEAP, EAP-FAST, EAP-TLS or RADIUS MS-CHAP. The chapter says that other passages disagree about EAP-TLS and EAP-MD5. The earlier claims about CHAP, EAP-MD5 and EAP-TLS were removed.
  - **Identity source sequence.** The text no longer relies on either wording of the stop rule. It states the guide's rule that a user in more than one external database fails.
  - **Default policy set rules.** The status and conditions of the two Wi-Fi guest rules were removed, because the guide's tables disagree on them.
  - `NetworkAccess.AuthenticationIdentityStore` is now written in the guide's notation.
  - Sources: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/sec/b_1718_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html, https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_segmentation.html
- `quizzes/27-policy-sets-authorization.yaml`: in Q10, target r1 is now an employee who does not match the Monitor Only rule. Its answer is still STAFF_FULL, but it no longer depends on evaluation continuing after a Monitor Only rule, which the guide does not state. The explanation and the explanation for the contractor item were updated. Source: the Segmentation page above.
- `31-web-authentication.en.md`:
  - **HTTPS interception.** The 17.18 guide says "HTTPS traffic interception for central web authentication redirect is not supported". `ip http secure-server` was removed from the CWA configuration. The table row now says the redirect ACL permits TCP 80 only, and that the old tech note 113362 permits 443. `ip http secure-server` now appears under switch LWA, where the ISE guest chapter requires it.
  - **Native web authentication types.** The 9300 guide lists webauth, consent and webconsent. `authbypass` was not found on the 9300 page and was removed; it is a Catalyst 9800 parameter-map type.
  - **Ports.** Web authentication is not supported on trunk ports, dynamic trunk ports or EtherChannel member ports, but it can be configured on a Layer 2 EtherChannel interface. SISF device tracking is required.
  - **VLAN DHCP Release.** Windows devices only, not mobile devices, and tied to Internet Explorer, which is retired.
  - The URL Redirect line of the `show authentication sessions` exhibit is now wrapped as on tech note 113362. The layout was checked against that note.
  - The troubleshooting row about certificate warnings now names the wireless controller cases (from 213920).
  - Sources: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/sec/b_1718_sec_9300_cg/configuring_web_based_authentication.html, https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_guest.html, https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/113362-config-web-auth-ise-00.html, https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213920-central-web-authentication-cwa-on-cata.html
- `32-guest-access.en.md`:
  - VLAN DHCP Release: Internet Explorer limit and the note on mobile devices.
  - Guest type changes: the chapter now gives both statements of the guide. Changes apply to existing accounts, but Maximum Access Time changes do not, and the maximum devices setting affects only new accounts. Logged-in guests see changes after logging in again.
  - License: guest access and sponsor services are in Essentials, as on the licensing page.
  - Sources: the ISE 3.5 Guest page above, https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_licensing.html
- `33-sponsor-guest-portals.en.md`: the VLAN DHCP Release row now adds Windows only, Internet Explorer and the manual renew on mobile devices. Source: the ISE 3.5 Guest page above.
- `41-profiler-services.en.md`:
  - **Endpoint Owner Directory.** The Deployment chapter places it under Light Data Distribution: ownership changes only after a successful RADIUS authentication on another PSN. "Enabled by default" was removed because it was not seen.
  - The Endpoint Delete exception action is quoted from the guide.
  - Sources: https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_deployment.html, https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_asset_visibility.html (PDF of the same chapter)
- `42-profiler-probes.en.md`:
  - **RADIUS probe default.** The chapter now follows the ISE 3.5 Asset Visibility wording: "running by default, even for systems not configured for Profiling Service", for Context Visibility and purge tracking. No non-accepted source is used.
  - The undocumented per-port `no device-sensor accounting` was removed.
  - The DNS Timeout and the SNMP Query fields (Retries, Timeout, Event Timeout) were confirmed in the 3.5 Deployment chapter's Profiling Configuration list and are kept.
  - Sources: Asset Visibility PDF and Deployment chapter above.
- `43-coa-endpoint-identity.en.md`:
  - **Profiler CoA.** The use cases were rewritten as a list. The list quotes the Endpoint Delete exception action ("deleted from the system in the Endpoints page, or reassigned to the unknown profile from the edit page"). It adds the CoA when the static assignment flag is set to true on a dynamic endpoint whose group changes.
  - The exemption row now reads "static assignment is already true".
  - **Live Sessions guidance.** Do not use reauthentication to restrict access (use shutdown). After a reload without Accounting Stop, act on the most recent session.
  - **ANC.** The ANC Status values are given, and the chapter now covers the failure when the session lacks the IP address, MAC address or session ID, with the error text.
  - "ISE still records the policy they would match" now says that the profiling service computes the matched profile, as the guide does.
  - Sources: Asset Visibility PDF above, https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_maintain_monitor.html (PDF of the same chapter)

Quizzes 31, 32, 33, 41, 42 and 43: checked against the chapter fixes, no change needed. Quiz 43 Q5, Q7, Q9 and Q10, and quiz 26 Q10, now rest on sentences the chapters teach.

## Not confirmed / left as is

- **First-match authorization (ch27).** No ISE 3.5 page says "first match" for standard authorization rules in so many words. The flow's "if no match is found" wording covers exceptions only. The behaviour is kept, because it is the profile's classic trap and many bank and quiz questions rest on it. A human reviewer should decide whether that is enough.
- **`cts authorization list` syntax (ch26).** The command reference and the configuration guide disagree (see above). The chapter shows both, and no quiz answer depends on the keyword.
- **Default policy appended to a cell (ch26).** The ISE 3.5 guide says the device appends the default policy. The 17.18 overview says traffic that matches a cell but not its SGACL is allowed (HW-Permit). The chapter keeps the ISE wording. No answer in quiz 26 depends on it, because every cell ends with its own Deny IP.
- **Endpoint Owner Directory default state (ch41).** Not stated on the fetched Deployment text; removed.
- **Chapter length.** Chapters 26, 27, 31, 32, 33, 42 and 43 are now 2,340-2,620 words by `wc -w`, which counts code, tables and markers. The validator reports no problem.
- **Bank questions checked against the chapter changes; none needs a change:**
  - `sise-3a-webauth-type-webconsent` uses `authbypass` as a distractor. Its reference is a Catalyst 9800 tech note, where that type exists, so it is not wrong.
  - `sise-3a-cwa-coa-missing` shows `ip http secure-server` in a CWA exhibit as context only; its answer (CoA missing) does not depend on it.
- `factory/profiles/sise.md`: no outdated trap found for these chapters; unchanged.
