# QZ-wlcor-56-guest-networking — end-of-chapter quiz (350-101 WLCOR v1.0), 2026-12-23

## Result

- 10 questions in `content/wlcor/quizzes/56-guest-networking.yaml`, all on 5.5.1.
- Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct answer is the only longest option in 0 of 6 singles. Positions of the right answers: b, d, a, c, b, d.
- `npx tsx factory/check-quiz.ts wlcor 56-guest-networking` → 0 problem(s), 0 warning(s).

## Sources (read 2026-12-23)

- `www.cisco.com` with WebFetch (extracts, each call alone in its message): note 226071 (foreign-anchor traffic flow, characters 0 to 100,000 of 131,789), note 220852 (troubleshoot CWA), 17.18 configuration guide (central web authentication), best practices (characters 100,000 to 200,000).
- `documentation.meraki.com` with `curl`: Sponsored Guest, CWA with Cisco ISE, Splash Page Overview, Splash Page Traffic Flow and Troubleshooting, Access Control, SSID Modes for Client IP Assignment.

## Doubts and choices

- **07, 08**: the reports leave open which controller receives the change of authorization with an anchor. 07 stops before the login, and 08 only speaks of "the change of authorization sent by ISE".
- **08**: the four pieces of evidence are invented, each from one scenario of note 220852 or from the case of the chapter.
- **10**: the capture is a summary, with invented names. The cause (the guest can't resolve the name of the portal) is in note 220852. Giving the address of ISE in the redirect URL would also work, so this isn't an option.
- **06**: the ACL contains the DNS lines, as in the tech note. No question depends on them, on port 443 or on the priority of anchors.
- **05**: the exact symptom of a missing ACL in the flex profile isn't described on a page read. The guide says that with FlexConnect local switching the ACL must be defined for the access point, through the flex profile.
- **09**: the reason for the firewall rule is that a client in NAT mode can reach wired hosts if the SSID firewall permits it (Access Control page).
- A first version of 03 (security settings compatible with a sign-on splash page) was replaced: `wlcor-4d-sign-on-splash-which-security` tests the same decision.
- Closest questions of the mock exam: `wlcor-5e-order-cwa-flow` (no anchor) for 07, `wlcor-5e-inverted-acl-on-ap` for 05, `wlcor-5e-nac-missing-in-profile` and `wlcor-6c-redirect-acl-name` (one fault each) for 06, `wlcor-6c-portal-opens-by-address-only` for 10. The decisions differ.

## Access

- No refusal, no instruction addressed to an AI. No `curl` on `www.cisco.com`. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Chapter `56-guest-networking`: nothing wrong found. The points of `Q-wlcor-5e.md` remain open. Two optional additions:

- "The client gets an IP address by DHCP and resolves names.": add that the DNS server of the guests must also resolve the name of the ISE portal, in particular when the guests use a DNS server on the internet (question 10). Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220852-troubleshoot-central-web-authentication.html
- "An Access-Reject at this step points to the ISE rules for unknown devices.": add the ISE setting, "If user not found" set to Continue in the authentication rule. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html
