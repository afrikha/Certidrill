# Q-sise-3b — SISE questions, domain guest, objective 3.3.1

## Result

- 34 questions in `content/sise/questions/guest/`, prefix `sise-3b-`, all `objective: "3.3.1"`, all `status: draft`, English only.
- Types: single 25, multi 6 (five "Choose two.", one "Choose three."), dragdrop 2, ordering 1. All or nothing, no scoring NOTE.
- Difficulty: 8 easy, 17 medium, 9 hard. Exhibits in 9 questions: ISE GUI settings excerpts (portal settings, Login and Self-Registration page settings, sponsor groups) and authorization rule summaries. No IOS XE or `show` output.
- Correct option positions of the single questions: a 6, b 7, c 7, d 5.
- Check: `CERT=sise npx tsx factory/validate.ts --prefix sise-3b-` gives `34 files, 0 problem(s)`.

## Sources

All facts were checked with WebFetch on 2026-12-15 against:
- ISE 3.5 Administrator Guide, Guest and Secure WiFi chapter (`b_ISE_admin_guest.html`, 261,600 characters, read in three windows). curl gets 403 on this page, so only WebFetch was used.
- ISE 3.5 Administrator Guide, Segmentation chapter: Web Redirection types (Centralized Web Auth, Client Provisioning (Posture), Hot Spot, MDM Redirect, Native Supplicant Provisioning).
- Tech note 215931 "ISE Guest Account Management" (written for ISE 2.6). It is only the second reference for the default sponsor groups and for suspend; every fact also comes from the 3.5 guide.

The exact labels were checked: "Allow guests to login automatically from self-registration after sponsor's approval", "Allow guests to change password after login", "Enable VLAN DHCP release", the Sponsor Can and Sponsor Can Manage labels, and "Employees Using this Portal as Guests Inherit Login Options and Dynamic Endpoint Group Assignment from".

## Overlap with sise-3a (written in parallel)

- The 3a batch now has `sise-3a-aup-periodic-hotspot` (Endpoints.LastAUPAcceptanceHours, 3.2.1). My question on the same decision was dropped and replaced by `sise-3b-vlan-dhcp-release-mobile`.
- `sise-3b-hotspot-guest-flow-reauth` and `sise-3a-hotspot-guestflow-terminate` cover the same symptom with different constraints and answers. Mine keeps the Guest Flow condition, so the answer is the Reauthenticate CoA type. Theirs keeps Terminate, so the answer is to match GuestEndpoints. They are complementary; a reviewer may still want only one.
- `sise-3b-ps-employee-inherit` (guest type picked in the portal's "Employees ... inherit" field) is close to `sise-3a-gt-endpoint-group` and `sise-3a-ad-employee-guestflow`, but it tests a different decision.
- Hotspot access code: mine tests enabling it (`pt-hotspot-access-code`); 3a tests when it appears again. The two dragdrops avoid repeating that decision.

## Doubts and choices

- Portal GUI layouts in the exhibits are simplified text excerpts. They use documented field names, but they do not reproduce the GUI pixel for pixel. The authorization rules in `sise-3b-hotspot-guest-flow-reauth` follow the summary style of the 3a batch.
- NIC bonding (`sise-3b-ps-bond-fallback`): the guide says only "bonded interface" and "physical interface", without the GUI names (Bond 0 and so on), so the question is in prose.
- Approval by AD/LDAP sponsors only: the guide's "Only Sponsor portals that authenticate with Active Directory and LDAP are supported" is not tied to one scenario. No question depends on it.
- The guide says that the default sponsor groups have "the default Identity Group Guest_Portal_Sequence" assigned, which reads like an error (the default sponsor authentication sequence is Sponsor_Portal_Sequence). No answer depends on it. `sise-3b-sp-fqdn-dns` shows Sponsor_Portal_Sequence only as exhibit context.
- In the guide, the CoA type of a hotspot is "chosen in the Hotspot Guest portal", but the field's exact location is not described. The question names no menu path.
- No question presents a sponsor group as needing guest types and locations to be enabled; the 3.5 guide fetched here does not state it (the course chapter 33 does).
