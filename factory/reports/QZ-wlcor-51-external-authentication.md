# QZ-wlcor-51-external-authentication — end-of-chapter quiz (2026-12-23)

File: `content/wlcor/quizzes/51-external-authentication.yaml`, 10 questions, objective 5.1.1.

- Types: single 5, multi 3, ordering 1, dragdrop 1. Correct positions of the `single` questions: b, d, a, c, b. The correct answer is never the longest option.
- Check: `npx tsx factory/check-quiz.ts wlcor 51-external-authentication` → 0 problem(s), 0 warning(s).

| # | Decision tested |
|---|---|
| 01 | Role of the controller: relay of EAP |
| 02 | PEAP: where the certificate and its private key are |
| 03 | The WLAN names the method list, not the server group |
| 04 | WPA3 192-bit security: EAP-TLS only |
| 05 | Method lists for **web authentication** with LDAP (the bank tests those for 802.1X) |
| 06 | Order of the objects on the 9800, up to the policy tag; the EAP profile isn't needed |
| 07 | From transition mode to WPA3-Enterprise only |
| 08 | Dashboard: proxy, RadSec, RADIUS override, Filter-Id |
| 09 | Computer and user proven in one authentication: TEAP |
| 10 | Which failures the controller can correct (AAA override, EAP request timeout) |

## Sources read

- `www.cisco.com` (WebFetch, extracts): notes 213919 and 216744, `wpa3-dg.html`, `m_wpa3.html` (first 100,000 of 109,996 characters), `c9800-best-practices.html` (characters 100,000 to 300,000)
- `documentation.meraki.com`: RADIUS with WPA2-Enterprise, RADIUS proxy, RadSec, WPA3 guide, access control, group policies
- RFC 3579, RFC 9930

## Doubts

1. No question asks what a wrong shared secret looks like: the pages disagree (report Q-wlcor-5a, doubt 1).
2. Question 07 shows the settings in a table and not as a `show` output, because the exact layout wasn't read on a page.
3. Question 07 follows the deployment guide (PMF "Required" with WPA3-Enterprise). It doesn't ask whether the controller applies PMF by itself.
4. Question 10: 8 seconds, 3 attempts of 2 seconds are invented values, given in the exhibit. The command and the limit of 30 seconds for slow clients come from the best practices page.

## Access

- **Rule slip, once.** The first WebFetch of `c9800-best-practices.html` (offset 100,000) went out in the same message as a local shell command. Every other `www.cisco.com` page was fetched alone, and there was no `curl` on that site.
- No page refused access, and none that I read addressed an instruction to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

`51-external-authentication`: no wrong sentence found beyond the points listed in `Q-wlcor-5a.md`. To add:

- Section `wlc-radius`: the WLAN must then be linked to a policy profile in a policy tag, and the tag given to the access points, or nobody sees the SSID (https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213919-configure-802-1x-authentication-on-catal.html). Question 06 uses it; chapter 41 teaches the tags.
- Section `wlc-radius`, table line "WPA3 192-bit": the RADIUS server must also use one of the permitted TLS cipher suites (https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/WPA3_Encryption_and_Configuration_Guide).
- Section `ldap`, "Who checks the password" for web authentication: note 216744 words it as a check by the controller with a bind to the directory. The sentence of the chapter is compatible with it.
