# QZ-ssca-47-vpn-as-a-service-ise — 10 questions, objective 4.6.1, English only

Check: `npx tsx factory/check-quiz.ts ssca 47-vpn-as-a-service-ise` → 0 problem(s), 0 warning(s).

- Types: single 6, multi 2, dragdrop 1, ordering 1. Exhibits: 6 questions. The correct option is the longest in none of the 6 `single`; positions d, b, a, c, b, d.
- `shuffle: false` on question 10 (elements 1 to 6 of the exhibit).

## Sources (read 2026-12-22)

- Secure Access help, full text read with curl, `https://securitydocs.cisco.com/docs/csa/olh/<number>.dita`: 121107, 121078, 172363 (RADIUS); 121108, 121080, 121077 (regions and pools); 121081, 121126, 121129, 121089, 121137, 121138, 121141 (VPN profile); 121110, 121128 (VPN settings); 121604 (XML profile); 118918, 121397 (connect time posture); 120410 (connectors and tunnels); 120564, 120592 (private access rules).
- www.cisco.com: tech notes 221882 and 221887, one WebFetch each (extracts, not the raw pages). The fetch of 221882 was alone in its message; the fetch of 221887 shared its message with a local shell command, which the rules do not allow.
- No access refused. No instruction addressed to an AI seen.

## Doubts

- Question 6: the regions can also be created from the profile assistant. The stem says that no region exists, and the first step of the profile asks for an IP pool in each region. The order of the other steps is the order of Cisco's four steps.
- Question 7: "ISE doesn't accept requests from an address that is no network device" is general ISE behavior (chapters of SISE), not written on the two cited pages.
- Question 9: the first-match evaluation of ISE is given in the stem, because the tech note only gives the order of its three rules.
- Tech notes 221882 and 221887 are from 2024.

## Close pairs to compare

- Question 7 (region added: ISE entry and route) with `ssca-4d-unknown-radius-client` and `ssca-4c-system-pool-return-route` (one gap each).
- Question 10 combines authorization, path to ISE and direction of the change of authorization; `ssca-4d-saml-login-ise-posture` and `ssca-4d-flows-around-ise` test them separately.

## Chapter to complete / correct

- Chapter 47, "The VPN profile", step 4, "trusted network detection and **Always on VPN**": say what they do. Always on VPN needs the automatic VPN policy and prevents internet access outside trusted networks without a VPN session; hosts that stay reachable without the VPN can be listed. https://securitydocs.cisco.com/docs/csa/olh/121141.dita
- Chapter 47, same step, "Session timeout (4 hours by default)": say that it differs from the idle timeout, which concerns sessions without activity. Same page.
- Chapter 47, "Configuring ISE", step 5: say that the first matching rule applies, so a rule on the group alone must not stand above the posture rules.
- The other additions are in `factory/reports/Q-ssca-4d.md`.
